'use client';

import { useTransition } from 'react';
import { updateLeadStatus } from '../../app/admin/actions';

const STATUS_LABELS = {
  new: 'Новая',
  contacted: 'Написали',
  in_progress: 'В работе',
  done: 'Выполнено',
  cancelled: 'Отменено',
};

export default function LeadStatusSelect({ id, status }) {
  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    const formData = new FormData();
    formData.set('id', id);
    formData.set('status', e.target.value);
    startTransition(() => updateLeadStatus(formData));
  }

  return (
    <select
      defaultValue={status}
      onChange={handleChange}
      disabled={isPending}
      className="admin-badge"
      style={{ border: '1.5px solid var(--color-divider)', background: 'var(--color-surface)' }}
    >
      {Object.entries(STATUS_LABELS).map(([value, label]) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
}
