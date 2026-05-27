import { useState } from 'react';
import { Field } from '../components/Field.jsx';

export function AdminLogin({ nav, auth }) {
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'signin') await auth.signIn(email, password);
      else await auth.signUp(email, password);
    } catch (err) {
      setError(err.message || 'Erreur inconnue');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="page-enter" style={{ padding: '80px 32px', maxWidth: 420, margin: '0 auto' }}>
      <div style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600, marginBottom: 8 }}>ADMIN</div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 8px' }}>
        {mode === 'signin' ? 'Connexion.' : 'Créer un compte.'}
      </h1>
      <p style={{ color: 'var(--fg-mute)', fontSize: 14, marginBottom: 28 }}>
        {mode === 'signin'
          ? 'Réservé aux administrateurs de la boutique.'
          : 'Le premier compte créé devient automatiquement admin.'}
      </p>

      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Field label="Email" val={email} onChange={setEmail} full />
        <div>
          <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 6, fontWeight: 500 }}>Mot de passe</div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: '100%',
              background: 'var(--input-bg)',
              color: 'var(--fg)',
              border: '1px solid var(--line-strong)',
              padding: '12px 14px',
              fontFamily: 'var(--font-body)',
              fontSize: 14,
              outline: 'none',
              borderRadius: 6,
            }}
          />
        </div>

        {error && (
          <div style={{ padding: '10px 14px', background: 'rgba(255,80,80,0.08)', border: '1px solid rgba(255,80,80,0.3)', color: 'salmon', fontSize: 13, borderRadius: 6 }}>
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={busy || !email || !password}
          style={{
            background: 'var(--accent)',
            color: 'var(--accent-fg)',
            border: 'none',
            padding: '14px',
            fontSize: 14,
            fontWeight: 600,
            cursor: busy ? 'wait' : 'pointer',
            borderRadius: 8,
            opacity: busy || !email || !password ? 0.6 : 1,
          }}
        >
          {busy ? '...' : mode === 'signin' ? 'Se connecter' : 'Créer le compte'}
        </button>

        <button
          type="button"
          onClick={() => {
            setMode(mode === 'signin' ? 'signup' : 'signin');
            setError('');
          }}
          style={{ background: 'transparent', border: 'none', color: 'var(--fg-mute)', fontSize: 13, cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 2, marginTop: 4 }}
        >
          {mode === 'signin' ? 'Pas encore de compte ? Créer un compte' : 'Déjà un compte ? Se connecter'}
        </button>
      </form>
    </div>
  );
}
