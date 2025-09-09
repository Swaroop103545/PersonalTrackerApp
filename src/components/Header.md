# Enhanced Header Component

A comprehensive, reusable header component for the FyxLife fitness app that supports multiple variants and configurations.

## Features

- **Multiple Variants**: Default, Dashboard, and Minimal
- **User Integration**: Shows user info, avatar, and streak
- **Search Functionality**: Built-in search with customizable placeholder
- **Notifications**: Notification bell with badge support
- **Theme Support**: Full dark/light mode integration
- **Custom Components**: Support for custom left/right components
- **Accessibility**: Proper accessibility labels and roles

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | - | Header title text |
| `showBackButton` | `boolean` | `false` | Show back button |
| `onBackPress` | `() => void` | - | Back button press handler |
| `showUserInfo` | `boolean` | `false` | Show user information |
| `showNotifications` | `boolean` | `false` | Show notification bell |
| `showSearch` | `boolean` | `false` | Show search input |
| `searchValue` | `string` | `''` | Search input value |
| `onSearchChange` | `(text: string) => void` | - | Search input change handler |
| `onNotificationPress` | `() => void` | - | Notification press handler |
| `onProfilePress` | `() => void` | - | Profile press handler |
| `rightComponent` | `React.ReactNode` | - | Custom right component |
| `leftComponent` | `React.ReactNode` | - | Custom left component |
| `variant` | `'default' \| 'dashboard' \| 'minimal'` | `'default'` | Header variant |
| `showStreak` | `boolean` | `false` | Show streak counter (dashboard only) |

## Variants

### Default
Standard header with title and optional back button.

```tsx
<Header 
  title="Settings" 
  showBackButton={true}
  onBackPress={() => navigation.goBack()}
/>
```

### Dashboard
Rich header with user info, streak, and notifications.

```tsx
<Header 
  variant="dashboard"
  showUserInfo={true}
  showStreak={true}
  showNotifications={true}
  onProfilePress={() => navigation.navigate('Profile')}
  onNotificationPress={() => console.log('Notifications')}
/>
```

### Minimal
Simple header with just the title.

```tsx
<Header 
  title="Progress"
  variant="minimal"
/>
```

## Usage Examples

### Basic Header with Back Button
```tsx
<Header 
  title="Settings" 
  showBackButton={true}
  onBackPress={() => navigation.goBack()}
/>
```

### Header with Search
```tsx
const [searchValue, setSearchValue] = useState('');

<Header 
  title="Workouts"
  showSearch={true}
  searchValue={searchValue}
  onSearchChange={setSearchValue}
  showNotifications={true}
  onNotificationPress={() => console.log('Notifications')}
/>
```

### Header with User Avatar
```tsx
<Header 
  title="Home"
  showUserInfo={true}
  onProfilePress={() => navigation.navigate('Profile')}
/>
```

### Custom Components
```tsx
<Header 
  title="Custom"
  leftComponent={
    <TouchableOpacity>
      <Text>Menu</Text>
    </TouchableOpacity>
  }
  rightComponent={
    <TouchableOpacity>
      <Text>+</Text>
    </TouchableOpacity>
  }
/>
```

## Integration with Screens

The Header component has been integrated into the following screens:

- **DashboardScreen**: Uses dashboard variant with user info and streak
- **HomeScreen**: Uses default variant with user avatar
- **ProfileScreen**: Uses default variant with back button and notifications
- **WorkoutsScreen**: Uses default variant with search and notifications
- **SettingsScreen**: Uses default variant with back button

## Theme Integration

The Header component automatically adapts to the current theme (light/dark mode) using the `useThemeContext` hook. All colors are dynamically applied based on the theme.

## Accessibility

The component includes proper accessibility features:
- `accessibilityRole="button"` for interactive elements
- `accessibilityLabel` for screen readers
- Proper touch targets (minimum 44x44 points)

## Dependencies

- `react-native-vector-icons/MaterialCommunityIcons`
- `@react-navigation/native` (for navigation)
- `react-redux` (for user state)
- `../context/ThemeContext` (for theming)

## Future Enhancements

- Badge support for notifications
- Animated transitions
- Pull-to-refresh integration
- Customizable search filters
- Breadcrumb navigation
