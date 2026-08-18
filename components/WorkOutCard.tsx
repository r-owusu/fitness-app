import React, {useState} from 'react';
import {View, Text, StyleSheet, ImageSourcePropType, Image, TouchableOpacity} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type WorkOutCardProps = {
  title : String;
  duration: String;
  calories: String;
  image: ImageSourcePropType;
  onPress: () => void;
}
function WorkoutCard ({title,image, duration, calories, onPress}:WorkOutCardProps){
    const [isFavorite, setIsFavorite] = useState(false);
  return (
    
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>

      <TouchableOpacity 
        style={styles.favIconContainer} 
        onPress={(e) => {
          e.stopPropagation();
          setIsFavorite(!isFavorite);
        }}
      >
        <Ionicons 
          name={isFavorite ? 'heart' : 'heart-outline'} 
          size={22} 
          color={isFavorite ? '#FF4D67' : '#D3D3D3'} 
        />
      </TouchableOpacity>
    <View style={styles.card}>
       
      <Image source={image} style={styles.image} />
     <View style={styles.cardText}>
      <Text style={{fontSize:30}}>{title}</Text>
      <Text style={{fontSize: 12}}>Click to start workout!</Text>
    
      </View>
    </View>
    </TouchableOpacity>
    
  )
}
const styles = StyleSheet.create({
  card: {

  alignItems: 'center',
   width: '90%' ,
   backgroundColor: '#FFFFFF' ,
   borderRadius: 12 ,
   margin: 9,
   marginLeft: 15,
   
   overflow: 'hidden' ,
   flexDirection: 'row',
  

  }
  ,
  image: {
    width: 150,
    height: 100,
    resizeMode: 'cover',
    borderRadius: 100,
    padding: 5,
  },
    favIconContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 10,
    padding: 4,
  },
  cardText: {
    padding: 10,
    fontSize: 30
  }
})
 export default WorkoutCard;