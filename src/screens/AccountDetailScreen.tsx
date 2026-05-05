import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { lightImpact } from '../utils/haptics';
import * as Clipboard from 'expo-clipboard';
import { Colors, Typography } from '../constants/colors';
import { RootStackParamList, PasswordEntry } from '../types';
import { AppIcon } from '../components/AppIcon';
import {
  ChevronLeftIcon,
  ShareIcon,
  EyeIcon,
  EyeOffIcon,
  ShieldIcon,
} from '../components/Icons';
import { getPasswordEntryById } from '../services/database.service';

type AccountDetailRouteProp = RouteProp<RootStackParamList, 'AccountDetail'>;

export const AccountDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<AccountDetailRouteProp>();
  const { entryId } = route.params;

  const [entry, setEntry] = useState<PasswordEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [passwordVisible, setPasswordVisible] = useState(false);

  useEffect(() => {
    loadEntry();
  }, [entryId]);

  const loadEntry = async () => {
    try {
      setLoading(true);
      const data = await getPasswordEntryById(entryId);
      if (data) {
        setEntry(data);
      } else {
        Alert.alert('Error', 'Password entry not found');
        navigation.goBack();
      }
    } catch (error) {
      console.error('Error loading password entry:', error);
      Alert.alert('Error', 'Failed to load password entry');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    lightImpact();
    navigation.goBack();
  };

  const handleShare = () => {
    lightImpact();
    Alert.alert('Share', 'Share password securely');
  };

  const handleEdit = () => {
    lightImpact();
    Alert.alert('Edit', 'Edit password entry');
  };

  const handleCopyPassword = async () => {
    if (!entry) return;
    lightImpact();
    await Clipboard.setStringAsync(entry.password);
    Alert.alert('Copied', 'Password copied to clipboard');
  };

  const togglePasswordVisibility = () => {
    lightImpact();
    setPasswordVisible(!passwordVisible);
  };

  const handleSetUpCode = () => {
    lightImpact();
    Alert.alert('Set Up Code', 'Add verification code for this account');
  };

  const formatDate = (date: Date): string => {
    const now = new Date();
    const dateObj = new Date(date);
    const diffInDays = Math.floor(
      (now.getTime() - dateObj.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return 'Yesterday';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    return dateObj.toLocaleDateString();
  };

  if (loading || !entry) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.container, styles.loadingContainer]}>
          <ActivityIndicator size="large" color={Colors.primaryAction} />
        </View>
      </SafeAreaView>
    );
  }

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
        <View style={styles.navCenter} />
        <TouchableOpacity
          style={styles.navIconButton}
          activeOpacity={0.6}
          onPress={handleShare}
        >
          <ShareIcon size={22} color={Colors.primaryAction} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navButton}
          activeOpacity={0.6}
          onPress={handleEdit}
        >
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* App Icon and Name */}
        <View style={styles.header}>
          <AppIcon appName={entry.appName} size={56} />
          <Text style={styles.appName}>{entry.appName}</Text>
        </View>

        {/* Account Details Card */}
        <View style={styles.card}>
          {/* Username */}
          <View style={styles.row}>
            <Text style={styles.label}>User Name</Text>
            <Text style={styles.value}>{entry.username}</Text>
          </View>

          <View style={styles.rowSeparator} />

          {/* Password */}
          <TouchableOpacity
            style={styles.row}
            activeOpacity={0.6}
            onPress={handleCopyPassword}
          >
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <Text style={styles.value}>
                {passwordVisible ? entry.password : '••••••••••'}
              </Text>
              <TouchableOpacity
                style={styles.eyeButton}
                activeOpacity={0.6}
                onPress={togglePasswordVisibility}
              >
                {passwordVisible ? (
                  <EyeOffIcon size={20} color={Colors.textSecondary} />
                ) : (
                  <EyeIcon size={20} color={Colors.textSecondary} />
                )}
              </TouchableOpacity>
            </View>
          </TouchableOpacity>

          {entry.website && (
            <>
              <View style={styles.rowSeparator} />
              <View style={styles.row}>
                <Text style={styles.label}>Website</Text>
                <Text style={styles.value} numberOfLines={1}>
                  {entry.website}
                </Text>
              </View>
            </>
          )}

          <View style={styles.rowSeparator} />

          {/* Modified Date */}
          <View style={styles.row}>
            <Text style={styles.label}>Modified</Text>
            <Text style={styles.value}>{formatDate(entry.modifiedAt)}</Text>
          </View>

          {entry.notes && (
            <>
              <View style={styles.rowSeparator} />
              <View style={styles.notesRow}>
                <Text style={styles.label}>Notes</Text>
                <Text style={styles.notesValue}>{entry.notes}</Text>
              </View>
            </>
          )}
        </View>

        {/* Strong Password Badge */}
        {entry.strength === 'strong' && (
          <View style={styles.badgeContainer}>
            <View style={styles.badge}>
              <ShieldIcon size={16} color={Colors.strongPasswordBadge} />
              <Text style={styles.badgeText}>Strong Password</Text>
            </View>
            <Text style={styles.badgeDescription}>
              This password is long, difficult to guess, and unique. For
              additional security, add a verification code to this account.
            </Text>
            {!entry.hasVerificationCode && (
              <TouchableOpacity activeOpacity={0.6} onPress={handleSetUpCode}>
                <Text style={styles.setupCodeLink}>Set Up Code...</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundPrimary,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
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
  },
  navIconButton: {
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  navCenter: {
    flex: 1,
  },
  editButtonText: {
    fontSize: 17,
    fontWeight: '400',
    color: Colors.primaryAction,
  },
  content: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingTop: 24,
    paddingBottom: 16,
  },
  appName: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginTop: 12,
  },
  card: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: 8,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    minHeight: 44,
  },
  notesRow: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  label: {
    ...Typography.fieldLabel,
    marginRight: 16,
  },
  value: {
    ...Typography.fieldValue,
    flex: 1,
    textAlign: 'right',
  },
  notesValue: {
    ...Typography.fieldValue,
    marginTop: 4,
  },
  passwordContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  eyeButton: {
    marginLeft: 8,
    padding: 4,
  },
  rowSeparator: {
    height: 0.5,
    backgroundColor: Colors.divider,
    marginLeft: 16,
  },
  badgeContainer: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 32,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  badgeText: {
    ...Typography.badgeLabel,
    marginLeft: 6,
  },
  badgeDescription: {
    fontSize: 13,
    fontWeight: '400',
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  setupCodeLink: {
    fontSize: 15,
    fontWeight: '400',
    color: Colors.primaryAction,
    marginTop: 8,
  },
});
