import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#090c11',
          color: '#ffffff',
          fontSize: 88,
          fontWeight: 700,
          letterSpacing: '-0.08em',
          lineHeight: 1,
          borderRadius: 36,
        }}
      >
        AL
        <span style={{ color: '#ffd300' }}>.</span>
      </div>
    ),
    { ...size },
  );
}
