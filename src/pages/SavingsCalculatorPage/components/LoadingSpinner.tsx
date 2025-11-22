import { Flex, colors } from 'tosslib';

export const LoadingSpinner = () => (
  <Flex alignItems="center" justifyContent="center" css={{ padding: '40px 0' }}>
    <div
      css={{
        width: '40px',
        height: '40px',
        border: `3px solid ${colors.grey200}`,
        borderTop: `3px solid ${colors.blue600}`,
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
        '@keyframes spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      }}
    />
  </Flex>
);
