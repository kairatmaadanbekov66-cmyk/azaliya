import { getProfile } from '../../lib/getProfile';
import AdminNav from '../../components/admin/AdminNav';
import { signOut } from './actions';

export const metadata = { title: { template: '%s · Админка AZALIYA flowers two', default: 'Админка' } };

export default async function AdminLayout({ children }) {
  const profile = await getProfile();

  // Login page renders its own minimal shell — no session, nothing to gate here.
  if (!profile) return children;

  if (!profile.role) {
    return (
      <div className="wrap" style={{ paddingTop: 'calc(3 * var(--leading))' }}>
        <p>
          Аккаунт {profile.email} авторизован, но не привязан к роли. Обратитесь к владельцу,
          чтобы вам выдали доступ.
        </p>
        <form action={signOut}>
          <button type="submit" className="btn btn-ghost">Выйти</button>
        </form>
      </div>
    );
  }

  const isOwner = profile.role === 'owner';

  return (
    <div className="wrap" style={{ paddingTop: 'calc(1.5 * var(--leading))', paddingBottom: 'calc(2 * var(--leading))' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 'var(--space-3)',
          marginBottom: 'var(--half)',
        }}
      >
        <div>
          <span className="kicker" style={{ marginBottom: 2 }}>AZALIYA flowers two · Админка</span>
          <p style={{ margin: 0, fontSize: 13.5, opacity: 0.7 }}>
            {profile.email} · {isOwner ? 'Владелец' : `Администратор — ${profile.filials?.name ?? 'филиал не назначен'}`}
          </p>
        </div>
        <form action={signOut}>
          <button type="submit" className="btn btn-ghost" style={{ padding: '8px 18px', fontSize: 13.5 }}>
            Выйти
          </button>
        </form>
      </div>
      <AdminNav isOwner={isOwner} />
      <div style={{ marginTop: 'var(--leading)' }}>{children}</div>
    </div>
  );
}
