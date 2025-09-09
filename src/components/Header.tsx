import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput } from 'react-native';
import { useThemeContext } from '../context/ThemeContext';
import { useAppSelector } from '../redux/store/hooks';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

type HeaderProps = {
  title?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  showUserInfo?: boolean;
  showNotifications?: boolean;
  showSearch?: boolean;
  searchValue?: string;
  onSearchChange?: (text: string) => void;
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
  rightComponent?: React.ReactNode;
  leftComponent?: React.ReactNode;
  variant?: 'default' | 'dashboard' | 'minimal';
  showStreak?: boolean;
};

export default function Header({
  title,
  showBackButton = false,
  onBackPress,
  showUserInfo = false,
  showNotifications = false,
  showSearch = false,
  searchValue = '',
  onSearchChange,
  onNotificationPress,
  onProfilePress,
  rightComponent,
  leftComponent,
  variant = 'default',
  showStreak = false,
}: HeaderProps) {
  const { colors } = useThemeContext();
  const user = useAppSelector((state) => state.user);
  const streak = useAppSelector((state) => state.user.streak);

  const renderLeft = () => {
    if (leftComponent) return leftComponent;
    
    if (showBackButton) {
      return (
        <TouchableOpacity 
          onPress={onBackPress} 
          style={styles.backBtn} 
          accessibilityRole="button" 
          accessibilityLabel="Go back"
        >
          <Icon name="arrow-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      );
    }
    
    if (showUserInfo) {
      return (
        <TouchableOpacity 
          onPress={onProfilePress}
          style={styles.userInfo}
          accessibilityRole="button"
          accessibilityLabel="View profile"
        >
          <Image 
            source={{ uri: 'https://i.pravatar.cc/100?img=12' }} 
            style={styles.avatar} 
          />
          <View style={styles.userText}>
            <Text numberOfLines={1} style={[styles.greeting, { color: colors.textSecondary }]}>Welcome back,</Text>
            <Text numberOfLines={1} style={[styles.username, { color: colors.textPrimary }]}>{user.name || 'User'}</Text>
          </View>
        </TouchableOpacity>
      );
    }
    
    return <View style={styles.placeholder} />;
  };

  const renderCenter = () => {
    if (showSearch) {
      return (
        <View style={[styles.searchContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Icon name="magnify" size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.textPrimary }]}
            placeholder="Search..."
            placeholderTextColor={colors.textSecondary}
            value={searchValue}
            onChangeText={onSearchChange}
          />
        </View>
      );
    }
    
    if (title) {
      return (
        <Text numberOfLines={3} style={[styles.title, { color: colors.textPrimary }]}>
          {title}
        </Text>
      );
    }
    
    return null;
  };

  const renderRight = () => {
    if (rightComponent) return rightComponent;
    
    if (variant === 'dashboard') {
      return (
        <View style={styles.dashboardActions}>
          {showStreak && (
            <View style={[styles.streakPill, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Icon name="fire" size={18} color="#FF4500" />
              <Text style={[styles.streakText, { color: colors.textPrimary }]}>
                {streak} day{streak !== 1 ? 's' : ''}
              </Text>
            </View>
          )}
          {showNotifications && (
            <TouchableOpacity 
              onPress={onNotificationPress}
              style={[styles.notificationBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
              accessibilityRole="button"
              accessibilityLabel="View notifications"
            >
              <Icon name="bell-outline" size={18} color={colors.textPrimary} />
            </TouchableOpacity>
          )}
        </View>
      );
    }
    
    if (showUserInfo && variant === 'default') {
      return (
        <TouchableOpacity 
          onPress={onProfilePress}
          accessibilityRole="button"
          accessibilityLabel="View profile"
        >
          <Image 
            source={{ uri: 'https://i.pravatar.cc/100?img=12' }} 
            style={styles.smallAvatar} 
          />
        </TouchableOpacity>
      );
    }
    
    if (showNotifications) {
      return (
        <TouchableOpacity 
          onPress={onNotificationPress}
          style={styles.notificationBtn}
          accessibilityRole="button"
          accessibilityLabel="View notifications"
        >
          <Icon name="bell-outline" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      );
    }
    
    return <View style={styles.placeholder} />;
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.left}>
        {renderLeft()}
      </View>

      <View style={styles.center}>
        {renderCenter()}
      </View>

      <View style={styles.right}>
        {renderRight()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  left: {
    minWidth: 60,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    minWidth: 0,
  },
  right: {
    minWidth: 60,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  backBtn: {
    padding: 8,
    borderRadius: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  placeholder: {
    width: 24,
    height: 24,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: 800,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#333',
  },
  smallAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#333',
  },
  userText: {
    marginLeft: 12,
    flex: 1,
    minWidth: 0,
  },
  greeting: {
    fontSize: 12,
    fontWeight: '500',
  },
  username: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 2,
  },
  // Search Styles
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    flex: 1,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    paddingVertical: 0,
  },
  // Dashboard Actions
  dashboardActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  streakText: {
    marginLeft: 4,
    fontWeight: '700',
    fontSize: 12,
  },
  notificationBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});


