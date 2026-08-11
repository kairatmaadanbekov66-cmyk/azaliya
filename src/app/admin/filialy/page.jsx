import { createClient } from '../../../lib/supabase/server';
import { getProfile } from '../../../lib/getProfile';
import { upsertFilial } from '../actions';

export const metadata = { title: 'Филиалы' };

export default async function FilialyPage() {
  const profile = await getProfile();
  if (profile.role !== 'owner') {
    return <p>Раздел доступен только владельцу.</p>;
  }

  const supabase = await createClient();
  const { data: filials } = await supabase.from('filials').select('*').order('sort_order');

  return (
    <div>
      <h1 className="section-title" style={{ fontSize: 24, marginBottom: 'var(--half)' }}>Филиалы</h1>
      <p style={{ fontSize: 13.5, opacity: 0.75, maxWidth: '60ch' }}>
        Закрыли точку — снимите галочку «активен», вместо удаления: заявки и выручка за неё
        останутся в истории. Эти записи используются в учёте смен и выручки — на публичный
        сайт список магазинов правится отдельно, в коде (src/data/content.js).
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--half)', marginTop: 'var(--half)' }}>
        {filials?.map((f) => (
          <form key={f.id} action={upsertFilial} className="card admin-form-row">
            <input type="hidden" name="id" value={f.id} />
            <label className="admin-field">
              Название
              <input type="text" name="name" defaultValue={f.name} required />
            </label>
            <label className="admin-field">
              Slug
              <input type="text" name="slug" defaultValue={f.slug} required />
            </label>
            <label className="admin-field">
              Адрес
              <input type="text" name="address" defaultValue={f.address} required />
            </label>
            <label className="admin-field">
              Телефон
              <input type="text" name="phone" defaultValue={f.phone ?? ''} />
            </label>
            <label className="admin-field">
              Часы работы
              <input type="text" name="opening_hours" defaultValue={f.opening_hours} />
            </label>
            <label className="admin-field" style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <input type="checkbox" name="is_active" defaultChecked={f.is_active} />
              Активен
            </label>
            <button type="submit" className="btn btn-primary" style={{ padding: '9px 22px' }}>Сохранить</button>
          </form>
        ))}
      </div>

      <h2 style={{ fontSize: 17, marginTop: 'var(--leading)', marginBottom: 'var(--half)' }}>Новый филиал</h2>
      <form action={upsertFilial} className="card admin-form-row" style={{ maxWidth: 760 }}>
        <label className="admin-field">
          Название
          <input type="text" name="name" required placeholder="Название, адрес" />
        </label>
        <label className="admin-field">
          Slug
          <input type="text" name="slug" required placeholder="new-branch" />
        </label>
        <label className="admin-field">
          Адрес
          <input type="text" name="address" required placeholder="Район, город" />
        </label>
        <label className="admin-field">
          Телефон
          <input type="text" name="phone" placeholder="+996 ..." />
        </label>
        <label className="admin-field">
          Часы работы
          <input type="text" name="opening_hours" defaultValue="Mo-Su 00:00-24:00" />
        </label>
        <button type="submit" className="btn btn-primary" style={{ padding: '9px 22px' }}>Добавить</button>
      </form>
    </div>
  );
}
