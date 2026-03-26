import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiSearch, FiBell, FiChevronDown } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/browse?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchOpen(false);
      setSearchTerm('');
    }
  };

  return (
    <nav className={`nc-navbar ${scrolled ? 'nc-navbar--scrolled' : ''}`}>
      <div className="nc-navbar__inner">
        {/* Logo */}
        <Link to="/browse" className="nc-navbar__logo">NETFLIXCLONE</Link>

        {/* Links principais */}
        <ul className="nc-navbar__links">
          {[
            { to: '/browse', label: 'Início' },
            { to: '/browse?type=series', label: 'Séries' },
            { to: '/browse?type=movie', label: 'Filmes' },
            { to: '/my-list', label: 'Minha Lista' },
          ].map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className={`nc-navbar__link ${location.pathname + location.search === item.to ? 'nc-navbar__link--active' : ''}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Ações direita */}
        <div className="nc-navbar__actions">
          {/* Busca */}
          <form onSubmit={handleSearch} className={`nc-search ${searchOpen ? 'nc-search--open' : ''}`}>
            <button type="button" className="nc-navbar__icon-btn" onClick={() => setSearchOpen(!searchOpen)}>
              <FiSearch size={20} />
            </button>
            {searchOpen && (
              <input
                autoFocus
                className="nc-search__input"
                placeholder="Títulos, pessoas, gêneros"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            )}
          </form>

          {/* Notificações */}
          <button className="nc-navbar__icon-btn"><FiBell size={20} /></button>

          {/* Perfil dropdown */}
          <div className="dropdown">
            <button
              className="nc-profile-btn dropdown-toggle"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <div className="nc-avatar">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <FiChevronDown size={14} />
            </button>
            <ul className="dropdown-menu dropdown-menu-end nc-dropdown">
              <li className="nc-dropdown__user">Olá, {user?.name?.split(' ')[0]}</li>
              <li><hr className="dropdown-divider nc-dropdown__divider" /></li>
              <li><Link className="dropdown-item nc-dropdown__item" to="/my-list">Minha Lista</Link></li>
              <li><hr className="dropdown-divider nc-dropdown__divider" /></li>
              <li>
                <button className="dropdown-item nc-dropdown__item nc-dropdown__item--danger" onClick={logout}>
                  Sair
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
