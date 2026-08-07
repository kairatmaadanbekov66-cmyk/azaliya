import { createClient } from '../../../lib/supabase/server';
import { getProfile } from '../../../lib/getProfile';
import { addShift, deleteShift } from '../actions';

export const metadata = { title: 'Смены' };

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export default async function SmenyPage() {
  const profile = await getProfile();
  const isOwner = profile.role === 'owner';
  const supabase = await createClient();

  const [{ data: filials }, { data: shifts }] = await Promise.all([
    supabase.from('filials').select('id, name').eq('is_active', true).order('sort_order'),
    supabase
      .from('shifts')
      .select('id, shift_date, staff_name, start_time, end_time, filials(name)')
      .order('shift_date', { ascending: false })
      .limit(60),
  ]);

  const formFilials = isOwner ? filials : filials?.filter((f) => f.id === profile.filial_id);

  return (
    <div>
      <h1 className="section-title" style={{ fontSize: 24, marginBottom: 'var(--half)' }}>Смены</h1>
      <p style={{ fontSize: 13.5, opacity: 0.75, maxWidth: '60ch' }}>
        Кто и когда работает на филиале — чтобы не было провалов в графике на 24/7.
      </p>

      <form action={addShift} className="card admin-form-row" style={{ marginTop: 'var(--half)', maxWidth: 700 }}>
        <label className="admin-field">
          Дата
          <input type="date" name="shift_date" defaultValue={todayISO()} required />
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
          Сотрудник
          <input type="text" name="staff_name" required placeholder="Имя" />
        </label>
        <label className="admin-field">
          С
          <input type="time" name="start_time" />
        </label>
        <label className="admin-field">
          До
          <input type="time" name="end_time" />
        </label>
        <button type="submit" className="btn btn-primary" style={{ padding: '9px 22px' }}>Добавить</button>
      </form>

      <div style={{ overflowX: 'auto', marginTop: 'var(--leading)' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Дата</th>
              <th>Филиал</th>
              <th>Сотрудник</th>
              <th>Время</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {shifts?.map((s) => (
              <tr key={s.id}>
                <td>{new Date(s.shift_date).toLocaleDateString('ru-RU')}</td>
                <td>{s.filials?.name ?? '—'}</td>
                <td>{s.staff_name}</td>
                <td>{s.start_time ?? '—'}{s.end_time ? `–${s.end_time}` : ''}</td>
                <td>
                  <form action={deleteShift}>
                    <input type="hidden" name="id" value={s.id} />
                    <button type="submit" className="btn btn-ghost" style={{ padding: '4px 12px', fontSize: 12.5 }}>
                      Удалить
                    </button>
                  </form>
                </td>
              </tr>
            ))}
            {shifts?.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', opacity: 0.6, padding: '2rem 0' }}>
                  Смен пока нет.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
