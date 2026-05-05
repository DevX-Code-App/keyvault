import { useState, useEffect } from 'react';
import { Platform } from 'react-native';

export interface SubscriptionStatus {
  isPremium: boolean;
  isLoading: boolean;
  offerings: any;
  error: string | null;
}

// Simple mock data
const MOCK_OFFERINGS = {
  current: {
    identifier: 'default',
    availablePackages: [
      {
        identifier: '$rc_monthly',
        product: {
          identifier: 'keyvault_monthly_499',
          priceString: '$4.99',
        },
      },
    ],
  },
};

export const useSubscription = () => {
  // Initialize with different defaults based on platform
  const [status, setStatus] = useState<SubscriptionStatus>(() => {
    // On web, start with not loading and mock data ready
    if (Platform.OS === 'web') {
      console.log('[useSubscription] Initializing for web - NOT loading');
      return {
        isPremium: false,
        isLoading: false, // NOT loading on web!
        offerings: MOCK_OFFERINGS,
        error: null,
      };
    }
    
    // On mobile, start loading
    console.log('[useSubscription] Initializing for mobile - loading');
    return {
      isPremium: false,
      isLoading: true,
      offerings: null,
      error: null,
    };
  });

  useEffect(() => {
    // Only initialize on mobile
    if (Platform.OS !== 'web') {
      initializeRevenueCat();
    }
  }, []);

  const initializeRevenueCat = async () => {
    try {
      const Purchases = require('react-native-purchases').default;
      const { REVENUECAT_CONFIG, ENTITLEMENTS } = require('../config/revenuecat');

      if (REVENUECAT_CONFIG.apiKey && !REVENUECAT_CONFIG.apiKey.includes('YOUR_')) {
        await Purchases.configure({ apiKey: REVENUECAT_CONFIG.apiKey });

        const customerInfo = await Purchases.getCustomerInfo();
        const isPremium = customerInfo.entitlements.active[ENTITLEMENTS.premium] !== undefined;

        const offerings = await Purchases.getOfferings();

        setStatus({
          isPremium,
          isLoading: false,
          offerings,
          error: null,
        });
      } else {
        setStatus({
          isPremium: false,
          isLoading: false,
          offerings: null,
          error: 'RevenueCat API key not configured',
        });
      }
    } catch (error) {
      console.error('Error initializing RevenueCat:', error);
      setStatus({
        isPremium: false,
        isLoading: false,
        offerings: null,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  const purchasePackage = async (pkg: any): Promise<boolean> => {
    if (Platform.OS === 'web') {
      // Mock purchase for web
      return new Promise((resolve) => {
        setTimeout(() => {
          setStatus((prev) => ({
            ...prev,
            isPremium: true,
          }));
          resolve(true);
        }, 1000);
      });
    }

    try {
      const Purchases = require('react-native-purchases').default;
      const { ENTITLEMENTS } = require('../config/revenuecat');

      const { customerInfo } = await Purchases.purchasePackage(pkg);
      const isPremium = customerInfo.entitlements.active[ENTITLEMENTS.premium] !== undefined;

      setStatus((prev) => ({
        ...prev,
        isPremium,
      }));

      return isPremium;
    } catch (error: any) {
      if (error.userCancelled) {
        console.log('User cancelled purchase');
        return false;
      }
      console.error('Error purchasing package:', error);
      throw error;
    }
  };

  const restorePurchases = async (): Promise<boolean> => {
    if (Platform.OS === 'web') {
      return Promise.resolve(false);
    }

    try {
      const Purchases = require('react-native-purchases').default;
      const { ENTITLEMENTS } = require('../config/revenuecat');

      const customerInfo = await Purchases.restorePurchases();
      const isPremium = customerInfo.entitlements.active[ENTITLEMENTS.premium] !== undefined;

      setStatus((prev) => ({
        ...prev,
        isPremium,
      }));

      return isPremium;
    } catch (error) {
      console.error('Error restoring purchases:', error);
      throw error;
    }
  };

  return {
    ...status,
    purchasePackage,
    restorePurchases,
    refreshSubscription: initializeRevenueCat,
  };
};
