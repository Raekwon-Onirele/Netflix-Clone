import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="nc-footer">
      <div className="nc-footer__inner">
        <p className="nc-footer__links-title">Perguntas? Ligue 0800-591-8942</p>
        <div className="nc-footer__links">
          {['Perguntas frequentes','Central de Ajuda','Conta','Mídia','Privacidade','Preferências de cookies','Informações corporativas','Termos de Uso','Contato'].map(l => (
            <a key={l} href="#!" className="nc-footer__link">{l}</a>
          ))}
        </div>
        <p className="nc-footer__copy">NetflixClone &copy; {new Date().getFullYear()} — Projeto de Portfólio</p>
      </div>
    </footer>
  );
}
