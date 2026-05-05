/**
 * Database Migration Service
 * Runs database migrations on app startup
 */

import { db } from '../lib/db';
import { sql } from 'drizzle-orm';

export async function runMigrations() {
  console.log('🔄 Running database migrations...');

  try {
    // Create users table
    await db.run(sql`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        avatar TEXT,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      )
    `);

    await db.run(sql`
      CREATE UNIQUE INDEX IF NOT EXISTS users_email_unique ON users (email)
    `);

    // Create password_entries table
    await db.run(sql`
      CREATE TABLE IF NOT EXISTS password_entries (
        id TEXT PRIMARY KEY NOT NULL,
        user_id TEXT,
        app_name TEXT NOT NULL,
        username TEXT NOT NULL,
        password TEXT NOT NULL,
        website TEXT,
        notes TEXT,
        icon_url TEXT,
        strength TEXT,
        has_verification_code INTEGER DEFAULT 0,
        created_at INTEGER NOT NULL,
        modified_at INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);

    // Create user_settings table
    await db.run(sql`
      CREATE TABLE IF NOT EXISTS user_settings (
        id TEXT PRIMARY KEY NOT NULL,
        user_id TEXT,
        auto_lock_enabled INTEGER DEFAULT 1,
        biometric_enabled INTEGER DEFAULT 0,
        daily_reminder_enabled INTEGER DEFAULT 1,
        celebration_reminder_enabled INTEGER DEFAULT 1,
        has_completed_onboarding INTEGER DEFAULT 0,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);

    await db.run(sql`
      CREATE UNIQUE INDEX IF NOT EXISTS user_settings_user_id_unique ON user_settings (user_id)
    `);

    // Create verification_codes table
    await db.run(sql`
      CREATE TABLE IF NOT EXISTS verification_codes (
        id TEXT PRIMARY KEY NOT NULL,
        user_id TEXT,
        app_name TEXT NOT NULL,
        username TEXT NOT NULL,
        secret TEXT NOT NULL,
        icon_url TEXT,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);

    // Create wifi_networks table
    await db.run(sql`
      CREATE TABLE IF NOT EXISTS wifi_networks (
        id TEXT PRIMARY KEY NOT NULL,
        user_id TEXT,
        ssid TEXT NOT NULL,
        password TEXT NOT NULL,
        security TEXT NOT NULL,
        is_connected INTEGER DEFAULT 0,
        signal_strength INTEGER NOT NULL,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);

    console.log('✅ Database migrations completed');
  } catch (error) {
    console.error('❌ Migration failed:', error);
    throw error;
  }
}
