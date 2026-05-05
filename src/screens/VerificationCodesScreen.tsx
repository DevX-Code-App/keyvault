import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { lightImpact } from '../utils/haptics';
import * as Clipboard from 'expo-clipboard';
import { Colors, Typography } from '../constants/colors';
import { VerificationCode } from '../types';
import { AppIcon } from '../components/AppIcon';
import {
  ChevronLeftIcon,
  SearchIcon,
  ScanIcon,
  PlusIcon,
} from '../components/Icons';
import { getAllVerificationCodes } from '../services/database.service';
import {
  generateTOTP,
  formatTOTPCode,
  getTimeUntilNextCode,
} from '../utils/passwordGenerator';

export const VerificationCodesScreen: React.FC = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [codes, setCodes] = useState<VerificationCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(30);

  const loadCodes = async () => {
    try {
      setLoading(true);
      const data = await getAllVerificationCodes();
      setCodes(data);
    } catch (error) {
      console.error('Error loading verification codes:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      loadCodes();
    }, [])
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeUntilNextCode());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const filteredCodes = codes.filter(
    (code) =>
      code.appName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      code.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBack = () => {
    lightImpact();
    navigation.goBack();
  };

  const handleScan = () => {
    lightImpact();
    Alert.alert('Scan QR Code', 'Open camera to scan QR code');
  };

  const handleAddCode = () => {
    lightImpact();
    Alert.alert('Add Code', 'Add verification code manually');
  };

  const handleCodePress = async (code: VerificationCode) => {
    lightImpact();
    const totpCode = generateTOTP(code.secret);
    await Clipboard.setStringAsync(totpCode);
    Alert.alert('Code Copied', `${formatTOTPCode(totpCode)} copied to clipboard`);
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
          <Text style={styles.navTitle}>Codes</Text>
          <Text style={styles.itemCount}>
            {codes.length} Verification Code{codes.length !== 1 ? 's' : ''}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.navButton}
          activeOpacity={0.6}
          onPress={handleScan}
        >
          <ScanIcon size={24} color={Colors.primaryAction} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Code List */}
        <View style={styles.listContainer}>
          {filteredCodes.map((code, index) => {
            const totpCode = generateTOTP(code.secret);
            return (
              <React.Fragment key={code.id}>
                <TouchableOpacity
                  style={styles.listItem}
                  activeOpacity={0.6}
                  onPress={() => handleCodePress(code)}
                >
                  <AppIcon appName={code.appName} size={36} />
                  <View style={styles.listItemContent}>
                    <Text style={styles.listItemName}>{code.appName}</Text>
                    <Text style={styles.listItemSubtitle}>{code.username}</Text>
                  </View>
                  <Text style={styles.codeText}>{formatTOTPCode(totpCode)}</Text>
                </TouchableOpacity>
                {index < filteredCodes.length - 1 && (
                  <View style={styles.separator} />
                )}
              </React.Fragment>
            );
          })}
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
        </View>
        <TouchableOpacity
          style={styles.addButton}
          activeOpacity={0.6}
          onPress={handleAddCode}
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
    paddingHorizontal: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.divider,
  },
  navButton: {
    paddingHorizontal: 8,
    justifyContent: 'center',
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
  codeText: {
    ...Typography.verificationCode,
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
