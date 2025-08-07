import { useSelector, useDispatch } from 'react-redux';
import { selectMealPlan } from '../dietSlice';
import { Utensils, Clock, Target, CheckCircle } from 'lucide-react';

const DietPlans = () => {
  const dispatch = useDispatch();
  const { mealPlans, selectedPlan } = useSelector((state) => state.diet);

  const handleSelectPlan = (plan) => {
    dispatch(selectMealPlan(plan));
  };

  const getMealIcon = (type) => {
    switch (type) {
      case 'breakfast':
        return '🌅';
      case 'lunch':
        return '☀️';
      case 'dinner':
        return '🌙';
      case 'snack':
        return '🍎';
      default:
        return '🍽️';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-green-500 to-emerald-500 text-white p-6 rounded-2xl shadow-2xl">
              <Utensils size={48} />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4" style={{fontFamily: 'Fredoka, cursive'}}>
            🍽️ Chế độ ăn cá nhân hóa
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            ✨ Chọn kế hoạch dinh dưỡng phù hợp với mục tiêu và lối sống của bạn! 🎯
          </p>
        </div>

        {/* Meal Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {mealPlans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-2xl shadow-xl p-8 border-2 transition-all cursor-pointer ${
                selectedPlan?.id === plan.id
                  ? 'border-green-500 shadow-2xl bg-gradient-to-br from-green-50 to-emerald-50'
                  : 'border-green-200 hover:border-green-400 hover:shadow-2xl hover:bg-green-50'
              }`}
              onClick={() => handleSelectPlan(plan)}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2" style={{fontFamily: 'Fredoka, cursive'}}>{plan.name}</h2>
                  <div className="flex items-center space-x-4 text-gray-700">
                    <div className="flex items-center space-x-1">
                      <div className="bg-gradient-to-r from-green-400 to-emerald-400 text-white p-1 rounded">
                        <Target size={16} />
                      </div>
                      <span className="font-semibold">{plan.calories} calo/ngày</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="bg-gradient-to-r from-blue-400 to-cyan-400 text-white p-1 rounded">
                        <Clock size={16} />
                      </div>
                      <span className="font-semibold">4 bữa/ngày</span>
                    </div>
                  </div>
                </div>
                {selectedPlan?.id === plan.id && (
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-3 rounded-full shadow-lg">
                    <CheckCircle size={24} />
                  </div>
                )}
              </div>

              <div className="space-y-4">
                {plan.meals.map((meal, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl">{getMealIcon(meal.type)}</span>
                        <div>
                          <h3 className="font-semibold text-black">{meal.name}</h3>
                          <p className="text-sm text-gray-600">{meal.calories} calo</p>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {meal.foods.map((food, foodIndex) => (
                        <div key={foodIndex} className="text-sm text-gray-700 bg-gray-50 px-3 py-1 rounded">
                          • {food}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleSelectPlan(plan)}
                className={`w-full mt-6 py-3 rounded-lg font-semibold transition-colors ${
                  selectedPlan?.id === plan.id
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-black hover:bg-gray-200'
                }`}
              >
                {selectedPlan?.id === plan.id ? 'Đã chọn' : 'Chọn kế hoạch này'}
              </button>
            </div>
          ))}
        </div>

        {/* Selected Plan Details */}
        {selectedPlan && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-black mb-6">
              Kế hoạch đã chọn: {selectedPlan.name}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {selectedPlan.meals.map((meal, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6">
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2">{getMealIcon(meal.type)}</div>
                    <h3 className="text-lg font-semibold text-black">{meal.name}</h3>
                    <p className="text-sm text-gray-600">{meal.calories} calo</p>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium text-black text-sm">Thực đơn:</h4>
                    {meal.foods.map((food, foodIndex) => (
                      <div key={foodIndex} className="text-sm text-gray-700 bg-white px-3 py-2 rounded">
                        {food}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-black text-white rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Lưu ý quan trọng:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">Thực hiện:</h4>
                  <ul className="space-y-1 text-gray-300">
                    <li>• Ăn đúng giờ, đều đặn mỗi ngày</li>
                    <li>• Uống đủ nước (2-3 lít/ngày)</li>
                    <li>• Chế biến thực phẩm một cách lành mạnh</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Tránh:</h4>
                  <ul className="space-y-1 text-gray-300">
                    <li>• Bỏ bữa hoặc ăn quá nhiều</li>
                    <li>• Thực phẩm chế biến sẵn</li>
                    <li>• Đồ uống có đường, có cồn</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tips Section */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-black mb-6">
            Mẹo thực hiện chế độ ăn hiệu quả
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-black text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock size={24} />
              </div>
              <h3 className="font-semibold text-black mb-2">Ăn đúng giờ</h3>
              <p className="text-gray-600 text-sm">
                Duy trì thời gian ăn cố định để tối ưu hóa quá trình trao đổi chất
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-black text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Target size={24} />
              </div>
              <h3 className="font-semibold text-black mb-2">Kiểm soát khẩu phần</h3>
              <p className="text-gray-600 text-sm">
                Sử dụng đĩa nhỏ và chia khẩu phần hợp lý cho từng bữa ăn
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-black text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Utensils size={24} />
              </div>
              <h3 className="font-semibold text-black mb-2">Đa dạng thực phẩm</h3>
              <p className="text-gray-600 text-sm">
                Luân phiên các loại thực phẩm để đảm bảo đủ chất dinh dưỡng
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DietPlans;
