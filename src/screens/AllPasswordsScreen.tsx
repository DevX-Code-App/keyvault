import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Colors, Typography } from '../constants/colors';
import { RootStackParamList, PasswordEntry } from '../types';
import { AppIcon } from '../components/AppIcon';
import { ChevronRightIcon, SearchIcon, MicrophoneIcon, PlusIcon } from '../components/Icons';
import { 
  getAllPasswordEntries, 
  getAllVerificationCodes, 
  getAllWiFiNetworks 
} from '../services/database.service';
import { lightImpact } from '../utils/haptics';

type NavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;

export const AllPasswordsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [entries, setEntries] = useState<PasswordEntry[]>([]);
  const [codesCount, setCodesCount] = useState(0);
  const [wifiCount, setWifiCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const [passwordData, codesData, wifiData] = await Promise.all([
        getAllPasswordEntries(),
        getAllVerificationCodes(),
        getAllWiFiNetworks(),
      ]);
      setEntries(passwordData);
      setCodesCount(codesData.length);
      setWifiCount(wifiData.length);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Load data on mount and when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [])
  );

  const filteredEntries = entries.filter(
    (entry) =>
      entry.appName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEntryPress = (entry: PasswordEntry) => {
    lightImpact();
    navigation.navigate('AccountDetail', { entryId: entry.id });
  };

  const handleSelectPress = () => {
    lightImpact();
    // TODO: Enable multi-select mode
  };

  const handleAddPress = () => {
    lightImpact();
    // TODO: Navigate to add new password
  };

  const handleVerificationCodesPress = () => {
    lightImpact();
    navigation.navigate('VerificationCodes');
  };

  const handleWiFiPress = () => {
    lightImpact();
    navigation.navigate('WiFiPasswords');
  };

  const handleProfilePress = () => {
    lightImpact();
    navigation.navigate('Profile');
  };

  if (loading) {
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
        <View style={styles.navLeft} />
        <View style={styles.navCenter}>
          <Text style={styles.navTitle}>Passwords</Text>
          <Text style={styles.itemCount}>{entries.length} Items</Text>
        </View>
        <TouchableOpacity
          style={styles.navButton}
          activeOpacity={0.6}
          onPress={handleSelectPress}
        >
          <Text style={styles.selectButtonText}>Select</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Access Cards */}
        <View style={styles.quickAccessContainer}>
          <TouchableOpacity
            style={styles.quickAccessCard}
            activeOpacity={0.6}
            onPress={handleVerificationCodesPress}
          >
            <Text style={styles.quickAccessTitle}>Codes</Text>
            <Text style={styles.quickAccessCount}>{codesCount}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickAccessCard}
            activeOpacity={0.6}
            onPress={handleWiFiPress}
          >
            <Text style={styles.quickAccessTitle}>Wi-Fi</Text>
            <Text style={styles.quickAccessCount}>{wifiCount}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickAccessCard}
            activeOpacity={0.6}
            onPress={handleProfilePress}
          >
            <Text style={styles.quickAccessTitle}>Profile</Text>
            <Text style={styles.quickAccessSubtitle}>Settings</Text>
          </TouchableOpacity>
        </View>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderText}>ALL PASSWORDS</Text>
        </View>

        {/* Password List */}
        <View style={styles.listContainer}>
          {filteredEntries.map((entry, index) => (
            <React.Fragment key={entry.id}>
              <TouchableOpacity
                style={styles.listItem}
                activeOpacity={0.6}
                onPress={() => handleEntryPress(entry)}
              >
                <AppIcon appName={entry.appName} size={36} />
                <View style={styles.listItemContent}>
                  <Text style={styles.listItemName}>{entry.appName}</Text>
                  <Text style={styles.listItemSubtitle}>{entry.username}</Text>
                </View>
                <ChevronRightIcon size={20} color={Colors.divider} />
              </TouchableOpacity>
              {index < filteredEntries.length - 1 && (
                <View style={styles.separator} />
              )}
            </React.Fragment>
          ))}
        </View>
      </ScrollView>

      {/* Search Bar and Add Button */}
      <View style={styles.bottomBar}>
        <View style={styles.searchBar}>
          <SearchIcon size={18} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor={Colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <MicrophoneIcon size={18} color={Colors.textSecondary} />
        </View>
        <TouchableOpacity
          style={styles.addButton}
          activeOpacity={0.6}
          onPress={handleAddPress}
        >
          <PlusIcon size={24} color={Colors.primaryAction} />
        </TouchableOpacity>
      </View>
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.divider,
  },
  navLeft: {
    width: 60,
  },
  navButton: {
    width: 60,
    alignItems: 'flex-end',
  },
  selectButtonText: {
    fontSize: 17,
    fontWeight: '400',
    color: Colors.primaryAction,
  },
  navCenter: {
    flex: 1,
    alignItems: 'center',
  },
  navTitle: {
    ...Typography.screenTitle,
  },
  itemCount: {
    fontSize: 13,
    fontWeight: '400',
    color: Colors.textSecondary,
    marginTop: 2,
  },
  content: {
    flex: 1,
  },
  quickAccessContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    gap: 12,
  },
  quickAccessCard: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 12,
    padding: 12,
    minHeight: 70,
  },
  quickAccessTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  quickAccessCount: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primaryAction,
  },
  quickAccessSubtitle: {
    fontSize: 13,
    fontWeight: '400',
    color: Colors.textSecondary,
  },
  sectionHeader: {
    paddingTop: 24,
    paddingBottom: 8,
    paddingHorizontal: 16,
  },
  sectionHeaderText: {
    ...Typography.sectionHeader,
  },
  listContainer: {
    backgroundColor: Colors.backgroundPrimary,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: Colors.backgroundPrimary,
  },
  listItemContent: {
    flex: 1,
    marginLeft: 12,
  },
  listItemName: {
    ...Typography.listItemName,
  },
  listItemSubtitle: {
    ...Typography.listItemSubtitle,
    marginTop: 2,
  },
  separator: {
    height: 0.5,
    backgroundColor: Colors.divider,
    marginLeft: 64,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderTopWidth: 0.5,
    borderTopColor: Colors.divider,
    backgroundColor: Colors.backgroundPrimary,
  },
  searchBar: {
    flex: 1,
    height: 36,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.searchBarBackground,
    borderRadius: 10,
    paddingHorizontal: 8,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 17,
    color: Colors.textPrimary,
    marginLeft: 6,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.searchBarBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
