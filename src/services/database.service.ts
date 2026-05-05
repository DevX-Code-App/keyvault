/**
 * Database Service
 * 
 * Unified data access layer that works with both:
 * - Local SQLite (via Drizzle ORM)
 * - DevX Code Cloud (via HTTP API)
 * 
 * Automatically switches based on environment configuration.
 */

import { db } from '../lib/db';
import { 
  passwordEntries, 
  verificationCodes, 
  wifiNetworks, 
  users,
  userSettings,
  type PasswordEntry,
  type VerificationCode,
  type WiFiNetwork,
  type User,
  type UserSettings,
  type InsertPasswordEntry,
  type InsertVerificationCode,
  type InsertWiFiNetwork,
  type InsertUser,
  type InsertUserSettings,
} from '../lib/db/schema';
import { eq, desc } from 'drizzle-orm';
import { getCloudClient, isCloudEnabled } from '../lib/devx-cloud';

// Current user ID (in production, this would come from auth context)
let currentUserId: string | null = null;

export const setCurrentUserId = (userId: string | null) => {
  currentUserId = userId;
};

export const getCurrentUserId = (): string | null => {
  return currentUserId;
};

// ============ Password Entries ============

export const getAllPasswordEntries = async (): Promise<PasswordEntry[]> => {
  if (isCloudEnabled()) {
    const client = getCloudClient();
    if (client) {
      // TODO: Implement cloud API call when DevX Cloud is ready
      // return client.get<PasswordEntry[]>('/passwords');
    }
  }
  
  // Local SQLite
  const query = currentUserId
    ? db.select().from(passwordEntries).where(eq(passwordEntries.userId, currentUserId))
    : db.select().from(passwordEntries);
  
  return query.orderBy(desc(passwordEntries.modifiedAt));
};

export const getPasswordEntryById = async (id: string): Promise<PasswordEntry | undefined> => {
  if (isCloudEnabled()) {
    const client = getCloudClient();
    if (client) {
      // TODO: Implement cloud API call
      // return client.get<PasswordEntry>(`/passwords/${id}`);
    }
  }
  
  const results = await db.select()
    .from(passwordEntries)
    .where(eq(passwordEntries.id, id))
    .limit(1);
  
  return results[0];
};

export const createPasswordEntry = async (entry: InsertPasswordEntry): Promise<PasswordEntry> => {
  if (isCloudEnabled()) {
    const client = getCloudClient();
    if (client) {
      // TODO: Implement cloud API call
      // return client.post<PasswordEntry>('/passwords', entry);
    }
  }
  
  const [newEntry] = await db.insert(passwordEntries).values(entry).returning();
  return newEntry;
};

export const updatePasswordEntry = async (
  id: string,
  entry: Partial<InsertPasswordEntry>
): Promise<PasswordEntry> => {
  if (isCloudEnabled()) {
    const client = getCloudClient();
    if (client) {
      // TODO: Implement cloud API call
      // return client.put<PasswordEntry>(`/passwords/${id}`, entry);
    }
  }
  
  const [updated] = await db.update(passwordEntries)
    .set({ ...entry, modifiedAt: new Date() })
    .where(eq(passwordEntries.id, id))
    .returning();
  
  return updated;
};

export const deletePasswordEntry = async (id: string): Promise<void> => {
  if (isCloudEnabled()) {
    const client = getCloudClient();
    if (client) {
      // TODO: Implement cloud API call
      // await client.delete(`/passwords/${id}`);
      return;
    }
  }
  
  await db.delete(passwordEntries).where(eq(passwordEntries.id, id));
};

// ============ Verification Codes ============

export const getAllVerificationCodes = async (): Promise<VerificationCode[]> => {
  if (isCloudEnabled()) {
    const client = getCloudClient();
    if (client) {
      // TODO: Implement cloud API call
      // return client.get<VerificationCode[]>('/verification-codes');
    }
  }
  
  const query = currentUserId
    ? db.select().from(verificationCodes).where(eq(verificationCodes.userId, currentUserId))
    : db.select().from(verificationCodes);
  
  return query.orderBy(desc(verificationCodes.createdAt));
};

