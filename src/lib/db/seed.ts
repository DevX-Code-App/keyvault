/**
 * Database Seed Script
 * 
 * Populates the database with initial mock data for development.
 * Run this after creating the database schema.
 */

import { db } from './index';
import { 
  users, 
  passwordEntries, 
  verificationCodes, 
  wifiNetworks,
  userSettings,
} from './schema';

// Generate a simple UUID-like ID
const generateId = () => Math.random().toString(36).substring(2, 15);

export const seedDatabase = async () => {
  console.log('🌱 Seeding database...');

  try {
    // Create a default user
    const defaultUser = {
      id: 'user-1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      avatar: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.insert(users).values(defaultUser);
    console.log('✅ Created default user');

    // Create user settings
    await db.insert(userSettings).values({
      id: 'settings-1',
      userId: 'user-1',
      autoLockEnabled: true,
      biometricEnabled: false,
      dailyReminderEnabled: true,
      celebrationReminderEnabled: true,
      hasCompletedOnboarding: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    console.log('✅ Created user settings');

    // Seed password entries
    const passwords = [
      {
        id: generateId(),
        userId: 'user-1',
        appName: 'Instagram',
        username: 'john.doe@example.com',
        password: 'StrongP@ss123!XyZ',
        website: 'https://instagram.com',
        notes: '',
        strength: 'strong' as const,
        hasVerificationCode: true,
        createdAt: new Date('2025-04-20'),
        modifiedAt: new Date('2025-04-20'),
      },
      {
        id: generateId(),
        userId: 'user-1',
        appName: 'Netflix',
        username: 'johndoe@gmail.com',
        password: 'MyNetflix2024!Secure',
        website: 'https://netflix.com',
        notes: 'Family account',
        strength: 'strong' as const,
        hasVerificationCode: false,
        createdAt: new Date('2025-04-18'),
        modifiedAt: new Date('2025-04-18'),
      },
      {
        id: generateId(),
        userId: 'user-1',
        appName: 'Amazon',
        username: 'john.doe@example.com',
        password: 'Amazon#SecurePass99',
        website: 'https://amazon.com',
        notes: '',
        strength: 'strong' as const,
        hasVerificationCode: true,
        createdAt: new Date('2025-04-15'),
        modifiedAt: new Date('2025-04-15'),
      },
      {
        id: generateId(),
        userId: 'user-1',
        appName: 'GitHub',
        username: 'johndoe',
        password: 'GitH@b_Developer2024',
        website: 'https://github.com',
        notes: 'Work account',
        strength: 'strong' as const,
        hasVerificationCode: true,
        createdAt: new Date('2025-04-10'),
        modifiedAt: new Date('2025-04-10'),
      },
      {
        id: generateId(),
        userId: 'user-1',
        appName: 'Spotify',
        username: 'john.doe@example.com',
        password: 'SpotifyMusic#2024',
        website: 'https://spotify.com',
        notes: '',
        strength: 'strong' as const,
        hasVerificationCode: false,
        createdAt: new Date('2025-04-05'),
        modifiedAt: new Date('2025-04-05'),
      },
      {
        id: generateId(),
        userId: 'user-1',
        appName: 'Twitter',
        username: '@johndoe',
        password: 'Twitter!Secure123',
        website: 'https://twitter.com',
        notes: '',
        strength: 'strong' as const,
        hasVerificationCode: false,
        createdAt: new Date('2025-03-30'),
        modifiedAt: new Date('2025-03-30'),
      },
      {
        id: generateId(),
        userId: 'user-1',
        appName: 'LinkedIn',
        username: 'john.doe@example.com',
        password: 'LinkedIn@Prof2024',
        website: 'https://linkedin.com',
        notes: 'Professional network',
        strength: 'strong' as const,
        hasVerificationCode: false,
        createdAt: new Date('2025-03-25'),
        modifiedAt: new Date('2025-03-25'),
      },
      {
        id: generateId(),
        userId: 'user-1',
        appName: 'Dropbox',
        username: 'johndoe@gmail.com',
        password: 'Dropbox#Storage99',
        website: 'https://dropbox.com',
        notes: '',
        strength: 'strong' as const,
        hasVerificationCode: false,
        createdAt: new Date('2025-03-20'),
        modifiedAt: new Date('2025-03-20'),
      },
    ];

    await db.insert(passwordEntries).values(passwords);
    console.log(`✅ Created ${passwords.length} password entries`);

    // Seed verification codes
    const codes = [
      {
        id: generateId(),
        userId: 'user-1',
        appName: 'Instagram',
        username: 'john.doe@example.com',
        secret: 'JBSWY3DPEHPK3PXP',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: generateId(),
        userId: 'user-1',
        appName: 'Amazon',
        username: 'john.doe@example.com',
        secret: 'HXDMVJECJJWSRB3H',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: generateId(),
        userId: 'user-1',
        appName: 'GitHub',
        username: 'johndoe',
        secret: 'MFRGGZDFMZTWQ2LK',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    await db.insert(verificationCodes).values(codes);
    console.log(`✅ Created ${codes.length} verification codes`);

    // Seed WiFi networks
    const networks = [
      {
        id: generateId(),
        userId: 'user-1',
        ssid: 'Home Network',
        password: 'MyHomeWiFi2024!',
        security: 'WPA2 Personal',
        isConnected: true,
        signalStrength: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: generateId(),
        userId: 'user-1',
        ssid: 'Office WiFi',
        password: 'OfficeSecure@123',
        security: 'WPA2 Enterprise',
        isConnected: false,
        signalStrength: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: generateId(),
        userId: 'user-1',
        ssid: 'Guest Network',
        password: 'Guest2024WiFi',
        security: 'WPA2 Personal',
        isConnected: false,
        signalStrength: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    await db.insert(wifiNetworks).values(networks);
    console.log(`✅ Created ${networks.length} WiFi networks`);

    console.log('✅ Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
};

// Run seed if this file is executed directly
if (require.main === module) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}
