import { ImageResponse } from 'next/og';

<<<<<<< HEAD
export const dynamic = 'force-static';

=======
>>>>>>> 2874c2c94a33ff211491c669902a0a256cb8cdb4
export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0f172a',
          borderRadius: 7,
          color: '#ffffff',
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: '-0.04em',
        }}
      >
<<<<<<< HEAD
        ZQ
=======
        CM
>>>>>>> 2874c2c94a33ff211491c669902a0a256cb8cdb4
      </div>
    ),
    { ...size }
  );
}
