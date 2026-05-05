import React, { useState } from 'react';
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
import { lightImpact } from '../utils/haptics';
import { Colors, Typography } from '../constants/colors';
import { WiFiNetwork } from '../types';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
  WiFiIcon,
} from '../components/Icons';
import { getAllWiFiNetworks } from '../services/database.service';

export const WiFiPasswordsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [networks, setNetworks] = useState<WiFiNetwork[]>([]);
  const [loading, setLoading] = useState(true);

  const loadNetworks = async () => {
    try {
      setLoading(true);
      const data = await getAllWiFiNetworks();
      setNetworks(data);
    } catch (error) {
      console.error('Error loading WiFi networks:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      loadNetworks();
    }, [])
  );

  const filteredNetworks = networks.filter((network) =>
    network.ssid.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBack = () => {
    lightImpact();
    navigation.goBack();
  };

  const handleSelectPress = () => {
    lightImpact();
    // TODO: Enable multi-select mode
  };

  const handleNetworkPress = (network: WiFiNetwork) => {
    lightImpact();
    // TODO: Navigate to WiFi detail screen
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
        <TouchableOpacity
          style={styles.navButton}
          activeOpacity={0.6}
          onPress={handleBack}
        >
          <ChevronLeftIcon size={28} color={Colors.primaryAction} />
        </TouchableOpacity>
        <View style={styles.navCenter}>
          <Text style={styles.navTitle}>Wi-Fi</Text>
          <Text style={styles.itemCount}>
            {networks.length} Network{networks.length !== 1 ? 's' : ''}
          </Text>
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
        {/* Network List */}
        <View style={styles.listContainer}>
          {filteredNetworks.map((network, index) => (
            <React.Fragment key={network.id}>
              <TouchableOpacity
                style={styles.listItem}
                activeOpacity={0.6}
                onPress={() => handleNetworkPress(network)}
              >
                <WiFiIcon
                  size={28}
                  color={Colors.primaryAction}
                  strength={network.signalStrength}
                />
                <View style={styles.listItemContent}>
                  <Text style={styles.listItemName}>{network.ssid}</Text>
                  <Text style={styles.listItemSubtitle}>
                    {network.security}
                    {network.isConnected ? ' (Connected)' : ''}
                  </Text>
                </View>
                <ChevronRightIcon size={20} color={Colors.divider} />
              </TouchableOpacity>
              {index < filteredNetworks.length - 1 && (
                <View style={styles.separator} />
              )}
            </React.Fragment>
          ))}
        </View>
      </ScrollView>

      {/* Search Bar */}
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
        </View>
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
    paddingHorizontal: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.divider,
  },
  navButton: {
    paddingHorizontal: 8,
    justifyContent: 'center',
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
  listContainer: {
    backgroundColor: Colors.backgroundPrimary,
    marginTop: 16,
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
    marginLeft: 56,
  },
  bottomBar: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderTopWidth: 0.5,
    borderTopColor: Colors.divider,
    backgroundColor: Colors.backgroundPrimary,
  },
  searchBar: {
    height: 36,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.searchBarBackground,
    borderRadius: 10,
    paddingHorizontal: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 17,
    color: Colors.textPrimary,
    marginLeft: 6,
  },
});
