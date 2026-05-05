import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSubscription } from '../hooks/useSubscription';
import { lightImpact } from '../utils/haptics';

const FEATURES = [
  { icon: 'lock-closed', text: 'Unlimited passwords' },
  { icon: 'shield-checkmark', text: 'Advanced encryption' },
  { icon: 'cloud-upload', text: 'Cloud backup & sync' },
  { icon: 'finger-print', text: 'Biometric security' },
  { icon: 'refresh', text: 'Password generator' },
  { icon: 'shield', text: 'Security breach alerts' },
];

export default function SubscriptionScreen({ navigation }: any) {
  const subscriptionData = useSubscription();
  const [purchasing, setPurchasing] = useState(false);

  // Destructure with fallback values
  const isPremium = subscriptionData?.isPremium || false;
  const isLoading = subscriptionData?.isLoading ?? true;
  const offerings = subscriptionData?.offerings || null;
  const purchasePackage = subscriptionData?.purchasePackage;
  const restorePurchases = subscriptionData?.restorePurchases;

  console.log('[SubscriptionScreen] Render - isLoading:', isLoading, 'isPremium:', isPremium, 'offerings:', !!offerings);

  const handlePurchase = async () => {
    if (!purchasePackage) return;
    
    await lightImpact();
    setPurchasing(true);

    try {
      const monthlyPackage = offerings?.current?.availablePackages?.find(
        (pkg: any) => pkg.identifier === '$rc_monthly'
      );

      if (!monthlyPackage) {
        Alert.alert('Error', 'Monthly package not found');
        setPurchasing(false);
        return;
      }

      const success = await purchasePackage(monthlyPackage);

      if (success) {
        if (Platform.OS === 'web') {
          Alert.alert(
            'Demo Mode 🎉',
            'On real mobile devices, this would process your payment and unlock premium features!',
            [{ text: 'OK', onPress: () => navigation.goBack() }]
          );
        } else {
          Alert.alert(
            'Welcome to Premium! 🎉',
            'You now have access to all premium features.',
            [{ text: 'OK', onPress: () => navigation.goBack() }]
          );
        }
      }
    } catch (error: any) {
      if (!error.userCancelled) {
        Alert.alert('Purchase Failed', error.message || 'Please try again later');
      }
    } finally {
      setPurchasing(false);
    }
  };

  const handleRestore = async () => {
    if (!restorePurchases) return;
    
    await lightImpact();
    setPurchasing(true);

    try {
      const success = await restorePurchases();

      if (success) {
        Alert.alert(
          'Success! 🎉',
          'Your subscription has been restored.',
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
      } else {
        Alert.alert('No Subscription Found', 'No active subscription to restore.');
      }
    } catch (error: any) {
      Alert.alert('Restore Failed', error.message || 'Please try again later');
    } finally {
      setPurchasing(false);
    }
  };

  // Show loading state
  if (isLoading) {
    console.log('[SubscriptionScreen] Rendering loading spinner');
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FFF" />
        <Text style={styles.loadingText}>Loading subscription...</Text>
        <Text style={styles.loadingDebug}>
          Platform: {Platform.OS}
        </Text>
      </View>
    );
  }

  console.log('[SubscriptionScreen] Not loading, rendering main content');

  // Show premium status
  if (isPremium) {
    return (
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.premiumBadge}>
            <Ionicons name="star" size={40} color="#FFD700" />
            <Text style={styles.premiumTitle}>You're Premium!</Text>
            <Text style={styles.premiumSubtitle}>
              Enjoying all premium features ✨
            </Text>
          </View>

          <View style={styles.featuresContainer}>
            {FEATURES.map((feature, index) => (
              <View key={index} style={styles.featureRow}>
                <Ionicons name={feature.icon as any} size={24} color="#4CAF50" />
                <Text style={styles.featureText}>{feature.text}</Text>
                <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.secondaryButtonText}>Back to App</Text>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>
    );
  }

  // Show subscription offer
  const monthlyPackage = offerings?.current?.availablePackages?.find(
    (pkg: any) => pkg.identifier === '$rc_monthly'
  );

  const priceString = monthlyPackage?.product?.priceString || '$4.99';

  return (
    <LinearGradient colors={['#667eea', '#764ba2']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="close" size={28} color="#FFF" />
          </TouchableOpacity>

          <Ionicons name="lock-closed" size={60} color="#FFD700" />
          <Text style={styles.title}>Unlock Premium</Text>
          <Text style={styles.subtitle}>
            Get unlimited access to all features
          </Text>
        </View>

        <View style={styles.featuresContainer}>
          {FEATURES.map((feature, index) => (
            <View key={index} style={styles.featureRow}>
              <Ionicons name={feature.icon as any} size={24} color="#FFF" />
              <Text style={styles.featureText}>{feature.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.pricingCard}>
          <View style={styles.pricingHeader}>
            <Text style={styles.pricingTitle}>Monthly Plan</Text>
            <Text style={styles.pricingSubtitle}>{priceString}/month</Text>
          </View>

          <Text style={styles.pricingDescription}>
            • Cancel anytime{'\n'}
            • No commitment{'\n'}
            • Instant access
          </Text>

          {Platform.OS === 'web' && (
            <View style={styles.demoNotice}>
              <Ionicons name="information-circle" size={20} color="#FFD700" />
              <Text style={styles.demoText}>
                Preview Mode - Real payments on mobile apps
              </Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={[styles.subscribeButton, purchasing && styles.buttonDisabled]}
          onPress={handlePurchase}
          disabled={purchasing}
        >
          {purchasing ? (
            <ActivityIndicator color="#667eea" />
          ) : (
            <>
              <Text style={styles.subscribeButtonText}>
                {Platform.OS === 'web' ? 'Try Demo Purchase' : 'Start Free Trial'}
              </Text>
              <Ionicons name="arrow-forward" size={24} color="#667eea" />
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.restoreButton} onPress={handleRestore} disabled={purchasing}>
          <Text style={styles.restoreButtonText}>Restore Purchases</Text>
        </TouchableOpacity>

        <Text style={styles.disclaimer}>
          Your subscription will automatically renew unless cancelled at least 24
          hours before the end of the current period.
        </Text>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#667eea',
  },
  loadingText: {
    color: '#FFF',
    fontSize: 16,
    marginTop: 15,
  },
  loadingDebug: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    marginTop: 10,
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  closeButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    padding: 10,
    zIndex: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 10,
    textAlign: 'center',
  },
  premiumBadge: {
    alignItems: 'center',
    marginBottom: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    padding: 30,
  },
  premiumTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
    marginTop: 15,
  },
  premiumSubtitle: {
    fontSize: 16,
    color: '#FFF',
    marginTop: 10,
  },
  featuresContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  featureText: {
    flex: 1,
    fontSize: 16,
    color: '#FFF',
    marginLeft: 15,
  },
  pricingCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  pricingHeader: {
    alignItems: 'center',
    marginBottom: 15,
  },
  pricingTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  pricingSubtitle: {
    fontSize: 20,
    color: '#FFF',
    marginTop: 5,
  },
  pricingDescription: {
    fontSize: 14,
    color: '#FFF',
    lineHeight: 24,
  },
  demoNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    padding: 10,
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    borderRadius: 8,
  },
  demoText: {
    fontSize: 13,
    color: '#FFD700',
    marginLeft: 8,
    flex: 1,
  },
  subscribeButton: {
    backgroundColor: '#FFD700',
    borderRadius: 12,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  subscribeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#667eea',
    marginRight: 10,
  },
  restoreButton: {
    padding: 15,
    alignItems: 'center',
  },
  restoreButtonText: {
    fontSize: 16,
    color: '#FFF',
    textDecorationLine: 'underline',
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  disclaimer: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    marginTop: 10,
  },
});
