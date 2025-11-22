import { ANIMATION_DELAY_INCREMENT, ANIMATION_DURATION } from '../constants';

interface FadeInItemProps {
  children: React.ReactNode;
  index: number;
}

export const FadeInItem = ({ children, index }: FadeInItemProps) => (
  <div
    css={{
      opacity: 0,
      animation: `fadeInUp ${ANIMATION_DURATION}s ease-out forwards`,
      animationDelay: `${index * ANIMATION_DELAY_INCREMENT}s`,
      '@keyframes fadeInUp': {
        '0%': {
          opacity: 0,
          transform: 'translateY(20px)',
        },
        '100%': {
          opacity: 1,
          transform: 'translateY(0)',
        },
      },
    }}
  >
    {children}
  </div>
);
