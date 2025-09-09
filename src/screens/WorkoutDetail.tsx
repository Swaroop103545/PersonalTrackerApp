import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { useAppSelector } from '../app/hooks';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function WorkoutDetail({ route, navigation }: any) {
  const { id } = route.params;
  const workout = useAppSelector(s => s.workouts.list.find(w => w.id === id));
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(()=>{
    Animated.timing(anim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  },[]);

  if (!workout) {
    return (
      <View style={styles.container}>
        <Text>Workout not found</Text>
      </View>
    );
  }

  const translateY = anim.interpolate({inputRange:[0,1], outputRange:[20,0]});
  const opacity = anim;

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{marginBottom:12}}>
        <Icon name="arrow-left" size={22} />
      </TouchableOpacity>
      <Animated.View style={{transform:[{translateY}], opacity}}>
        <Text style={styles.title}>{workout.name}</Text>
        <Text style={styles.meta}>{workout.durationMin} min • {workout.calories} kcal</Text>

        <View style={{marginTop:20}}>
          <Text style={{fontSize:16,fontWeight:'600'}}>Overview</Text>
          <Text style={{marginTop:8,color:'#444'}}>This screen matches the UI layout from the tutorial for workout details — add exercises, timers, and steps here.</Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, padding:16, backgroundColor:'#fff'},
  title:{fontSize:22, fontWeight:'700'},
  meta:{color:'#666', marginTop:6}
});
