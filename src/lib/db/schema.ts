import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

// Users table - for authentication
export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  avatar: text('avatar'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
});

// Password entries table
export const passwordEntries = sqliteTable('password_entries', {
  id: text('id').primaryKey(),
  userId: text('user_id').references(() => users.id),
  appName: text('app_name').notNull(),
  username: text('username').notNull(),
  password: text('password').notNull(),
  website: text('website'),
  notes: text('notes'),
  iconUrl: text('icon_url'),
  strength: text('strength', { enum: ['weak', 'medium', 'strong'] }),
  hasVerificationCode: integer('has_verification_code', { mode: 'boolean' }).default(false),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  modifiedAt: integer('modified_at', { mode: 'timestamp' }).notNull(),
});

// Verification codes table (2FA TOTP)
export const verificationCodes = sqliteTable('verification_codes', {
  id: text('id').primaryKey(),
  userId: text('user_id').references(() => users.id),
  appName: text('app_name').notNull(),
  username: text('username').notNull(),
  secret: text('secret').notNull(),
  iconUrl: text('icon_url'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
});

// WiFi networks table
export const wifiNetworks = sqliteTable('wifi_networks', {
  id: text('id').primaryKey(),
  userId: text('user_id').references(() => users.id),
  ssid: text('ssid').notNull(),
  password: text('password').notNull(),
  security: text('security').notNull(),
  isConnected: integer('is_connected', { mode: 'boolean' }).default(false),
  signalStrength: integer('signal_strength').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
});

// User settings/preferences
export const userSettings = sqliteTable('user_settings', {
  id: text('id').primaryKey(),
  userId: text('user_id').references(() => users.id).unique(),
  autoLockEnabled: integer('auto_lock_enabled', { mode: 'boolean' }).default(true),
  biometricEnabled: integer('biometric_enabled', { mode: 'boolean' }).default(false),
  dailyReminderEnabled: integer('daily_reminder_enabled', { mode: 'boolean' }).default(true),
  celebrationReminderEnabled: integer('celebration_reminder_enabled', { mode: 'boolean' }).default(true),
  hasCompletedOnboarding: integer('has_completed_onboarding', { mode: 'boolean' }).default(false),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export type PasswordEntry = typeof passwordEntries.$inferSelect;
export type InsertPasswordEntry = typeof passwordEntries.$inferInsert;

export type VerificationCode = typeof verificationCodes.$inferSelect;
export type InsertVerificationCode = typeof verificationCodes.$inferInsert;

export type WiFiNetwork = typeof wifiNetworks.$inferSelect;
export type InsertWiFiNetwork = typeof wifiNetworks.$inferInsert;

export type UserSettings = typeof userSettings.$inferSelect;
export type InsertUserSettings = typeof userSettings.$inferInsert;
