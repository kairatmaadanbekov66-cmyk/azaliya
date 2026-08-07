import Link from 'next/link';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/content';

export const metadata = { title: 'Страница не найдена' };

export default function NotFound() {
  return (
    <div className="page">
      <div
        className="wrap"
        style={{
          paddingTop: 'calc(4 * var(--leading))',
          paddingBottom: 'calc(4 * var(--leading))',
          textAlign: 'center',
        }}
      >
        <span className="kicker">404</span>
        <h1 className="section-title" style={{ marginTop: 6 }}>Такой страницы не нашлось</h1>
        <p className="sub" style={{ margin: 'var(--half) auto 0', maxWidth: 'var(--measure)' }}>
          Возможно, ссылка устарела. Но букеты никуда не делись — загляните в каталог
          или позвоните, если что-то искали конкретное.
        </p>
        <div className="row" style={{ justifyContent: 'center', marginTop: 'var(--leading)' }}>
          <Link href="/katalog" className="btn btn-primary">В каталог</Link>
          <a href={PHONE_HREF} className="btn btn-ghost">{PHONE_DISPLAY}</a>
        </div>
      </div>
    </div>
  );
}
