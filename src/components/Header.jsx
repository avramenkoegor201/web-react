export default function Header({ onNavigate, theme, onToggleTheme }) {
    function go(e, to) {
        e.preventDefault();
        onNavigate(to);
    }

    return (
        <header className="header">
            <div className="header__top">
                <h1 className="header__title">Лабораторна робота № 11</h1>
            </div>

            <nav className="nav" aria-label="Головна навігація">
                <a className="nav__link" href="#" onClick={(e) => go(e, 'home')}>
                    Головна
                </a>
                <a className="nav__link" href="#" onClick={(e) => go(e, 'about')}>
                    Про нас
                </a>
                <a className="nav__link" href="#" onClick={(e) => go(e, 'contacts')}>
                    Контакти
                </a>

                <div className="flex ml-auto gap-0.5">
                    {onToggleTheme && (
                        <button
                            type="button"
                            className="contact-form__button"
                            onClick={onToggleTheme}
                        >
                            {theme === 'dark' ? 'Світла' : 'Темна'}
                        </button>
                    )}
                </div>
            </nav>
        </header>
    );
}