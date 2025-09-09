import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function WorkoutScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} />
        </TouchableOpacity>
        <Text style={styles.title}>Add Workout</Text>
        <View style={{width:24}} />
      </View>

      <View style={styles.content}>
        <Text style={{fontSize:16, marginBottom:8}}>This screen is scaffolded to match the tutorial UI. Add form fields here (Name, Duration, Calories).</Text>
        <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
          <Text style={{color:'#fff'}}>Save Workout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, backgroundColor:'#fff', padding:16},
  header:{flexDirection:'row', alignItems:'center', justifyContent:'space-between', marginBottom:16},
  title:{fontSize:20, fontWeight:'700'},
  content:{flex:1},
  button:{backgroundColor:'#2e7d32', padding:12, borderRadius:10, alignItems:'center', marginTop:12}
});
