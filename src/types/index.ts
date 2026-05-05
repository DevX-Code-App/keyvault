// Re-export database types
export type {
  User,
  PasswordEntry,
  VerificationCode,
  WiFiNetwork,
  UserSettings,
} from '../lib/db/schema';

// Navigation types
export type RootStackParamList = {
  Onboarding: undefined;
  SignIn: undefined;
  Survey: undefined;
  Main: undefined;
  AccountDetail: { entryId: string };
  VerificationCodes: undefined;
  WiFiPasswords: undefined;
  Profile: undefined;
  Subscription: undefined;
};

// Additional UI types
export interface BibleVerse {
  text: string;
  book: string;
  chapter: number;
  verse: number;
}
