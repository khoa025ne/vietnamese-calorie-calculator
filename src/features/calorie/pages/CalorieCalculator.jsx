import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  updateUserInfo,
  calculateBMR,
  calculateTDEE,
  calculateTargetCalories,
  addCalculationToHistory,
} from '../calorieSlice';
import { Calculator, User, Target, Activity, TrendingUp } from 'lucide-react';

const CalorieCalculator = () => {
  const dispatch = useDispatch();
  const { userInfo, bmr, tdee, targetCalories, calculationHistory } = useSelector(
    (state) => state.calorie
  );

  const [formData, setFormData] = useState({
    age: userInfo.age || '',
    gender: userInfo.gender || '',
    weight: userInfo.weight || '',
    height: userInfo.height || '',
    activityLevel: userInfo.activityLevel || '',
    goal: userInfo.goal || '',
  });

  const [showResults, setShowResults] = useState(false);

  const activityLevels = [
    { value: 'sedentary', label: 'Ít vận động (văn phòng, ít tập luyện)' },
    { value: 'light', label: 'Vận động nhẹ (tập luyện 1-3 ngày/tuần)' },
    { value: 'moderate', label: 'Vận động vừa (tập luyện 3-5 ngày/tuần)' },
    { value: 'active', label: 'Vận động nhiều (tập luyện 6-7 ngày/tuần)' },
    { value: 'extra', label: 'Vận động cực nhiều (2 buổi/ngày)' },
  ];

  const goals = [
    { value: 'lose', label: 'Giảm cân', description: '-500 calo/ngày' },
    { value: 'maintain', label: 'Duy trì cân nặng', description: 'Không thay đổi' },
    { value: 'gain', label: 'Tăng cân', description: '+500 calo/ngày' },
  ];

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleCalculate = () => {
    // Validation
    if (!formData.age || !formData.gender || !formData.weight || !formData.height || !formData.activityLevel || !formData.goal) {
      alert('Vui lòng điền đầy đủ thông tin!');
      return;
    }

    // Update user info in store
    dispatch(updateUserInfo(formData));
    
    // Calculate BMR, TDEE, and target calories
    dispatch(calculateBMR());
    dispatch(calculateTDEE());
    dispatch(calculateTargetCalories());
    
    // Add to history
    dispatch(addCalculationToHistory());
    
    setShowResults(true);
  };

  // Calculate when userInfo changes
  useEffect(() => {
    if (userInfo.age && userInfo.gender && userInfo.weight && userInfo.height) {
      dispatch(calculateBMR());
      dispatch(calculateTDEE());
      dispatch(calculateTargetCalories());
    }
  }, [userInfo, dispatch]);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-black text-white p-6 rounded-2xl shadow-2xl">
              <Calculator size={48} />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4" style={{fontFamily: 'Fredoka, cursive'}}>
            🧮 Tính toán Calo cá nhân
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            ✨ Nhập thông tin của bạn để tính toán lượng calo cần thiết hàng ngày một cách chính xác! 🎯
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-gray-200">
            <h2 className="text-2xl font-bold text-black mb-6 flex items-center" style={{fontFamily: 'Fredoka, cursive'}}>
              <div className="bg-black text-white p-2 rounded-lg mr-3">
                <User size={24} />
              </div>
              👤 Thông tin cá nhân
            </h2>

            <div className="space-y-6">
              {/* Age */}
              <div>
                <label className="block text-sm font-bold text-black mb-2">
                  📅 Tuổi
                </label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleInputChange('age', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-black transition-all duration-300"
                  placeholder="Nhập tuổi của bạn"
                />
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-bold text-black mb-2">
                  👤 Giới tính
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {['male', 'female'].map((gender) => (
                    <button
                      key={gender}
                      onClick={() => handleInputChange('gender', gender)}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 font-semibold ${
                        formData.gender === gender
                          ? 'border-black bg-black text-white shadow-lg transform scale-105'
                          : 'border-gray-300 hover:border-black hover:bg-gray-50 text-black'
                      }`}
                    >
                      {gender === 'male' ? '👨 Nam' : '👩 Nữ'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Weight */}
              <div>
                <label className="block text-sm font-bold text-black mb-2">
                  ⚖️ Cân nặng (kg)
                </label>
                <input
                  type="number"
                  value={formData.weight}
                  onChange={(e) => handleInputChange('weight', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-black transition-all duration-300"
                  placeholder="Nhập cân nặng"
                />
              </div>

              {/* Height */}
              <div>
                <label className="block text-sm font-bold text-black mb-2">
                  📏 Chiều cao (cm)
                </label>
                <input
                  type="number"
                  value={formData.height}
                  onChange={(e) => handleInputChange('height', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-black transition-all duration-300"
                  placeholder="Nhập chiều cao"
                />
              </div>

              {/* Activity Level */}
              <div>
                <label className="block text-sm font-bold text-black mb-2">
                  🏃‍♀️ Mức độ hoạt động
                </label>
                <select
                  value={formData.activityLevel}
                  onChange={(e) => handleInputChange('activityLevel', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-black focus:border-black transition-all duration-300"
                >
                  <option value="">Chọn mức độ hoạt động</option>
                  {activityLevels.map((level) => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Goal */}
              <div>
                <label className="block text-sm font-bold text-black mb-2">
                  🎯 Mục tiêu
                </label>
                <div className="space-y-3">
                  {goals.map((goal, index) => {
                    const emojis = ['📉', '⚖️', '📈'];
                    return (
                      <button
                        key={goal.value}
                        onClick={() => handleInputChange('goal', goal.value)}
                        className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-300 ${
                          formData.goal === goal.value
                            ? 'border-black bg-black text-white shadow-lg transform scale-105'
                            : 'border-gray-300 hover:border-black hover:bg-gray-50 text-black'
                        }`}
                      >
                        <div className="font-bold flex items-center">
                          <span className="mr-2 text-lg">{emojis[index]}</span>
                          {goal.label}
                        </div>
                        <div className={`text-sm mt-1 ${formData.goal === goal.value ? 'text-gray-300' : 'text-gray-600'}`}>
                          {goal.description}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Calculate Button */}
              <button
                onClick={handleCalculate}
                className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg transform hover:scale-105"
                style={{fontFamily: 'Fredoka, cursive'}}
              >
                <Calculator size={24} />
                <span>🚀 Tính toán ngay</span>
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-6">
            {showResults && bmr && tdee && targetCalories && (
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-gray-200">
                <h2 className="text-2xl font-bold text-black mb-6 flex items-center" style={{fontFamily: 'Fredoka, cursive'}}>
                  <div className="bg-black text-white p-2 rounded-lg mr-3">
                    <Target size={24} />
                  </div>
                  🎯 Kết quả tính toán
                </h2>

                <div className="space-y-4">
                  <div className="bg-gray-100 border-2 border-gray-300 p-6 rounded-xl shadow-lg">
                    <div className="text-gray-700 mb-2 font-semibold">BMR (Tỷ lệ trao đổi chất cơ bản)</div>
                    <div className="text-3xl font-bold text-black" style={{fontFamily: 'Fredoka, cursive'}}>{Math.round(bmr)} calo/ngày</div>
                    <div className="text-gray-600 mt-2 text-sm">
                      Lượng calo cơ thể cần để duy trì các chức năng cơ bản 🔥
                    </div>
                  </div>

                  <div className="bg-gray-100 border-2 border-gray-300 p-6 rounded-xl shadow-lg">
                    <div className="text-gray-700 mb-2 font-semibold">TDEE (Tổng năng lượng tiêu hao)</div>
                    <div className="text-3xl font-bold text-black" style={{fontFamily: 'Fredoka, cursive'}}>{Math.round(tdee)} calo/ngày</div>
                    <div className="text-gray-600 mt-2 text-sm">
                      Tổng lượng calo cần thiết bao gồm hoạt động thể chất 💪
                    </div>
                  </div>

                  <div className="bg-black text-white p-6 rounded-xl shadow-lg">
                    <div className="text-gray-300 mb-2 font-semibold">🎯 Calo mục tiêu</div>
                    <div className="text-4xl font-bold" style={{fontFamily: 'Fredoka, cursive'}}>{Math.round(targetCalories)} calo/ngày</div>
                    <div className="text-gray-300 mt-2 text-sm">
                      Lượng calo nên tiêu thụ để đạt mục tiêu của bạn ✨
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-6 bg-gray-50 rounded-xl border-2 border-gray-200">
                  <h3 className="font-bold text-black mb-3 text-lg" style={{fontFamily: 'Fredoka, cursive'}}>💡 Gợi ý hữu ích:</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li className="flex items-center">
                      <span className="text-black mr-2">🍽️</span>
                      Chia nhỏ lượng calo thành 3-4 bữa ăn trong ngày
                    </li>
                    <li className="flex items-center">
                      <span className="text-black mr-2">💧</span>
                      Uống đủ nước (2-3 lít/ngày)
                    </li>
                    <li className="flex items-center">
                      <span className="text-black mr-2">🏃‍♀️</span>
                      Kết hợp với tập luyện đều đặn
                    </li>
                    <li className="flex items-center">
                      <span className="text-black mr-2">📊</span>
                      Theo dõi tiến trình hàng tuần
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {/* History */}
            {calculationHistory.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-black mb-6 flex items-center">
                  <TrendingUp className="mr-2" size={24} />
                  Lịch sử tính toán
                </h2>

                <div className="space-y-3">
                  {calculationHistory.slice(0, 3).map((calculation) => (
                    <div key={calculation.id} className="border border-gray-200 p-4 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium text-black">
                            {Math.round(calculation.targetCalories)} calo/ngày
                          </div>
                          <div className="text-sm text-gray-600">
                            {calculation.userInfo.weight}kg • {calculation.userInfo.height}cm • {' '}
                            {calculation.userInfo.goal === 'lose' ? 'Giảm cân' : 
                             calculation.userInfo.goal === 'gain' ? 'Tăng cân' : 'Duy trì'}
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">
                          {new Date(calculation.date).toLocaleDateString('vi-VN')}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalorieCalculator;
