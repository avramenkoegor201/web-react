import { useState } from 'react';
import { useNavigateCountdown } from '../hooks/useNavigateCountdown.js';

export default function ContactFormBasic() {
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const { secondsLeft, startCountdown } = useNavigateCountdown();

    async function onSubmit(e) {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);

        setStatus('sending');
        setError('');

        try {
            const response = await fetch('/echo/post', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('FormData response:', data);

            setStatus('success');
            form.reset();

            startCountdown(5, '/', {
                replace: true,
                state: { from: 'contact-success' },
            });
        } catch (err) {
            setStatus('error');
            setError(err.message || 'Network error');
        }
    }

    return (
        <form className="contact-form" onSubmit={onSubmit}>
            <div className="contact-form__field">
                <label className="contact-form__label" htmlFor="basic-name">
                    ПІБ
                </label>
                <input
                    id="basic-name"
                    name="name"
                    type="text"
                    className="contact-form__input"
                    placeholder="Ваше ПІБ"
                    required
                />
            </div>

            <div className="contact-form__field">
                <label className="contact-form__label" htmlFor="basic-email">
                    Email
                </label>
                <input
                    id="basic-email"
                    name="email"
                    type="email"
                    className="contact-form__input"
                    placeholder="you@example.com"
                    required
                />
            </div>

            <div className="contact-form__field">
                <label className="contact-form__label" htmlFor="basic-message">
                    Повідомлення
                </label>
                <textarea
                    id="basic-message"
                    name="message"
                    rows="4"
                    className="contact-form__textarea"
                    placeholder="Ваше повідомлення"
                    required
                />
            </div>

            <div className="contact-form__actions">
                <button
                    type="submit"
                    className="contact-form__button"
                    disabled={status === 'sending'}
                >
                    {status === 'sending' ? 'Надсилання...' : 'Надіслати (FormData)'}
                </button>

                {status === 'success' && (
                    <span className="text-green-600 ml-2">
            Відправлено! Перевір відповідь у консолі.
                        {secondsLeft > 0 && ` Перехід на головну через ${secondsLeft} с...`}
          </span>
                )}

                {status === 'error' && (
                    <span className="text-red-600 ml-2">Помилка: {error}</span>
                )}
            </div>
        </form>
    );
}