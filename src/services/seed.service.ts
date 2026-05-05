/**
 * Database Seed Service
 * Seeds the database with sample data for development/testing
 */

import { db } from '../lib/db';
import { 
  users, 
  userSettings, 
  passwordEntries, 
  verificationCodes, 
  wifiNetworks 
} from '../lib/db/schema';

export async function seedDatabase() {
  console.log('🌱 Starting database seed...');

  try {
    const now = new Date();

    // 1. Create default user
    await db.insert(users).values({
      id: 'user-1',
      email: 'demo@keyvault.app',
      name: 'Demo User',
      createdAt: now,
      updatedAt: now,
    }).onConflictDoNothing();

    // 2. Create user settings
    await db.insert(userSettings).values({
      id: 'settings-1',
      userId: 'user-1',
      hasCompletedOnboarding: true,
      biometricEnabled: false,
      autoLockEnabled: true,
      dailyReminderEnabled: true,
      celebrationReminderEnabled: true,
      createdAt: now,
      updatedAt: now,
    }).onConflictDoNothing();

    // 3. Create password entries
    const passwords = [
      {
        id: 'pwd-1',
        userId: 'user-1',
        appName: 'Gmail',
        username: 'john.doe@gmail.com',
        password: 'SecurePass123!',
        website: 'https://mail.google.com',
        notes: 'Personal email account',
        strength: 'strong' as const,
        hasVerificationCode: false,
        createdAt: new Date('2024-01-15'),
        modifiedAt: new Date('2024-04-20'),
      },
      {
        id: 'pwd-2',
        userId: 'user-1',
        appName: 'Facebook',
        username: 'johndoe',
        password: 'FB_Pass456!',
        website: 'https://facebook.com',
        strength: 'strong' as const,
        hasVerificationCode: false,
        createdAt: new Date('2024-01-20'),
        modifiedAt: new Date('2024-04-18'),
      },
      {
        id: 'pwd-3',
        userId: 'user-1',
        appName: 'Netflix',
        username: 'john.doe@gmail.com',
        password: 'Netflix789!',
        website: 'https://netflix.com',
        strength: 'strong' as const,
        hasVerificationCode: false,
        createdAt: new Date('2024-02-01'),
        modifiedAt: new Date('2024-04-15'),
      },
      {
        id: 'pwd-4',
        userId: 'user-1',
        appName: 'Amazon',
        username: 'john.doe@gmail.com',
        password: 'Amz_Shop321!',
        website: 'https://amazon.com',
        strength: 'strong' as const,
        hasVerificationCode: false,
        createdAt: new Date('2024-02-10'),
        modifiedAt: new Date('2024-04-10'),
      },
      {
        id: 'pwd-5',
        userId: 'user-1',
        appName: 'GitHub',
        username: 'johndoe',
        password: 'GitHub_Dev999!',
        website: 'https://github.com',
        notes: 'Development account',
        strength: 'strong' as const,
        hasVerificationCode: true,
        createdAt: new Date('2024-02-15'),
        modifiedAt: new Date('2024-04-22'),
      },
      {
        id: 'pwd-6',
        userId: 'user-1',
        appName: 'LinkedIn',
        username: 'john-doe',
        password: 'LI_Career555!',
        website: 'https://linkedin.com',
        strength: 'strong' as const,
        hasVerificationCode: false,
        createdAt: new Date('2024-03-01'),
        modifiedAt: new Date('2024-04-19'),
      },
      {
        id: 'pwd-7',
        userId: 'user-1',
        appName: 'Spotify',
        username: 'johndoe',
        password: 'Spotify_Music777!',
        website: 'https://spotify.com',
        strength: 'strong' as const,
        hasVerificationCode: false,
        createdAt: new Date('2024-03-10'),
        modifiedAt: new Date('2024-04-16'),
      },
      {
        id: 'pwd-8',
        userId: 'user-1',
        appName: 'Dropbox',
        username: 'john.doe@gmail.com',
        password: 'DB_Cloud888!',
        website: 'https://dropbox.com',
        notes: 'Cloud storage',
        strength: 'strong' as const,
        hasVerificationCode: false,
        createdAt: new Date('2024-03-15'),
        modifiedAt: new Date('2024-04-12'),
      },
    ];

    for (const pwd of passwords) {
      await db.insert(passwordEntries).values(pwd).onConflictDoNothing();
    }

    // 4. Create verification codes (TOTP)
    const codes = [
      {
        id: 'totp-1',
        userId: 'user-1',
        appName: 'Google',
        username: 'john.doe@gmail.com',
        secret: 'JBSWY3DPEHPK3PXP',
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15'),
      },
      {
        id: 'totp-2',
        userId: 'user-1',
        appName: 'GitHub',
        username: 'johndoe',
        secret: 'KRSXG5CTMVRXEZLU',
        createdAt: new Date('2024-02-15'),
        updatedAt: new Date('2024-02-15'),
      },
      {
        id: 'totp-3',
        userId: 'user-1',
        appName: 'AWS',
        username: 'john.doe@company.com',
        secret: 'NVZXK4BANRQWC3LO',
        createdAt: new Date('2024-03-01'),
        updatedAt: new Date('2024-03-01'),
      },
    ];

    for (const code of codes) {
      await db.insert(verificationCodes).values(code).onConflictDoNothing();
    }

    // 5. Create WiFi networks
    const networks = [
      {
        id: 'wifi-1',
        userId: 'user-1',
        ssid: 'Home WiFi',
        password: 'MyHomePass123!',
        security: 'WPA2',
        isConnected: false,
        signalStrength: 85,
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-10'),
      },
      {
        id: 'wifi-2',
        userId: 'user-1',
        ssid: 'Office Network',
        password: 'OfficeSecure456!',
        security: 'WPA3',
        isConnected: false,
        signalStrength: 90,
        createdAt: new Date('2024-02-05'),
        updatedAt: new Date('2024-02-05'),
      },
      {
        id: 'wifi-3',
        userId: 'user-1',
        ssid: 'Coffee Shop',
        password: 'FreeWiFi789',
        security: 'WPA2',
        isConnected: false,
        signalStrength: 70,
        createdAt: new Date('2024-03-20'),
        updatedAt: new Date('2024-03-20'),
      },
    ];

    for (const network of networks) {
      await db.insert(wifiNetworks).values(network).onConflictDoNothing();
    }

    console.log('✅ Database seeded successfully!');
    return {
      success: true,
      message: 'Database seeded with sample data',
      counts: {
        users: 1,
        passwords: passwords.length,
        totpCodes: codes.length,
        wifiNetworks: networks.length,
      },
    };
  } catch (error) {
    console.error('❌ Seed failed:', error);
    throw error;
  }
}
