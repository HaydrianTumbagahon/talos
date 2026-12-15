import { createContext, useContext } from 'react';

export const TransitionContext = createContext({ go: () => {} });

export function useTransition() {
  return useContext(TransitionContext);
}
