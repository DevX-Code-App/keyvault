import { Platform } from 'react-native';
import * as schema from './schema';
import type { PasswordEntry, VerificationCode, WiFiNetwork } from './schema';

// Platform-specific database implementation
let db: any;

if (Platform.OS === 'web') {
  // For web, we'll use a mock implementation with in-memory storage
  console.warn('SQLite is not available on web. Using in-memory mock database.');
  
  // Sample data for web preview
  const mockPasswords: PasswordEntry[] = [
    {
      id: '1',
      userId: 'user-1',
      appName: 'Facebook',
      username: 'sarah@email.com',
      password: 'SecurePass123!',
      website: 'https://facebook.com',
      notes: null,
      iconUrl: null,
      strength: 'medium',
      hasVerificationCode: false,
      createdAt: new Date('2024-01-15'),
      modifiedAt: new Date('2024-01-15'),
    },
    {
      id: '2',
      userId: 'user-1',
      appName: 'Gmail',
      username: 'sarah.johnson@gmail.com',
      password: 'MyEmail2024$',
      website: 'https://mail.google.com',
      notes: 'Main email account',
      iconUrl: null,
      strength: 'strong',
      hasVerificationCode: true,
      createdAt: new Date('2024-01-10'),
      modifiedAt: new Date('2024-02-01'),
    },
    {
      id: '3',
      userId: 'user-1',
      appName: 'Twitter',
      username: '@sarahj',
      password: 'Twitter123',
      website: 'https://twitter.com',
      notes: null,
      iconUrl: null,
      strength: 'weak',
      hasVerificationCode: false,
      createdAt: new Date('2024-02-01'),
      modifiedAt: new Date('2024-02-01'),
    },
  ];

  const mockCodes: VerificationCode[] = [
    {
      id: '1',
      userId: 'user-1',
      appName: 'Google',
      username: 'sarah.johnson@gmail.com',
      secret: 'JBSWY3DPEHPK3PXP',
      iconUrl: null,
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-10'),
    },
    {
      id: '2',
      userId: 'user-1',
      appName: 'GitHub',
      username: 'sarahj',
      secret: 'JBSWY3DPEHPK3PXQ',
      iconUrl: null,
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15'),
    },
  ];

  const mockWiFi: WiFiNetwork[] = [
    {
      id: '1',
      userId: 'user-1',
      ssid: 'Home WiFi',
      password: 'MyHomeWiFi2024',
      security: 'WPA2',
      isConnected: true,
      signalStrength: 85,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
    },
    {
      id: '2',
      userId: 'user-1',
      ssid: 'Office Network',
      password: 'OfficeSecure123',
      security: 'WPA2 Enterprise',
      isConnected: false,
      signalStrength: 70,
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date('2024-01-05'),
    },
  ];
  
  // Create a mock db that returns sample data
  db = {
    select: () => ({
      from: (table: any) => ({
        where: () => ({
          orderBy: () => ({
            then: async () => {
              if (table === schema.passwordEntries) return mockPasswords;
              if (table === schema.verificationCodes) return mockCodes;
              if (table === schema.wifiNetworks) return mockWiFi;
              return [];
            },
          }),
          limit: async () => {
            if (table === schema.passwordEntries) return [mockPasswords[0]];
            if (table === schema.verificationCodes) return [mockCodes[0]];
            if (table === schema.wifiNetworks) return [mockWiFi[0]];
            return [];
          },
        }),
        orderBy: () => {
          if (table === schema.passwordEntries) return Promise.resolve(mockPasswords);
          if (table === schema.verificationCodes) return Promise.resolve(mockCodes);
          if (table === schema.wifiNetworks) return Promise.resolve(mockWiFi);
          return Promise.resolve([]);
        },
        limit: async () => {
          if (table === schema.passwordEntries) return [mockPasswords[0]];
          if (table === schema.verificationCodes) return [mockCodes[0]];
          if (table === schema.wifiNetworks) return [mockWiFi[0]];
          return [];
        },
      }),
    }),
    insert: (table: any) => ({
      values: (data: any) => ({
        returning: async () => {
          const newId = String(Date.now());
          const newItem = { ...data, id: newId, createdAt: new Date(), modifiedAt: new Date() };
          if (table === schema.passwordEntries) {
            mockPasswords.push(newItem);
            return [newItem];
          }
          if (table === schema.verificationCodes) {
            mockCodes.push(newItem);
            return [newItem];
          }
          if (table === schema.wifiNetworks) {
            mockWiFi.push(newItem);
            return [newItem];
          }
          return [newItem];
        },
      }),
    }),
    update: (table: any) => ({
      set: (data: any) => ({
        where: () => ({
          returning: async () => {
            const updated = { ...data, modifiedAt: new Date() };
            return [updated];
          },
        }),
      }),
    }),
    delete: () => ({
      where: () => Promise.resolve({ changes: 1 }),
    }),
  };
} else {
  // For iOS/Android, use real SQLite
  const { drizzle } = require('drizzle-orm/expo-sqlite');
  const { openDatabaseSync } = require('expo-sqlite');
  
  // Open SQLite database (automatically creates if it doesn't exist)
  const expoDb = openDatabaseSync('keyvault.db');
  
  // Create Drizzle instance with Expo SQLite
  db = drizzle(expoDb, { schema });
}

export { db };

// Re-export schema for convenience
export * from './schema';
export { schema };
