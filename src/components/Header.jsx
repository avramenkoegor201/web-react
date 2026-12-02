import { NavLink } from 'react-router';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Header() {
    const themeCtx = useTheme();
    const theme = themeCtx?.theme ?? 'light';

    function handleThemeToggle() {
        if (typeof themeCtx?.toggleTheme === 'function') {
            themeCtx.toggleTheme();
        } else if (typeof themeCtx?.setTheme === 'function') {
            themeCtx.setTheme(theme === 'light' ? 'dark' : 'light');
        } else if (typeof themeCtx?.toggle === 'function') {
            themeCtx.toggle();
        }
    }

    function getNavLinkClass({ isActive, isPending }) {
        let classes = 'nav__link';
        if (isPending) classes += ' nav__link--pending';
        if (isActive) classes += ' nav__link--active is-active';
        return classes;
    }

    return (
        <header className="header">
            <div className="header__inner">
                <div className="header__brand">Лабораторна робота № 12</div>
                <nav
                    className="nav"
                    aria-label="Головна навігація"
                    style={{ display: 'flex', alignItems: 'center', width: '100%' }}
                >
                    <NavLink to="/" end className={getNavLinkClass}>
                        Головна
                    </NavLink>

                    <NavLink to="/about" className={getNavLinkClass}>
                        Про нас
                    </NavLink>

                    <NavLink to="/contacts" className={getNavLinkClass}>
                        Контакти
                    </NavLink>

                    <div style={{ marginLeft: 'auto' }}>
                        <button
                            type="button"
                            onClick={handleThemeToggle}
                            style={{
                                backgroundColor: '#0a2a5e',
                                color: '#ffffff',
                                padding: '0.45rem 1rem',
                                borderRadius: '0.5rem',
                                border: 'none',
                                fontWeight: 500,
                                cursor: 'pointer',
                            }}
                        >
                            {theme === 'light' ? 'Темна' : 'Світла'}
                        </button>
                    </div>
                </nav>
            </div>
        </header>
    );
}