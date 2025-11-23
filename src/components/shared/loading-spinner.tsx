import { BeatLoader } from 'react-spinners';

export function LoadingSpinner({ size = 10 }: { size?: number }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
      <BeatLoader color="#1ea7fd" size={size} />
    </div>
  );
}
