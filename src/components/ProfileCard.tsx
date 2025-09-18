import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import colors from '../theme/colors';

interface ProfileCardProps {
  title: string;
  subtitle?: string;
  icon: string;
  isSwitch?: boolean;
  value?: boolean;
  onToggle?: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({
  title,
  subtitle,
  icon,
  isSwitch,
  value,
  onToggle,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={isSwitch ? 1 : 0.7}
      style={styles.card}
    >
      {/* Left Icon + Text */}
      <View style={styles.row}>
        <View style={styles.iconWrapper}>
          <Icon name={icon} size={22} color={colors.seaGreen} />
        </View>
        <View>
          <Text style={styles.title}>{title}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      </View>

      {/* Right Action */}
      {isSwitch ? (
        <Switch
          value={value}
          onValueChange={onToggle}
          thumbColor="#fff"
          trackColor={{ false: '#374151', true: colors.seaGreen }}
        />
      ) : (
        <Icon name="chevron-forward" size={20} color="#9CA3AF" />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111827',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 12,
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#1F2937',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: { color: '#fff', fontSize: 16, fontWeight: '600' },
  subtitle: { color: '#9CA3AF', fontSize: 12, marginTop: 2 },
});

export default ProfileCard;
