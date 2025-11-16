import React from 'react';
import ThemeToggle from './ThemeToggle';

const Header = ({ title, currentPage, onPageChange }) => {
    return (
        <header>
            <nav>
                <div className="logo">
                    <h1>{title}</h1>
                </div>
                <ul>
                    <li>
                        <button 
                            className={currentPage === 'home' ? 'nav-link active' : 'nav-link'}
                            onClick={() => onPageChange('home')}
                        >
                            Home
                        </button>
                    </li>
                    <li>
                        <button 
                            className={currentPage === 'idea' ? 'nav-link active' : 'nav-link'}
                            onClick={() => onPageChange('idea')}
                        >
                            Project Idea
                        </button>
                    </li>
                    <li>
                        <button 
                            className={currentPage === 'team' ? 'nav-link active' : 'nav-link'}
                            onClick={() => onPageChange('team')}
                        >
                            Our Team
                        </button>
                    </li>
                </ul>
                <ThemeToggle />
            </nav>
        </header>
    );
};

export default Header;