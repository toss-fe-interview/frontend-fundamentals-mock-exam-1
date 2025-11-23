import React from 'react';

export const SwitchComponent = ({
  object,
  switchKey,
}: {
  object: Record<string, string | React.ReactNode>;
  switchKey: string;
}) => {
  return object[switchKey as keyof typeof object] || null;
};
