import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../constants/colors';
import { LockIcon } from '../components/Icons';
import { 
  getUserSettings, 
  updateUserSettings, 
  setCurrentUserId 
} from '../services/database.service';
import { lightImpact } from '../utils/haptics';

export const OnboardingScreen: React.FC = () => {
  const navigation = useNavigation();

  const completeOnboarding = async () => {
    try {
      // Set the default user (from seed data)
      const userId = 'user-1';
      setCurrentUserId(userId);
      
      // Update user settings to mark onboarding as complete
      const settings = await getUserSettings(userId);
      if (settings) {
        await updateUserSettings(userId, {
          hasCompletedOnboarding: true,
        });
      }
      
      navigation.navigate('Main' as never);
    } catch (error) {
      console.error('Error completing onboarding:', error);
      // Still navigate even if settings update fails
      navigation.navigate('Main' as never);
    }
  };

  const handleSignInWithApple = () => {
    lightImpact();
    // TODO: Implement Apple Sign In with DevX Cloud auth
    completeOnboarding();
  };

  const handleSignInWithEmail = () => {
    lightImpact();
    // TODO: Navigate to email sign in with DevX Cloud auth
    completeOnboarding();
  };

  const handleContinueWithoutAccount = () => {
    lightImpact();
    completeOnboarding();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <LockIcon size={80} color={Colors.primaryAction} />
          </View>
        </View>

        {/* Title and Tagline */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>KeyVault</Text>
          <Text style={styles.tagline}>
            Your personal password manager.{'\n'}
            Secure, simple, and trustworthy.
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.appleButton}
            activeOpacity={0.8}
            onPress={handleSignInWithApple}
          >
            <Text style={styles.appleButtonText}>Sign in with Apple</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.emailButton}
            activeOpacity={0.6}
            onPress={handleSignInWithEmail}
          >
            <Text style={styles.emailButtonText}>Sign in with Email</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.6}
            onPress={handleContinueWithoutAccount}
          >
            <Text style={styles.continueLink}>Continue without account</Text>
          </TouchableOpacity>
        </View>

        {/* Terms */}
        <Text style={styles.terms}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundPrimary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: Colors.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  tagline: {
    fontSize: 17,
    fontWeight: '400',
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
  },
  appleButton: {
    backgroundColor: Colors.black,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  appleButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.backgroundPrimary,
  },
  emailButton: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  emailButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  continueLink: {
    fontSize: 15,
    fontWeight: '400',
    color: Colors.primaryAction,
    textAlign: 'center',
  },
  terms: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 40,
    lineHeight: 16,
  },
});
