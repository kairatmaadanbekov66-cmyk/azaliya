import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          background: 'linear-gradient(135deg, #b8446f, #5c1931)',
          color: '#fff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: '-0.02em' }}>AZALIYA</div>
        <div style={{ fontSize: 40, fontStyle: 'italic', marginTop: 4, opacity: 0.9 }}>
          flowers two
        </div>
        <div style={{ fontSize: 32, marginTop: 28, opacity: 0.92 }}>
          Цветы в Бишкеке · Московская, 163 · 24/7
        </div>
      </div>
    ),
    { ...size }
  );
}
