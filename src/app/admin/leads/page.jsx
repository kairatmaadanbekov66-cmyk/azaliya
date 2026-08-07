import { createClient } from '../../../lib/supabase/server';
import LeadStatusSelect from '../../../components/admin/LeadStatusSelect';

export const metadata = { title: 'Заявки' };

const CHANNEL_LABELS = { whatsapp: 'WhatsApp', call: 'Звонок' };

function formatDate(iso) {
  return new Date(iso).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default async function LeadsPage() {
  const supabase = await createClient();
  const { data: leads, error } = await supabase
    .from('leads')
    .select('id, created_at, channel, product, status, source_page, filials(name)')
    .order('created_at', { ascending: false })
    .limit(200);

  return (
    <div>
      <h1 className="section-title" style={{ fontSize: 24, marginBottom: 'var(--half)' }}>Заявки</h1>
      <p style={{ fontSize: 13.5, opacity: 0.75, maxWidth: '60ch' }}>
        Клик по «Позвонить»/«WhatsApp» на сайте пишет сюда факт обращения — имя и телефон клиент
        оставляет уже в переписке, здесь их нет. Собеседник узнаётся по времени и товару.
      </p>

      {error && <p style={{ color: 'var(--color-accent-700)' }}>Не удалось загрузить заявки: {error.message}</p>}

      <div className="table-scroll" style={{ overflowX: 'auto', marginTop: 'var(--half)' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Когда</th>
              <th>Канал</th>
              <th>Товар / повод</th>
              <th>Филиал</th>
              <th>Страница</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {leads?.map((lead) => (
              <tr key={lead.id}>
                <td>{formatDate(lead.created_at)}</td>
                <td>{CHANNEL_LABELS[lead.channel] ?? lead.channel ?? '—'}</td>
                <td>{lead.product ?? '—'}</td>
                <td>{lead.filials?.name ?? '—'}</td>
                <td style={{ fontSize: 12.5, opacity: 0.7 }}>{lead.source_page ?? '—'}</td>
                <td>
                  <LeadStatusSelect id={lead.id} status={lead.status} />
                </td>
              </tr>
            ))}
            {leads?.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', opacity: 0.6, padding: '2rem 0' }}>
                  Заявок пока нет.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
