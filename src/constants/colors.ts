// KeyVault Color Palette
export const Colors = {
  // Backgrounds
  backgroundPrimary: '#FFFFFF',
  backgroundSecondary: '#F2F2F7',
  searchBarBackground: '#E5E5EA',
  
  // Text
  textPrimary: '#111111',
  textSecondary: '#8E8E93',
  
  // UI Elements
  divider: '#C7C7CC',
  primaryAction: '#007AFF',
  strongPasswordBadge: '#34C759',
  strongPasswordText: '#1C7C3A',
  destructive: '#FF3B30',
  black: '#000000',
  
  // Additional
  lightPurple: '#F0CCFF',
  periwinklePurple: '#800CCF5',
};

export const Typography = {
  screenTitle: {
    fontSize: 17,
    fontWeight: '600' as const,
    color: Colors.textPrimary,
  },
  listItemName: {
    fontSize: 17,
    fontWeight: '400' as const,
    color: Colors.textPrimary,
  },
  listItemSubtitle: {
    fontSize: 13,
    fontWeight: '400' as const,
    color: Colors.textSecondary,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.textSecondary,
    textTransform: 'uppercase' as const,
  },
  fieldLabel: {
    fontSize: 15,
    fontWeight: '400' as const,
    color: Colors.textSecondary,
  },
  fieldValue: {
    fontSize: 15,
    fontWeight: '400' as const,
    color: Colors.textPrimary,
  },
  verificationCode: {
    fontSize: 24,
    fontWeight: '600' as const,
    letterSpacing: 4,
    color: Colors.textPrimary,
  },
  badgeLabel: {
    fontSize: 13,
    fontWeight: '500' as const,
    color: Colors.strongPasswordText,
  },
};
