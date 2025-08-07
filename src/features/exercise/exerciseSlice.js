import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  exercises: [
    {
      id: 1,
      name: 'Chạy bộ',
      category: 'cardio',
      caloriesPerMinute: 10,
      description: 'Chạy bộ với tốc độ trung bình',
      difficulty: 'medium'
    },
    {
      id: 2,
      name: 'Đi bộ',
      category: 'cardio',
      caloriesPerMinute: 4,
      description: 'Đi bộ nhanh',
      difficulty: 'easy'
    },
    {
      id: 3,
      name: 'Tập tạ',
      category: 'strength',
      caloriesPerMinute: 6,
      description: 'Tập tạ toàn thân',
      difficulty: 'hard'
    },
    {
      id: 4,
      name: 'Yoga',
      category: 'flexibility',
      caloriesPerMinute: 3,
      description: 'Yoga cơ bản',
      difficulty: 'easy'
    },
    {
      id: 5,
      name: 'Bơi lội',
      category: 'cardio',
      caloriesPerMinute: 12,
      description: 'Bơi tự do',
      difficulty: 'medium'
    }
  ],
  workoutPlans: [
    {
      id: 1,
      name: 'Kế hoạch giảm cân cơ bản',
      duration: '4 tuần',
      exercises: [
        { exerciseId: 1, duration: 30, days: ['monday', 'wednesday', 'friday'] },
        { exerciseId: 2, duration: 45, days: ['tuesday', 'thursday', 'saturday'] },
        { exerciseId: 4, duration: 20, days: ['sunday'] }
      ],
      totalCaloriesPerWeek: 1500
    },
    {
      id: 2,
      name: 'Kế hoạch tăng cơ',
      duration: '6 tuần',
      exercises: [
        { exerciseId: 3, duration: 45, days: ['monday', 'wednesday', 'friday'] },
        { exerciseId: 1, duration: 20, days: ['tuesday', 'thursday'] },
        { exerciseId: 4, duration: 30, days: ['saturday', 'sunday'] }
      ],
      totalCaloriesPerWeek: 1200
    }
  ],
  selectedPlan: null,
  dailyActivities: [],
  loading: false,
  error: null,
};

const exerciseSlice = createSlice({
  name: 'exercise',
  initialState,
  reducers: {
    selectWorkoutPlan: (state, action) => {
      state.selectedPlan = action.payload;
    },
    addDailyActivity: (state, action) => {
      state.dailyActivities.push({
        id: Date.now(),
        ...action.payload,
        date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
      });
    },
    removeDailyActivity: (state, action) => {
      state.dailyActivities = state.dailyActivities.filter(activity => activity.id !== action.payload);
    },
    updateDailyActivity: (state, action) => {
      const index = state.dailyActivities.findIndex(activity => activity.id === action.payload.id);
      if (index !== -1) {
        state.dailyActivities[index] = { ...state.dailyActivities[index], ...action.payload };
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  selectWorkoutPlan,
  addDailyActivity,
  removeDailyActivity,
  updateDailyActivity,
  setLoading,
  setError,
} = exerciseSlice.actions;

export default exerciseSlice.reducer;
