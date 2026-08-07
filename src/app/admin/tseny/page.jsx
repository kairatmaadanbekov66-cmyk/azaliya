import { createClient } from '../../../lib/supabase/server';
import { getProfile } from '../../../lib/getProfile';
import { updatePromo, updateRosePrice } from '../actions';
import { CATEGORIES } from '../../../data/content';

export const metadata = { title: 'Цены и акции' };

export default async function TsenyPage() {
  const profile = await getProfile();
  if (profile.role !== 'owner') {
    return <p>Раздел доступен только владельцу.</p>;
  }

  const supabase = await createClient();
  const [{ data: promos }, { data: rosePrices }] = await Promise.all([
    supabase.from('promos').select('*').order('is_active', { ascending: false }).order('sort_order'),
    supabase.from('rose_prices').select('*').order('sort_order'),
  ]);

  const shown = promos?.filter((p) => p.is_active).length ?? 0;
  const hidden = (promos?.length ?? 0) - shown;

  return (
    <div>
      <h1 className="section-title" style={{ fontSize: 24, marginBottom: 'var(--half)' }}>Цены и акции</h1>
      <p style={{ fontSize: 13.5, opacity: 0.75, maxWidth: '62ch' }}>
        Меняется сразу на сайте, без деплоя: после сохранения обновляются каталог, карточка
        товара, главная и страница 8 марта. Снятая галочка «Показывать» убирает товар с сайта,
        но не удаляет его — можно вернуть в любой момент. «На главной» выводит товар в блок
        избранного на первом экране.
      </p>

      <h2 style={{ fontSize: 17, marginTop: 'var(--leading)', marginBottom: 'var(--half)' }}>
        Товары — на сайте {shown}
        {hidden > 0 && <span style={{ fontWeight: 400, opacity: 0.6 }}>, скрыто {hidden}</span>}
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--half)' }}>
        {promos?.map((p) => (
          <form key={p.id} action={updatePromo} className="card" style={{ gap: 'var(--space-2)' }}>
            <input type="hidden" name="id" value={p.id} />
            <input type="hidden" name="slug" value={p.slug} />
            <div className="admin-form-row">
              <label className="admin-field" style={{ flex: 1, minWidth: 200 }}>
                Название
                <input type="text" name="title" defaultValue={p.title} required />
              </label>
              <label className="admin-field">
                Цена
                <input type="text" name="price" defaultValue={p.price ?? ''} />
              </label>
              <label className="admin-field">
                Старая цена
                <input type="text" name="was" defaultValue={p.was ?? ''} placeholder="не обязательно" />
              </label>
            </div>
            <div className="admin-form-row">
              <label className="admin-field">
                Плашка
                <input type="text" name="tag" defaultValue={p.tag ?? ''} placeholder="Хит, Новинка…" />
              </label>
              <label className="admin-field">
                Категория
                <select name="category" defaultValue={p.category ?? ''}>
                  <option value="">— без категории —</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.key} value={c.key}>{c.label}</option>
                  ))}
                </select>
              </label>
              <label className="admin-field" style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <input type="checkbox" name="is_active" defaultChecked={p.is_active} />
                Показывать
              </label>
              <label className="admin-field" style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <input type="checkbox" name="featured" defaultChecked={p.featured} />
                На главной
              </label>
            </div>
            <label className="admin-field">
              Описание
              <textarea name="body" defaultValue={p.body ?? ''} rows={2} />
            </label>
            {!p.image && !p.video && (
              <p style={{ margin: 0, fontSize: 12.5, color: 'var(--color-accent-700)' }}>
                Без фото — на сайте показывается заглушка. Пришлите фото, добавлю.
              </p>
            )}
            <button type="submit" className="btn btn-primary" style={{ padding: '8px 20px', alignSelf: 'flex-start' }}>
              Сохранить
            </button>
          </form>
        ))}
      </div>

      <h2 style={{ fontSize: 17, marginTop: 'var(--leading)', marginBottom: 'var(--half)' }}>Розы поштучно</h2>
      <div style={{ overflowX: 'auto' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Количество</th>
              <th>40 см</th>
              <th>70 см</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rosePrices?.map((row) => (
              <tr key={row.id}>
                <td>{row.count_label}</td>
                <td colSpan={2}>
                  <form action={updateRosePrice} className="admin-form-row" style={{ gap: 8 }}>
                    <input type="hidden" name="id" value={row.id} />
                    <input
                      type="text"
                      name="price_40"
                      defaultValue={row.price_40 ?? ''}
                      placeholder="40 см"
                      style={{ width: 110, padding: '6px 10px', borderRadius: 8, border: '1.5px solid var(--color-divider)' }}
                    />
                    <input
                      type="text"
                      name="price_70"
                      defaultValue={row.price_70 ?? ''}
                      placeholder="70 см"
                      style={{ width: 110, padding: '6px 10px', borderRadius: 8, border: '1.5px solid var(--color-divider)' }}
                    />
                    <button type="submit" className="btn btn-ghost" style={{ padding: '6px 16px', fontSize: 12.5 }}>
                      Сохранить
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
