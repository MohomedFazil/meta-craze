import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger once
gsap.registerPlugin(ScrollTrigger);

// Custom useGSAP hook that mimics @gsap/react behavior
export const useGSAP = (callback: () => void | (() => void), options?: {
  scope?: React.RefObject<HTMLElement>;
  dependencies?: React.DependencyList;
}) => {
  const contextRef = useRef<gsap.Context | null>(null);
  useLayoutEffect(() => {
    const scope = options?.scope?.current || undefined;

    // Create GSAP context for scoped animations
    contextRef.current = gsap.context(() => {
      callback();
    }, scope);
    return () => {
      contextRef.current?.revert();
    };
  }, options?.dependencies || []);
  return contextRef;
};
export const useGSAPConfig = () => {
  useLayoutEffect(() => {
    ScrollTrigger.refresh();
  }, []);
  return {
    gsap,
    ScrollTrigger
  };
};

// Helper to split text into characters for animation
export const splitText = (text: string) => {
  return text.split('').map((char, index) => ({
    char: char === ' ' ? '\u00A0' : char,
    id: `char-${index}-${Math.random().toString(36).substr(2, 9)}`
  }));
};