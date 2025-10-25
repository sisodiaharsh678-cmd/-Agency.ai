// src/animations.js
import { useSpring } from '@react-spring/web';

export const useFadeIn = () => useSpring({ opacity: 1, from: { opacity: 0 }, config: { duration: 800 } });

export const useFadeInUp = () =>
  useSpring({ opacity: 1, y: 0, from: { opacity: 0, y: 50 }, config: { duration: 800 } });
