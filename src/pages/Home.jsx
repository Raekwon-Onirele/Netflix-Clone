import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const FAQ_ITEMS = [
  { q: 'O que é o NetflixClone?', a: 'NetflixClone é um projeto de portfólio desenvolvido em React.js e Node.js, inspirado na interface e funcionalidades da Netflix.' },
  { q: 'Quanto custa?', a: 'É totalmente gratuito! Este é um projeto de estudo e demonstração de habilidades.' },
  { q: 'Em quais dispositivos funciona?', a: 'Funciona em qualquer navegador moderno — desktop, tablet ou smartphone.' },
  { q: 'Qual tecnologia foi usada?', a: 'React.js, Bootstrap 5, Node.js/Express, MySQL e autenticação via JWT.' },
];

export default function Home() {
  return (
    <div className="home">
      {/* Header */}
      <header className="home__header">
        <span className="home__logo">NETFLIXCLONE</span>
        <Link to="/login" className="home__btn-login">Entrar</Link>
      </header>

      {/* Hero */}
      <section className="home__hero">
        <div className="home__hero-overlay" />
        <div className="home__hero-content fade-in">
          <h1 className="home__hero-title">Filmes e séries ilimitados e muito mais.</h1>
          <p className="home__hero-sub">Assista onde quiser. Cancele quando quiser.</p>
          <p className="home__hero-cta-text">Pronto para assistir? Crie sua conta.</p>
          <Link to="/register" className="home__cta-btn">
            Começar agora &rsaquo;
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="home__features">
        {[
          { emoji: '📺', title: 'Assista na TV', desc: 'Smart TVs, PlayStation, Xbox, Chromecast, Apple TV, players de Blu-ray e mais.' },
          { emoji: '📥', title: 'Baixe e assista offline', desc: 'Salve seus favoritos facilmente e sempre tenha algo para assistir.' },
          { emoji: '👶', title: 'Perfis infantis', desc: 'Leve as crianças em aventuras com seus personagens favoritos.' },
        ].map((f) => (
          <div key={f.title} className="home__feature-card">
            <div className="home__feature-icon">{f.emoji}</div>
            <h3 className="home__feature-title">{f.title}</h3>
            <p className="home__feature-desc">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* FAQ */}
      <section className="home__faq">
        <h2 className="home__faq-title">Perguntas frequentes</h2>
        <div className="accordion" id="faqAccordion">
          {FAQ_ITEMS.map((item, i) => (
            <div className="accordion-item home__faq-item" key={i}>
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed home__faq-btn"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#faq${i}`}
                >
                  {item.q}
                </button>
              </h2>
              <div id={`faq${i}`} className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div className="accordion-body home__faq-body">{item.a}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="home__faq-cta">
          <p>Pronto para assistir? Crie sua conta.</p>
          <Link to="/register" className="home__cta-btn">Começar agora &rsaquo;</Link>
        </div>
      </section>

      <footer className="home__footer">
        <p>NetflixClone — Projeto de Portfólio &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
