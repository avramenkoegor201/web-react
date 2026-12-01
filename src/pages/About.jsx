import { useMemo, useState } from 'react';
import { useFetchEmployees } from '../hooks/useFetchEmployees.js';
import EmployeeCard from '../components/EmployeeCard.jsx';

const ENDPOINT = 'https://jsonplaceholder.typicode.com/users';

export default function About() {
    const { data, loading, error } = useFetchEmployees(ENDPOINT);
    const [q, setQ] = useState('');

    const list = useMemo(() => {
        const items = Array.isArray(data) ? data : [];
        if (!q) return items;
        const n = q.toLowerCase();
        return items.filter(
            (u) =>
                u.name.toLowerCase().includes(n) ||
                (u.company?.name || '').toLowerCase().includes(n)
        );
    }, [data, q]);

    return (
        <section className="about-page">
            <h2>Про нас</h2>
            <p>Наша команда нижче. Спробуйте пошук за ім'ям або компанією.</p>

            <div style={{ marginBottom: '1rem' }}>
                <input
                    type="text"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Пошук за ім'ям/компанією..."
                    className="search-input"
                    style={{
                        padding: '0.5rem 0.75rem',
                        borderRadius: '0.375rem',
                        border: '1px solid var(--border)',
                        background: 'var(--surface)',
                        color: 'var(--fg)',
                        width: '100%',
                        maxWidth: '320px',
                    }}
                />
            </div>

            {loading && <p>Завантаження...</p>}
            {error && <p style={{ color: 'crimson' }}>Помилка: {error}</p>}
            {!loading && !error && list.length === 0 && <p>Нічого не знайдено.</p>}

            {!loading && !error && list.length > 0 && (
                <div
                    className="employees-grid"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                        gap: '1rem',
                    }}
                >
                    {list.map((user) => (
                        <EmployeeCard key={user.id} user={user} />
                    ))}
                </div>
            )}
        </section>
    );
}