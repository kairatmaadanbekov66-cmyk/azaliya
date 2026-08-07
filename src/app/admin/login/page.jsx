import { login } from './actions';

export const metadata = { title: 'Вход в админ-панель' };

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const error = params?.error;

  return (
    <div className="wrap" style={{ maxWidth: 420, paddingTop: 'calc(3 * var(--leading))', paddingBottom: 'calc(3 * var(--leading))' }}>
      <span className="kicker">Azaliya</span>
      <h1 className="section-title" style={{ fontSize: 28 }}>Вход в админ-панель</h1>
      <form action={login} className="card" style={{ marginTop: 'var(--leading)', gap: 'var(--space-3)' }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontSize: 13.5, fontWeight: 600 }}>Email</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="username"
            style={{ padding: '10px 14px', borderRadius: 10, border: '1.5px solid var(--color-divider)' }}
          />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontSize: 13.5, fontWeight: 600 }}>Пароль</span>
          <input
            type="password"
            name="password"
            required
            autoComplete="current-password"
            style={{ padding: '10px 14px', borderRadius: 10, border: '1.5px solid var(--color-divider)' }}
          />
        </label>
        {error && (
          <p style={{ color: 'var(--color-accent-700)', fontSize: 13.5, margin: 0 }}>{error}</p>
        )}
        <button type="submit" className="btn btn-primary btn-block">Войти</button>
      </form>
    </div>
  );
}
