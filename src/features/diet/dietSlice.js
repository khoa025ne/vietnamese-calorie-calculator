import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  mealPlans: [
    {
      id: 1,
      name: 'Kế hoạch giảm cân',
      calories: 1200,
      meals: [
        {
          type: 'breakfast',
          name: 'Bữa sáng',
          calories: 300,
          foods: ['Yến mạch với trái cây', 'Sữa chua không đường', 'Cà phê đen']
        },
        {
          type: 'lunch',
          name: 'Bữa trưa',
          calories: 400,
          foods: ['Salad gà nướng', 'Cơm gạo lứt', 'Nước lọc']
        },
        {
          type: 'dinner',
          name: 'Bữa tối',
          calories: 350,
          foods: ['Cá hồi nướng', 'Rau củ luộc', 'Trái cây']
        },
        {
          type: 'snack',
          name: 'Bữa phụ',
          calories: 150,
          foods: ['Hạt hạnh nhân', 'Táo']
        }
      ]
    },
    {
      id: 2,
      name: 'Kế hoạch duy trì',
      calories: 1800,
      meals: [
        {
          type: 'breakfast',
          name: 'Bữa sáng',
          calories: 450,
          foods: ['Bánh mì nguyên cám', 'Trứng chiên', 'Cà phê sữa']
        },
        {
          type: 'lunch',
          name: 'Bữa trưa',
          calories: 600,
          foods: ['Cơm gà', 'Canh rau', 'Trái cây']
        },
        {
          type: 'dinner',
          name: 'Bữa tối',
          calories: 550,
          foods: ['Thịt bò nướng', 'Cơm', 'Rau xào']
        },
        {
          type: 'snack',
          name: 'Bữa phụ',
          calories: 200,
          foods: ['Bánh quy', 'Sữa']
        }
      ]
    }
  ],
  selectedPlan: null,
  customMeals: [],
  loading: false,
  error: null,
};

const dietSlice = createSlice({
  name: 'diet',
  initialState,
  reducers: {
    selectMealPlan: (state, action) => {
      state.selectedPlan = action.payload;
    },
    addCustomMeal: (state, action) => {
      state.customMeals.push({
        id: Date.now(),
        ...action.payload,
        createdAt: new Date().toISOString(),
      });
    },
    removeCustomMeal: (state, action) => {
      state.customMeals = state.customMeals.filter(meal => meal.id !== action.payload);
    },
    updateCustomMeal: (state, action) => {
      const index = state.customMeals.findIndex(meal => meal.id === action.payload.id);
      if (index !== -1) {
        state.customMeals[index] = { ...state.customMeals[index], ...action.payload };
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
  selectMealPlan,
  addCustomMeal,
  removeCustomMeal,
  updateCustomMeal,
  setLoading,
  setError,
} = dietSlice.actions;

export default dietSlice.reducer;
