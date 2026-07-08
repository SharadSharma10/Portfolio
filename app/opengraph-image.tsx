import { ImageResponse } from 'next/og';
import { profile } from '@/data/profile';

export const runtime = 'edge';
export const alt = 'Sharad Sharma — Web Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          backgroundColor: '#0d1117',
          backgroundImage:
            'radial-gradient(ellipse 60% 60% at 80% 20%, rgba(188,140,255,0.18), transparent), radial-gradient(ellipse 50% 50% at 10% 90%, rgba(227,179,65,0.14), transparent)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: '#f0836c' }} />
          <div style={{ width: 14, height: 14, borderRadius: 999, background: '#e3b341' }} />
          <div style={{ width: 14, height: 14, borderRadius: 999, background: '#3fb950' }} />
          <div style={{ marginLeft: 16, color: '#57606a', fontSize: 24 }}>about.tsx</div>
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 72,
            fontWeight: 700,
            color: '#e6edf3',
            display: 'flex',
          }}
        >
          {profile.name}
        </div>
        <div style={{ marginTop: 16, fontSize: 34, color: '#e3b341', display: 'flex' }}>
          {profile.title} · {profile.subtitle}
        </div>
        <div style={{ marginTop: 28, fontSize: 26, color: '#9aa5b1', display: 'flex' }}>
          {profile.heroLine}
        </div>
      </div>
    ),
    { ...size }
  );
}
