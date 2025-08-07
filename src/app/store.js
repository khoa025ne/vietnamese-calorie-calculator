import { configureStore } from '@reduxjs/toolkit';
import calorieReducer from '../features/calorie/calorieSlice';
import dietReducer from '../features/diet/dietSlice';
import exerciseReducer from '../features/exercise/exerciseSlice';
import blogReducer from '../features/blog/blogSlice';

export const store = configureStore({
  reducer: {
    calorie: calorieReducer,
    diet: dietReducer,
    exercise: exerciseReducer,
    blog: blogReducer,
  },
});

export default store;
