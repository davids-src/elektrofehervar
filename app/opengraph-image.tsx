import { ImageResponse } from 'next/server';

export const runtime = 'edge';
export const alt = 'Elektro Fehérvár – Lakossági villanyszerelés Székesfehérváron';
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: 'space-between',
          backgroundColor: '#0B1424',
          padding: '64px 72px',
          color: '#F5F7FA',
          fontFamily: 'Inter, system-ui, sans-serif',
          border: '12px solid #111E30',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '10px',
              border: '3px solid #E7B800',
              backgroundColor: '#16243A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="28" height="36" viewBox="0 0 24 36" fill="none">
              <path d="M14 2 L3 19 h7 l-3 15 L21 15 h-7 l4 -13 z" fill="#E7B800" />
            </svg>
          </div>
          <div style={{ display: 'flex', fontSize: '30px', fontWeight: 800, letterSpacing: '0.5px' }}>
            <span style={{ color: '#F5F7FA' }}>ELEKTRO</span>
            <span style={{ color: '#E7B800', marginLeft: '10px' }}>FEHÉRVÁR</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', maxWidth: '980px' }}>
          <div
            style={{
              display: 'flex',
              fontSize: '20px',
              fontWeight: 600,
              color: '#E7B800',
              letterSpacing: '1px',
            }}
          >
            LAKOSSÁGI VILLANYSZERELÉS • SZÉKESFEHÉRVÁR ÉS FEJÉR VÁRMEGYE
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '52px',
              fontWeight: 700,
              lineHeight: 1.15,
              color: '#F5F7FA',
            }}
          >
            Kisebb javításoktól a teljes hálózatfelújításig, saját szakemberrel.
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '26px',
              lineHeight: 1.4,
              color: '#AAB5C5',
            }}
          >
            Konnektorok • Hibakeresés • Elosztószekrények • Hálózatfelújítás • Új építés
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid #26364C',
            paddingTop: '24px',
            fontSize: '22px',
            color: '#AAB5C5',
          }}
        >
          <span>elektrofehervar.hu</span>
          <span style={{ color: '#E7B800', fontWeight: 600 }}>Közvetlen szakmai egyeztetés</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
