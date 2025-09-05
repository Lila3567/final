import React from 'react';
import { Link } from 'react-router';
import "./header.css"
function Header(props) {
    return (
        <header className='header'>
            <nav className='navbar'>
                <Link to="/">Home</Link>
                <Link to="/Details">Details</Link>
                <Link to="/favorites">Favorites</Link>
            </nav>
        </header>
    );
}

export default Header;