import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function WorkoutDetailsScreen({ route }: any) {
  // Grab the workout data passed via navigation
  const { workout } = route.params; 
  
  // State for the Start/Completed button
  const [isCompleted, setIsCompleted] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Workout Details</Text>
      
      <Image source={workout.image} style={styles.detailImage} />
      
      <Text style={styles.title}>{workout.title}</Text>
      <Text style={styles.meta}>Duration: {workout.duration}</Text>
      <Text style={styles.meta}>Calories: {workout.calories}</Text>
      
      <Text style={styles.description}>
        Focus on your breathing and keep a steady pace.
      </Text>

      {/* The State Toggle Button */}
      <TouchableOpacity 
        style={[styles.actionButton, isCompleted && styles.completedButton]} 
        onPress={() => setIsCompleted(!isCompleted)}
      >
        <Text style={styles.buttonText}>
          {isCompleted ? 'Completed' : 'Start Workout'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#fff', 
    alignItems: 'center' 
  },
  headerTitle: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginTop: 20, 
    marginBottom: 20, 
    alignSelf: 'flex-start' 
  },
  detailImage: { 
    width: '100%', 
    height: 250, 
    borderRadius: 16, 
    marginBottom: 20, 
    resizeMode: 'cover' 
  },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  meta: { fontSize: 16, color: '#666', marginBottom: 6 },
  description: { 
    fontSize: 16, 
    marginTop: 20, 
    textAlign: 'center', 
    color: '#444', 
    marginBottom: 40 
  },
  actionButton: {
    backgroundColor: '#de2c47',
    paddingVertical: 16,
    width: '100%',
    borderRadius: 20,
    alignItems: 'center',
  },
  completedButton: {
    backgroundColor: '#4CAF50', // Turns green when completed
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
});