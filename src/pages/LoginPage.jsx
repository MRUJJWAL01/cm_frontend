import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, ShieldCheck, UtensilsCrossed } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { errorMessage } from '../utils/format';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const fieldErrors = useMemo(() => ({
    email: !email.trim() ? 'Email address is required.' : !emailPattern.test(email.trim()) ? 'Enter a valid email address.' : '',
    password: !password ? 'Password is required.' : password.length < 8 ? 'Password must be at least 8 characters.' : '',
  }), [email, password]);

  if (user) return <Navigate to="/dashboard" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    setError('');
    if (fieldErrors.email || fieldErrors.password) return;
    setBusy(true);
    try {
      await login(email.trim(), password);
      navigate('/dashboard', { replace: true });
    } catch (requestError) {
      setError(errorMessage(requestError));
    } finally {
      setBusy(false);
    }
  };

  return <main className="login-page">
    <section className="login-brand" aria-label="Krishna Facility Canteen Management">
      <div className="login-brand-inner">
        <div className="hero-mark"><UtensilsCrossed aria-hidden="true" /></div>
        <span className="section-kicker light">Krishna Facility Canteen Management</span>
        <h1>Simple, reliable canteen operations for Krishna Facility.</h1>
        <p>Purchases, kitchen stock, consumption, sales, expenses and reports in one focused workspace.</p>
        <div className="login-points">
          <span><ShieldCheck aria-hidden="true" />Secure administrator access</span>
          <span><ShieldCheck aria-hidden="true" />Live operational data</span>
          <span><ShieldCheck aria-hidden="true" />End-to-end canteen workflow</span>
        </div>
      </div>
    </section>
    <section className="login-form-wrap">
      <form className="login-card" onSubmit={submit} noValidate>
        <div>
          <span className="section-kicker">Welcome back</span>
          <h2>Sign in to your workspace</h2>
          <p>Use your Krishna Facility account to continue.</p>
        </div>
        {error && <div className="form-error" role="alert"><AlertCircle size={17} aria-hidden="true" /><span>{error}</span></div>}
        <label htmlFor="login-email">Email address
          <input id="login-email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} disabled={busy} autoComplete="username" autoFocus aria-invalid={submitted && Boolean(fieldErrors.email)} aria-describedby={submitted && fieldErrors.email ? 'login-email-error' : undefined} />
          {submitted && fieldErrors.email && <span className="field-error" id="login-email-error">{fieldErrors.email}</span>}
        </label>
        <label htmlFor="login-password">Password
          <div className="password-wrap">
            <input id="login-password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} disabled={busy} autoComplete="current-password" aria-invalid={submitted && Boolean(fieldErrors.password)} aria-describedby={submitted && fieldErrors.password ? 'login-password-error' : undefined} />
            <button type="button" onClick={() => setShowPassword((value) => !value)} disabled={busy} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </div>
          {submitted && fieldErrors.password && <span className="field-error" id="login-password-error">{fieldErrors.password}</span>}
        </label>
        <div style={{textAlign:'right'}}><Link to="/forgot-password">Forgot password?</Link></div>
        <button className="btn btn-primary btn-lg login-submit" type="submit" disabled={busy} aria-busy={busy}>{busy ? <><span className="button-spinner" aria-hidden="true" />Signing in…</> : 'Sign in'}</button>
      </form>
    </section>
  </main>;
}
