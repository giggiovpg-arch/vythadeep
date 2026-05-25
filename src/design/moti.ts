import { View, ScrollView, Text, Pressable } from 'react-native';
import { motify } from 'moti';

export const MotiView = motify(View)();
export const MotiScrollView = motify(ScrollView)();
export const MotiText = motify(Text)();
export const MotiPressable = motify(Pressable)();

export const springConfig = {
  damping: 18,
  stiffness: 200,
  mass: 1,
};

export const fadeIn = {
  from: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { type: 'spring', ...springConfig },
};

export const slideUp = {
  from: { opacity: 0, translateY: 20 },
  animate: { opacity: 1, translateY: 0 },
  transition: { type: 'spring', ...springConfig },
};

export const scaleDown = {
  from: { scale: 1 },
  animate: { scale: 0.97 },
  transition: { type: 'spring', damping: 20, stiffness: 300 },
};

export const scaleUp = {
  from: { scale: 0.95, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { type: 'spring', ...springConfig },
};
