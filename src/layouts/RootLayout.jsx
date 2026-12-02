import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useTheme } from '../context/ThemeContext.jsx';
import Header from '../components/Header.jsx';
import Sidenav from '../components/Sidenav.jsx';
import Footer from '../components/Footer.jsx';

export default function RootLayout() {
    const location = useLocation();
    const themeCtx = useTheme();
    const theme = themeCtx?.theme ?? 'light';

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.classList.toggle('dark', theme === 'dark');
        document.body.classList.toggle('dark', theme === 'dark');
    }, [theme]);

    return (
        <div
            className={`app-theme-root ${theme === 'dark' ? 'dark' : ''}`}
            data-theme={theme}
        >
            <div className="layout">
                <Header />
                <Sidenav />
                <main className="main">
                    <Outlet />
                    {location.state?.from === 'contact-success' && (
                        <p style={{ marginTop: '1rem' }} className="text-green-600">
                            Ви щойно надіслали форму зі сторінки "Контакти". Дані збережено.
                        </p>
                    )}
                </main>
                <Footer />
            </div>
        </div>
    );
}