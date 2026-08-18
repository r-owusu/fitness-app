import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { workoutData } from '../data/workoutData';
import WorkoutCard from '../components/WorkOutCard';

// We type 'navigation' and 'item' as 'any' to eliminate the errors quickly
export default function WorkoutListScreen({ navigation }: any) {
  const handleCardPress = (item: any) => {
    navigation.navigate('WorkoutDetails', { workout: item });
  };

  return (
    <View style={styles.container}>
        <View style={styles.head}>
           <Text style={styles.header}>Workout List</Text>
           <Text style={styles.headtext} >You're on a 2-day streak</Text>
           <Text style={styles.headtext}>Keep crushing it</Text>
        </View>

      <FlatList
        data={workoutData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <WorkoutCard
            title={item.title}
            duration={item.duration}
            calories={item.calories}
            image={item.image}
            onPress={() => handleCardPress(item)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e8a9a9' },
  header: { 
    fontSize: 40, 
    fontWeight: 'bold',
     margin: 16, 
     marginTop: 30 ,
      color: '#66abe3'
     
  },
  head: {
         marginTop: 60 ,
         marginRight: 20,
         marginLeft: 15,
        
         borderRadius: 15,
         alignItems: 'center',
         justifyContent: 'center',
         backgroundColor: '#e93c3c',
        
  },
  headtext: {
    paddingLeft: 10,
    fontWeight: 'bold'
  }
});