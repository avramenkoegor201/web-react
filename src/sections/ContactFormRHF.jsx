import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigateCountdown } from '../hooks/useNavigateCountdown.js';

export default function ContactFormRHF() {
    const [status, setStatus] = useState('idle');
    const [serverError, setServerError] = useState('');
    const { secondsLeft, startCountdown } = useNavigateCountdown();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        mode: 'onBlur',
        defaultValues: {
            name: '',
            email: '',
            message: '',
        },
    });

    async function onSubmit(values) {
        setStatus('sending');
        setServerError('');

        try {
            const response = await fetch('/echo/post', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(values),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('RHF JSON response:', data);

            setStatus('success');
            reset();

            startCountdown(5, '/', {
                replace: true,
                state: { from: 'contact-success' },
            });
        } catch (err) {
            setStatus('error');
            setServerError(err.message || 'Network error');
        }
    }

    return (
        <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="contact-form__field">
                <label className="contact-form__label" htmlFor="rhf-name">
                    ПІБ
                </label>
                <input
                    id="rhf-name"
                    type="text"
                    className="contact-form__input"
                    placeholder="Ваше ПІБ"
                    {...register('name', {
                        required: 'Вкажіть ваше ПІБ',
                        minLength: {
                            value: 2,
                            message: 'Мінімум 2 символи',
                        },
                    })}
                />
                {errors.name && (
                    <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
                )}
            </div>

            <div className="contact-form__field">
                <label className="contact-form__label" htmlFor="rhf-email">
                    Email
                </label>
                <input
                    id="rhf-email"
                    type="email"
                    className="contact-form__input"
                    placeholder="you@example.com"
                    {...register('email', {
                        required: 'Вкажіть коректний Email',
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Невірний формат Email',
                        },
                    })}
                />
                {errors.email && (
                    <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                )}
            </div>

            <div className="contact-form__field">
                <label className="contact-form__label" htmlFor="rhf-message">
                    Повідомлення
                </label>
                <textarea
                    id="rhf-message"
                    rows="4"
                    className="contact-form__textarea"
                    placeholder="Ваше повідомлення"
                    {...register('message', {
                        required: 'Введіть текст повідомлення',
                        minLength: {
                            value: 10,
                            message: 'Повідомлення має містити щонайменше 10 символів',
                        },
                    })}
                />
                {errors.message && (
                    <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>
                )}
            </div>

            <div className="contact-form__actions">
                <button
                    type="submit"
                    className="contact-form__button"
                    disabled={isSubmitting || status === 'sending'}
                >
                    {isSubmitting || status === 'sending'
                        ? 'Надсилання...'
                        : 'Надіслати (RHF JSON)'}
                </button>

                {status === 'success' && (
                    <span className="text-green-600 ml-2">
            Відправлено! Перевір відповідь у консолі.
                        {secondsLeft > 0 && ` Перехід на головну через ${secondsLeft} с...`}
          </span>
                )}

                {status === 'error' && (
                    <span className="text-red-600 ml-2">Помилка: {serverError}</span>
                )}
            </div>
        </form>
    );
}