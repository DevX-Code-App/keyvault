import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Switch,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { lightImpact } from '../utils/haptics';
import { Colors, Typography } from '../constants/colors';
import { ChevronLeftIcon, ChevronRightIcon } from '../components/Icons';
import { useSubscription } from '../hooks/useSubscription';

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation();
  const { isPremium, isLoading } = useSubscription();
  const [autoLockEnabled, setAutoLockEnabled] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [dailyReminderEnabled, setDailyReminderEnabled] = useState(true);
  const [celebrationReminderEnabled, setCelebrationReminderEnabled] = useState(true);

  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    initials: 'JD',
  };

  const handleBack = () => {
    lightImpact();
    navigation.goBack();
  };

  const handleGoToPremium = () => {
    lightImpact();
    (navigation as any).navigate('Subscription');
  };

  const toggleAutoLock = (value: boolean) => {
    lightImpact();
    setAutoLockEnabled(value);
  };

  const toggleBiometric = (value: boolean) => {
    lightImpact();
    setBiometricEnabled(value);
  };

  const toggleDailyReminder = (value: boolean) => {
    lightImpact();
    setDailyReminderEnabled(value);
  };

  const toggleCelebrationReminder = (value: boolean) => {
    lightImpact();
    setCelebrationReminderEnabled(value);
  };

  const handleChangeMasterPassword = () => {
    lightImpact();
    Alert.alert('Change Master Password', 'Enter your current password to continue');
  };

  const handlePrivacyPolicy = () => {
    lightImpact();
    Alert.alert('Privacy Policy', 'View privacy policy');
  };

  const handleSignOut = () => {
    lightImpact();
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: () => {} },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Navigation Bar */}
      <View style={styles.navBar}>
        <TouchableOpacity
          style={styles.navButton}
          activeOpacity={0.6}
          onPress={handleBack}
        >
          <ChevronLeftIcon size={28} color={Colors.primaryAction} />
        </TouchableOpacity>
        <View style={styles.navCenter}>
          <Text style={styles.navTitle}>Profile</Text>
        </View>
        <View style={styles.navButton} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* User Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.initials}</Text>
          </View>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          
          {/* Premium Badge or Upgrade Button */}
          {!isLoading && (
            isPremium ? (
              <View style={styles.premiumBadge}>
                <Ionicons name="star" size={16} color="#FFD700" />
                <Text style={styles.premiumBadgeText}>Premium Member</Text>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.upgradeButton}
                activeOpacity={0.8}
                onPress={handleGoToPremium}
              >
                <Ionicons name="diamond" size={18} color="#FFF" />
                <Text style={styles.upgradeButtonText}>Upgrade to Premium</Text>
                <Text style={styles.upgradePrice}>$4.99/month</Text>
              </TouchableOpacity>
            )
          )}
        </View>

        {/* Security Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderText}>SECURITY</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Auto-Lock</Text>
            <Switch
              value={autoLockEnabled}
              onValueChange={toggleAutoLock}
              trackColor={{
                false: Colors.searchBarBackground,
                true: Colors.strongPasswordBadge,
              }}
              thumbColor={Colors.backgroundPrimary}
            />
          </View>
          <View style={styles.rowSeparator} />
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Biometric Unlock</Text>
            <Switch
              value={biometricEnabled}
              onValueChange={toggleBiometric}
              trackColor={{
                false: Colors.searchBarBackground,
                true: Colors.strongPasswordBadge,
              }}
              thumbColor={Colors.backgroundPrimary}
            />
          </View>
          <View style={styles.rowSeparator} />
          <TouchableOpacity
            style={styles.settingRow}
            activeOpacity={0.6}
            onPress={handleChangeMasterPassword}
          >
            <Text style={styles.settingLabel}>Change Master Password</Text>
            <ChevronRightIcon size={20} color={Colors.divider} />
          </TouchableOpacity>
        </View>

        {/* Notifications Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderText}>NOTIFICATIONS</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Daily Reminder</Text>
            <Switch
              value={dailyReminderEnabled}
              onValueChange={toggleDailyReminder}
              trackColor={{
                false: Colors.searchBarBackground,
                true: Colors.strongPasswordBadge,
              }}
              thumbColor={Colors.backgroundPrimary}
            />
          </View>
          <View style={styles.rowSeparator} />
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>Celebration Reminder</Text>
            <Switch
              value={celebrationReminderEnabled}
              onValueChange={toggleCelebrationReminder}
              trackColor={{
                false: Colors.searchBarBackground,
                true: Colors.strongPasswordBadge,
              }}
              thumbColor={Colors.backgroundPrimary}
            />
          </View>
        </View>

        {/* About Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderText}>ABOUT</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>App Version</Text>
            <Text style={styles.settingValue}>1.0.0</Text>
          </View>
          <View style={styles.rowSeparator} />
          <TouchableOpacity
            style={styles.settingRow}
            activeOpacity={0.6}
            onPress={handlePrivacyPolicy}
          >
            <Text style={styles.settingLabel}>Privacy Policy</Text>
            <ChevronRightIcon size={20} color={Colors.divider} />
          </TouchableOpacity>
          {isPremium && (
            <>
              <View style={styles.rowSeparator} />
              <TouchableOpacity
                style={styles.settingRow}
                activeOpacity={0.6}
                onPress={handleGoToPremium}
              >
                <Text style={styles.settingLabel}>Manage Subscription</Text>
                <ChevronRightIcon size={20} color={Colors.divider} />
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Sign Out */}
        <View style={styles.signOutContainer}>
          <TouchableOpacity
            style={styles.signOutButton}
            activeOpacity={0.6}
            onPress={handleSignOut}
          >
            <Text style={styles.signOutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundPrimary,
  },
  navBar: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.divider,
  },
  navButton: {
    paddingHorizontal: 8,
    justifyContent: 'center',
    width: 44,
  },
  navCenter: {
    flex: 1,
    alignItems: 'center',
  },
  navTitle: {
    ...Typography.screenTitle,
  },
  content: {
    flex: 1,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primaryAction,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '600',
    color: Colors.backgroundPrimary,
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 15,
    fontWeight: '400',
    color: Colors.textSecondary,
    marginBottom: 16,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  premiumBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFD700',
  },
  upgradeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryAction,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  upgradeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  upgradePrice: {
    fontSize: 12,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.8)',
    marginLeft: 4,
  },
  sectionHeader: {
    paddingTop: 24,
    paddingBottom: 8,
    paddingHorizontal: 16,
  },
  sectionHeaderText: {
    ...Typography.sectionHeader,
  },
  card: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 12,
    marginHorizontal: 16,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    minHeight: 44,
  },
  settingLabel: {
    ...Typography.fieldValue,
  },
  settingValue: {
    ...Typography.fieldLabel,
  },
  rowSeparator: {
    height: 0.5,
    backgroundColor: Colors.divider,
    marginLeft: 16,
  },
  signOutContainer: {
    paddingHorizontal: 16,
    paddingVertical: 32,
  },
  signOutButton: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  signOutText: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.destructive,
  },
});
