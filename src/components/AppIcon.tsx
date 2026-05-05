import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';

interface AppIconProps {
  appName: string;
  size?: number;
  iconUrl?: string;
}

export const AppIcon: React.FC<AppIconProps> = ({ appName, size = 36, iconUrl }) => {
  // Generate a color based on app name
  const getColorFromName = (name: string): string => {
    const colors = [
      '#007AFF', '#34C759', '#FF3B30', '#FF9500', '#AF52DE',
      '#5856D6', '#FF2D55', '#5AC8FA', '#FFCC00', '#FF6482',
    ];
    const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[index % colors.length];
  };

  const initial = appName.charAt(0).toUpperCase();
  const backgroundColor = getColorFromName(appName);

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size * 0.22,
          backgroundColor,
        },
      ]}
    >
      <Text style={[styles.initial, { fontSize: size * 0.5 }]}>{initial}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  initial: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
