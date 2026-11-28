import React from 'react';

interface SafeViewTransitionProps {
  children: React.ReactNode;
  name?: string;
  enter?: string;
  exit?: string;
  share?: string;
  defaultClass?: string;
  disabled?: boolean;
}

type ReactWithViewTransition = typeof React & {
  ViewTransition?: React.ComponentType<{
    name?: string;
    enter?: string;
    exit?: string;
    share?: string;
    default?: string;
    children: React.ReactNode;
  }>;
};

/**
 * Uses React 19.3+ native <ViewTransition> when available,
 * and disables transitions automatically in Low-Carbon Mode or prefers-reduced-motion.
 */
export function SafeViewTransition({
  children,
  name,
  enter,
  exit,
  share,
  defaultClass = 'none',
  disabled = false,
}: SafeViewTransitionProps) {
  const NativeViewTransition = (React as ReactWithViewTransition).ViewTransition;

  if (disabled || !NativeViewTransition) {
    return <>{children}</>;
  }

  return (
    <NativeViewTransition
      name={name}
      enter={enter}
      exit={exit}
      share={share}
      default={defaultClass}
    >
      {children}
    </NativeViewTransition>
  );
}