export const getVerificationCodeById = async (id: string): Promise<VerificationCode | undefined> => {
  const results = await db.select()
    .from(verificationCodes)
    .where(eq(verificationCodes.id, id))
    .limit(1);
  
  return results[0];
};

export const createVerificationCode = async (code: InsertVerificationCode): Promise<VerificationCode> => {
  if (isCloudEnabled()) {
    const client = getCloudClient();
    if (client) {
      // TODO: Implement cloud API call
      // return client.post<VerificationCode>('/verification-codes', code);
    }
  }
  
  const [newCode] = await db.insert(verificationCodes).values(code).returning();
  return newCode;
};

export const deleteVerificationCode = async (id: string): Promise<void> => {
  if (isCloudEnabled()) {
    const client = getCloudClient();
    if (client) {
      // TODO: Implement cloud API call
      // await client.delete(`/verification-codes/${id}`);
      return;
    }
  }
  
  await db.delete(verificationCodes).where(eq(verificationCodes.id, id));
};

// ============ WiFi Networks ============

export const getAllWiFiNetworks = async (): Promise<WiFiNetwork[]> => {
  if (isCloudEnabled()) {
    const client = getCloudClient();
    if (client) {
      // TODO: Implement cloud API call
      // return client.get<WiFiNetwork[]>('/wifi-networks');
    }
  }
  
  const query = currentUserId
    ? db.select().from(wifiNetworks).where(eq(wifiNetworks.userId, currentUserId))
    : db.select().from(wifiNetworks);
  
  return query.orderBy(desc(wifiNetworks.createdAt));
};

export const createWiFiNetwork = async (network: InsertWiFiNetwork): Promise<WiFiNetwork> => {
  if (isCloudEnabled()) {
    const client = getCloudClient();
    if (client) {
      // TODO: Implement cloud API call
      // return client.post<WiFiNetwork>('/wifi-networks', network);
    }
  }
  
  const [newNetwork] = await db.insert(wifiNetworks).values(network).returning();
  return newNetwork;
};

export const deleteWiFiNetwork = async (id: string): Promise<void> => {
  if (isCloudEnabled()) {
    const client = getCloudClient();
    if (client) {
      // TODO: Implement cloud API call
      // await client.delete(`/wifi-networks/${id}`);
      return;
    }
  }
  
  await db.delete(wifiNetworks).where(eq(wifiNetworks.id, id));
};

// ============ Users ============

export const getUserById = async (id: string): Promise<User | undefined> => {
  const results = await db.select()
    .from(users)
    .where(eq(users.id, id))
    .limit(1);
  
  return results[0];
};

export const getUserByEmail = async (email: string): Promise<User | undefined> => {
  const results = await db.select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  
  return results[0];
};

export const createUser = async (user: InsertUser): Promise<User> => {
  if (isCloudEnabled()) {
    const client = getCloudClient();
    if (client) {
      // TODO: Implement cloud API call
      // return client.post<User>('/users', user);
    }
  }
  
  const [newUser] = await db.insert(users).values(user).returning();
  return newUser;
};

// ============ User Settings ============

export const getUserSettings = async (userId: string): Promise<UserSettings | undefined> => {
  const results = await db.select()
    .from(userSettings)
    .where(eq(userSettings.userId, userId))
    .limit(1);
  
  return results[0];
};

export const updateUserSettings = async (
  userId: string,
  settings: Partial<InsertUserSettings>
): Promise<UserSettings> => {
  if (isCloudEnabled()) {
    const client = getCloudClient();
    if (client) {
      // TODO: Implement cloud API call
      // return client.put<UserSettings>(`/users/${userId}/settings`, settings);
    }
  }
  
  const [updated] = await db.update(userSettings)
    .set({ ...settings, updatedAt: new Date() })
    .where(eq(userSettings.userId, userId))
    .returning();
  
  return updated;
};

export const createUserSettings = async (settings: InsertUserSettings): Promise<UserSettings> => {
  const [newSettings] = await db.insert(userSettings).values(settings).returning();
  return newSettings;
};
