import { createClient } from '../../../lib/supabase/server';
import { getProfile } from '../../../lib/getProfile';
import { addRevenue } from '../actions';

export const metadata = { title: 'Выручка' };

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function formatSom(amount) {
  return `${Number(amount).toLocaleString('ru-RU')} сом`;
}

export default async function VyruchkaPage() {
  const profile = await getProfile();
  const isOwner = profile.role === 'owner';
  const supabase = await createClient();

  const [{ data: filials }, { data: revenue }] = await Promise.all([
    supabase.from('filials').select('id, name').eq('is_active', true).order('sort_order'),
    supabase
      .from('daily_revenue')
      .select('id, revenue_date, amount, orders_count, filials(name)')
      .order('revenue_date', { ascending: false })
      .limit(60),
  ]);

  const formFilials = isOwner ? filials : filials?.filter((f) => f.id === profile.filial_id);

  return (
    <div>
      <h1 className="section-title" style={{ fontSize: 24, marginBottom: 'var(--half)' }}>Выручка</h1>
      <p style={{ fontSize: 13.5, opacity: 0.75, maxWidth: '60ch' }}>
        Записывается вручную в конце дня — онлайн-оплаты на сайте нет. Повторная запись за ту же
        дату и филиал заменяет предыдущую.
      </p>

      <form action={addRevenue} className="card admin-form-row" style={{ marginTop: 'var(--half)', maxWidth: 640 }}>
        <label className="admin-field">
          Дата
          <input type="date" name="revenue_date" defaultValue={todayISO()} required />
        </label>
        <label className="admin-field">
          Филиал
          <select name="filial_id" required defaultValue={formFilials?.[0]?.id}>
            {formFilials?.map((f) => (
              <option key={f.id} value={f.id}>{f.name}</option>
            ))}
          </select>
        </label>
        <label className="admin-field">
          Сумма, сом
          <input type="number" name="amount" min="0" step="1" required />
        </label>
        <label className="admin-field">
          Заказов
          <input type="number" name="orders_count" min="0" step="1" />
        </label>
        <button type="submit" className="btn btn-primary" style={{ padding: '9px 22px' }}>Сохранить</button>
      </form>

      <div style={{ overflowX: 'auto', marginTop: 'var(--leading)' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Дата</th>
              <th>Филиал</th>
              <th>Сумма</th>
              <th>Заказов</th>
            </tr>
          </thead>
          <tbody>
            {revenue?.map((row) => (
              <tr key={row.id}>
                <td>{new Date(row.revenue_date).toLocaleDateString('ru-RU')}</td>
                <td>{row.filials?.name ?? '—'}</td>
                <td style={{ fontWeight: 700 }}>{formatSom(row.amount)}</td>
                <td>{row.orders_count ?? '—'}</td>
              </tr>
            ))}
            {revenue?.length === 0 && (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', opacity: 0.6, padding: '2rem 0' }}>
                  Записей пока нет.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
