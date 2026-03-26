import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { authService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error('Senha deve ter no mínimo 6 caracteres');
      return;
    }
    setLoading(true);
    try {
      const { data } = await authService.register(form);
      login(data.token, data.user);
      toast.success('Conta criada com sucesso!');
      navigate('/browse');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Erro ao criar conta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-page__bg" />
      <header className="auth-header">
        <span className="auth-logo">NETFLIXCLONE</span>
      </header>
      <div className="auth-card">
        <h1 className="auth-card__title">Criar conta</h1>
        <form onSubmit={submit} className="auth-form">
          <div className="mb-3">
            <input
              type="text"
              name="name"
              className="form-control auth-input"
              placeholder="Seu nome"
              value={form.name}
              onChange={handle}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="email"
              name="email"
              className="form-control auth-input"
              placeholder="E-mail"
              value={form.email}
              onChange={handle}
              required
            />
          </div>
          <div className="mb-4">
            <input
              type="password"
              name="password"
              className="form-control auth-input"
              placeholder="Senha (mín. 6 caracteres)"
              value={form.password}
              onChange={handle}
              required
            />
          </div>
          <button type="submit" className="btn auth-btn w-100" disabled={loading}>
            {loading ? <span className="spinner-border spinner-border-sm me-2" /> : null}
            Criar conta
          </button>
        </form>
        <p className="auth-card__footer">
          Já tem conta?{' '}
          <Link to="/login" className="auth-card__link">Entrar</Link>
        </p>
      </div>
    </div>
  );
}
