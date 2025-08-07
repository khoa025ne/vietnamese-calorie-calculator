import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userInfo: {
    age: 0,
    gender: '',
    weight: 0,
    height: 0,
    activityLevel: '',
    goal: '', // lose, maintain, gain
  },
  bmr: 0,
  tdee: 0,
  targetCalories: 0,
  calculationHistory: [],
  loading: false,
  error: null,
};

const calorieSlice = createSlice({
  name: 'calorie',
  initialState,
  reducers: {
    updateUserInfo: (state, action) => {
      state.userInfo = { ...state.userInfo, ...action.payload };
    },
    calculateBMR: (state) => {
      const { age, gender, weight, height } = state.userInfo;
      
      // Mifflin-St Jeor Equation
      if (gender === 'male') {
        state.bmr = 10 * weight + 6.25 * height - 5 * age + 5;
      } else {
        state.bmr = 10 * weight + 6.25 * height - 5 * age - 161;
      }
    },
    calculateTDEE: (state) => {
      const activityMultipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        extra: 1.9,
      };
      
      state.tdee = state.bmr * (activityMultipliers[state.userInfo.activityLevel] || 1.2);
    },
    calculateTargetCalories: (state) => {
      const { goal } = state.userInfo;
      
      switch (goal) {
        case 'lose':
          state.targetCalories = state.tdee - 500; // Giảm 500 calo/ngày để giảm 0.5kg/tuần
          break;
        case 'gain':
          state.targetCalories = state.tdee + 500; // Tăng 500 calo/ngày để tăng 0.5kg/tuần
          break;
        default:
          state.targetCalories = state.tdee; // Duy trì cân nặng
      }
    },
    addCalculationToHistory: (state) => {
      const calculation = {
        id: Date.now(),
        date: new Date().toISOString(),
        userInfo: { ...state.userInfo },
        bmr: state.bmr,
        tdee: state.tdee,
        targetCalories: state.targetCalories,
      };
      
      state.calculationHistory.unshift(calculation);
      
      // Chỉ giữ 10 tính toán gần nhất
      if (state.calculationHistory.length > 10) {
        state.calculationHistory = state.calculationHistory.slice(0, 10);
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
  updateUserInfo,
  calculateBMR,
  calculateTDEE,
  calculateTargetCalories,
  addCalculationToHistory,
  setLoading,
  setError,
} = calorieSlice.actions;

export default calorieSlice.reducer;
