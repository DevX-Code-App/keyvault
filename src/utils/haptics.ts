/**
 * Haptic Feedback Utility
 * Cross-platform haptic feedback that works on iOS, Android, and Web
 */

import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

/**
 * Light impact haptic feedback
 * Only triggers on native platforms (iOS/Android)
 * Silently does nothing on web
 */
export const lightImpact = async (): Promise<void> => {
  if (Platform.OS === 'web') {
    return; // No haptics on web
  }
  
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch (error) {
    // Silently fail - haptics are not critical
    console.debug('Haptic feedback not available:', error);
  }
};

/**
 * Medium impact haptic feedback
 */
export const mediumImpact = async (): Promise<void> => {
  if (Platform.OS === 'web') {
    return;
  }
  
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  } catch (error) {
    console.debug('Haptic feedback not available:', error);
  }
};

/**
 * Heavy impact haptic feedback
 */
export const heavyImpact = async (): Promise<void> => {
  if (Platform.OS === 'web') {
    return;
  }
  
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  } catch (error) {
    console.debug('Haptic feedback not available:', error);
  }
};

/**
 * Success notification haptic
 */
export const notificationSuccess = async (): Promise<void> => {
  if (Platform.OS === 'web') {
    return;
  }
  
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch (error) {
    console.debug('Haptic feedback not available:', error);
  }
};

/**
 * Warning notification haptic
 */
export const notificationWarning = async (): Promise<void> => {
  if (Platform.OS === 'web') {
    return;
  }
  
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  } catch (error) {
    console.debug('Haptic feedback not available:', error);
  }
};

/**
 * Error notification haptic
 */
export const notificationError = async (): Promise<void> => {
  if (Platform.OS === 'web') {
    return;
  }
  
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  } catch (error) {
    console.debug('Haptic feedback not available:', error);
  }
};

/**
 * Selection haptic feedback (for pickers, sliders, etc)
 */
export const selectionChanged = async (): Promise<void> => {
  if (Platform.OS === 'web') {
    return;
  }
  
  try {
    await Haptics.selectionAsync();
  } catch (error) {
    console.debug('Haptic feedback not available:', error);
  }
};
