import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, Animated } from 'react-native';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { toggleComplete } from '../features/workouts/workoutsSlice';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { LineGraph } from '../components/Graphs';
import { Header } from '../components';
import { useThemeContext } from '../context/ThemeContext';

export default function HomeScreen({ navigation }: any) {
  const { colors } = useThemeContext();
  const workouts = useAppSelector(s => s.workouts.list);
  const dispatch = useAppDispatch();

  const sparkData = { labels: ['M','T','W','T','F','S','S'], values: [20,30,15,40,60,25,35] };
  const listAnim = useRef(new Animated.Value(0)).current;

  useEffect(()=>{
    Animated.timing(listAnim, { toValue: 1, duration: 600, delay: 200, useNativeDriver: true }).start();
  },[]);

  const renderItem = ({item, index}: any) => {
    const translateY = listAnim.interpolate({ inputRange:[0,1], outputRange:[20,0] });
    const opacity = listAnim;
    return (
      <Animated.View style={{transform:[{translateY}], opacity}}>
        <TouchableOpacity style={styles.workoutRow} onPress={() => navigation.navigate('WorkoutDetail', {id: item.id})}>
          <View style={{flex:1}}>
            <Text style={styles.workoutName}>{item.name}</Text>
            <Text style={styles.workoutMeta}>{item.durationMin} min • {item.calories} kcal</Text>
          </View>
          <TouchableOpacity onPress={() => dispatch(toggleComplete({id: item.id}))}>
            <Icon name={item.completed ? 'check-circle' : 'checkbox-blank-circle-outline'} size={26} />
          </TouchableOpacity>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header 
        title="FitApp"
        showUserInfo={true}
        onProfilePress={() => navigation.navigate('Profile')}
        showNotifications={true}
        onNotificationPress={() => console.log('Notifications pressed')}
      />

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today's summary</Text>
        <View style={styles.row}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>2</Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>500</Text>
            <Text style={styles.statLabel}>Calories</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>35</Text>
            <Text style={styles.statLabel}>Minutes</Text>
          </View>
        </View>
        <View style={{marginTop:12}}>
          <LineGraph data={sparkData} delay={120} />
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Workouts</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Workout')}>
          <Icon name="plus-circle" size={28} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={workouts}
        keyExtractor={item => item.id}
        contentContainerStyle={{paddingBottom:40}}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, padding:16},
  card:{backgroundColor:'#f6f7fb', padding:16, borderRadius:12, marginBottom:12, marginTop: 16},
  cardTitle:{fontSize:16, fontWeight:'600', marginBottom:8},
  row:{flexDirection:'row', justifyContent:'space-between'},
  stat:{alignItems:'center', flex:1},
  statValue:{fontSize:20, fontWeight:'700'},
  statLabel:{fontSize:12, color:'#666'},
  sectionHeader:{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:8, marginBottom:8},
  sectionTitle:{fontSize:18, fontWeight:'600'},
  workoutRow:{flexDirection:'row', alignItems:'center', padding:12, borderRadius:10, backgroundColor:'#fff', elevation:1, marginBottom:8, borderWidth:1, borderColor:'#eee'},
  workoutName:{fontSize:16, fontWeight:'600'},
  workoutMeta:{fontSize:12, color:'#888'}
});
