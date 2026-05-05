import { Platform } from 'react-native';

// RevenueCat API Keys
// Get these from: https://app.revenuecat.com/projects/proj1684bc45/api-keys
export const REVENUECAT_CONFIG = {
  // TODO: Add your RevenueCat API keys here
  // iOS: Get from App Store Connect
  // Android: Get from Google Play Console
  // Test: Use test store key for development
  apiKey: Platform.select({
    ios: 'YOUR_IOS_API_KEY',
    android: 'YOUR_ANDROID_API_KEY',
    default: 'YOUR_TEST_STORE_API_KEY', // For web/testing
  }),
};

// Subscription Product IDs
export const SUBSCRIPTION_IDS = {
  monthly: 'keyvault_monthly_499', // $4.99/month
};

// Entitlements
export const ENTITLEMENTS = {
  premium: 'premium',
};

// Offering IDs
export const OFFERINGS = {
  default: 'default',
};

// Package IDs
export const PACKAGES = {
  monthly: '$rc_monthly',
};
