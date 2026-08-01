import { useEffect, useState } from 'react';
import { PROMOS } from '../data/content';

const OTHER_OPTION = 'Другое / свой вариант';
const PRODUCT_OPTIONS = [...PROMOS.map((p) => p.title), OTHER_OPTION];

export default function OrderForm({ presetProduct }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [product, setProduct] = useState(OTHER_OPTION);
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [error, setError] = useState('');

  useEffect(() => {
    if (presetProduct) setProduct(presetProduct);
  }, [presetProduct]);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, product, comment }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Не удалось отправить заказ');
      }
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setError(err.message || 'Не удалось отправить заказ');
    }
  }

  if (status === 'success') {
    return (
      <div className="order-success">
        <p>Заказ отправлен! Мы свяжемся с вами в ближайшее время.</p>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            setStatus('idle');
            setName('');
            setPhone('');
            setComment('');
          }}
        >
          Оформить ещё один заказ
        </button>
      </div>
    );
  }

  return (
    <form className="order-form" id="order-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="order-name">Имя</label>
        <input
          id="order-name"
          className="input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="order-phone">Телефон</label>
        <input
          id="order-phone"
          className="input"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+996 700 000 000"
          autoComplete="tel"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="order-product">Букет</label>
        <select
          id="order-product"
          className="input"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        >
          {PRODUCT_OPTIONS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="order-comment">Комментарий (адрес, пожелания)</label>
        <textarea
          id="order-comment"
          className="input"
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </div>
      {status === 'error' && <p className="order-error">{error}</p>}
      <button type="submit" className="btn btn-primary btn-block" disabled={status === 'sending'}>
        {status === 'sending' ? 'Отправляем…' : 'Отправить заказ'}
      </button>
    </form>
  );
}
