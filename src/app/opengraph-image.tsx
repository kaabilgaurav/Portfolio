import { ImageResponse } from 'next/og';
import { siteConfig } from '@/data/site';

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background:
            'radial-gradient(circle at 82% 18%, rgba(33, 79, 224, 0.34), transparent 52%), #040507',
          color: '#f3f4f6',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            fontSize: '22px',
            color: '#82a7ff',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          <div
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '999px',
              backgroundColor: '#4d7dff',
            }}
          />
          {siteConfig.role} · {siteConfig.location}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '82px',
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1.0,
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: '30px',
              color: '#b0b8c5',
              maxWidth: '920px',
              lineHeight: 1.4,
            }}
          >
            Java · Spring Boot · PostgreSQL · REST APIs
          </div>
        </div>
      </div>
    ),
    size,
  );
}
