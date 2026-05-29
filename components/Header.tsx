import * as React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    // Реактивний стан для відкриття/закриття мобільного меню
    const [isOpen, setIsOpen] = React.useState<boolean>(false);

    return (
        <header>
            <h1>Юрій програміст</h1>
            <nav>
                {/* Кнопка-бургер: відображається лише на мобільних */}
                <button
                    className="menu-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Перемикач меню"
                >
                    {isOpen ? '✕ Закрити' : '☰ Меню'}
                </button>

                {/* Список посилань із динамічним класом для мобільної версії */}
                <ul className={`nav-menu ${isOpen ? 'open' : ''}`}>
                    <li>
                        <Link to="/" onClick={() => setIsOpen(false)}>Головна</Link>
                    </li>
                    <li>
                        <Link to="/contacts" onClick={() => setIsOpen(false)}>Контакти</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;