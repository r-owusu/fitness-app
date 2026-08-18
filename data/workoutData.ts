export type WorkoutType = {
  id: string;
  title: string;
  duration: string;
  calories: string;
  image: any;
};

export const workoutData: WorkoutType[] = [
  {
    id: '1',
    title: 'Full-Body ',
    duration: '20 min',
    calories: '150 Kcal',
    image: require('../assets/pushUps.jpeg'),
  },

 
  {
    id: '3',
    title: 'Biceps ',
    duration: '10 min',
    calories: '250 Kcal',
    image: require('../assets/biceps.jpg'), 
},
{
    id: '4',
    title: 'Shoulders ',
    duration: '10 min',
    calories: '250 Kcal',
    image: require('../assets/shoulders.jpeg'), 
},
  {
    id: '5',
    title: 'Back ',
    duration: '15 min',
    calories: '250 Kcal',
    image: require('../assets/back.jpeg'), 
  },
  {
    id: '6',
    title: 'Abs ',
    duration: '20 min',
    calories: '250 Kcal',
    image: require('../assets/abs.jpeg'), 
  },
   {
    id: '2',
    title: 'Cardio ',
    duration: '20 min',
    calories: '250 Kcal',
    image: require('../assets/squats.jpeg'),
  },
];