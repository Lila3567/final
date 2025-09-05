import { Link } from 'react-router-dom';

function Layout({ children }) {
  return (
    <div className="layout">
      <header>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/favorites">Favorites</Link>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}

export default Layout;