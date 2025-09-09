import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Animated } from 'react-native';
import { Header } from '../components';
import { useThemeContext } from '../context/ThemeContext';

export default function ProfileScreen({ navigation }: any) {
  const { colors } = useThemeContext();
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(()=>{
    Animated.timing(anim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
  },[]);

  const scale = anim.interpolate({inputRange:[0,1], outputRange:[0.9,1]});
  const opacity = anim;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header 
        title="Profile"
        showBackButton={true}
        onBackPress={() => navigation.goBack()}
        showNotifications={true}
        onNotificationPress={() => console.log('Notifications pressed')}
      />

      <Animated.View style={[styles.profile, {transform:[{scale}], opacity}]}>
        <Image source={require('../../assets/avatar.png')} style={styles.avatar} />
        <Text style={styles.name}>Swaroop Prataparao</Text>
        <Text style={styles.bio}>React Native Developer • Fitness enthusiast</Text>
      </Animated.View>

      <View style={{padding:16}}>
        <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('Summary')}>
          <Text>View Summary</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('Settings')}>
          <Text>Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1},
  profile:{alignItems:'center', padding:16},
  avatar:{width:96,height:96,borderRadius:48, marginBottom:12},
  name:{fontSize:20,fontWeight:'700'},
  bio:{color:'#666'}
});
