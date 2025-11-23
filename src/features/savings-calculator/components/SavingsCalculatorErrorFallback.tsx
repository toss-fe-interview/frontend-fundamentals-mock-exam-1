import type { FallbackProps } from 'react-error-boundary';

export function SavingsCalculatorErrorFallback({ resetErrorBoundary }: FallbackProps) {
  const handleRetry = () => {
    resetErrorBoundary();
  };

  return (
    <div
      role="alert"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        padding: 24,
      }}
    >
      <h2 style={{ margin: 0 }}>문제가 발생했어요.</h2>
      <p style={{ margin: 0, color: '#6b7280' }}>페이지를 새로고침한 뒤 다시 시도해 주세요.</p>
      <button type="button" onClick={handleRetry} style={{ marginTop: 8 }}>
        다시 시도하기
      </button>
    </div>
  );
}
