import { useSelector, useDispatch } from 'react-redux';
import { selectWorkoutPlan, addDailyActivity } from '../exerciseSlice';
import { Dumbbell, Clock, Target, CheckCircle, Plus, Calendar } from 'lucide-react';
import { useState } from 'react';

const ExercisePlans = () => {
  const dispatch = useDispatch();
  const { exercises, workoutPlans, selectedPlan, dailyActivities } = useSelector((state) => state.exercise);
  const [showAddActivity, setShowAddActivity] = useState(false);
  const [newActivity, setNewActivity] = useState({
    exerciseId: '',
    duration: '',
    notes: '',
  });

  const handleSelectPlan = (plan) => {
    dispatch(selectWorkoutPlan(plan));
  };

  const handleAddActivity = () => {
    if (newActivity.exerciseId && newActivity.duration) {
      const exercise = exercises.find(ex => ex.id === parseInt(newActivity.exerciseId));
      const totalCalories = exercise.caloriesPerMinute * parseInt(newActivity.duration);
      
      dispatch(addDailyActivity({
        ...newActivity,
        exerciseId: parseInt(newActivity.exerciseId),
        duration: parseInt(newActivity.duration),
        exerciseName: exercise.name,
        caloriesBurned: totalCalories,
      }));
      
      setNewActivity({ exerciseId: '', duration: '', notes: '' });
      setShowAddActivity(false);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyText = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return 'Dễ';
      case 'medium':
        return 'Trung bình';
      case 'hard':
        return 'Khó';
      default:
        return 'Không xác định';
    }
  };

  const getDayName = (day) => {
    const days = {
      monday: 'Thứ 2',
      tuesday: 'Thứ 3',
      wednesday: 'Thứ 4',
      thursday: 'Thứ 5',
      friday: 'Thứ 6',
      saturday: 'Thứ 7',
      sunday: 'Chủ nhật',
    };
    return days[day] || day;
  };

  const getTodayActivities = () => {
    const today = new Date().toISOString().split('T')[0];
    return dailyActivities.filter(activity => activity.date === today);
  };

  const getTotalCaloriesToday = () => {
    return getTodayActivities().reduce((total, activity) => total + activity.caloriesBurned, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-black text-white p-4 rounded-full">
              <Dumbbell size={32} />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-black mb-4">
            Kế hoạch tập luyện
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Chọn chương trình tập luyện phù hợp và theo dõi hoạt động hàng ngày
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Workout Plans */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-black">Chương trình tập luyện</h2>
            
            {workoutPlans.map((plan) => (
              <div
                key={plan.id}
                className={`bg-white rounded-xl shadow-lg p-6 border-2 transition-all cursor-pointer ${
                  selectedPlan?.id === plan.id
                    ? 'border-black shadow-xl'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => handleSelectPlan(plan)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-black mb-2">{plan.name}</h3>
                    <div className="flex items-center space-x-4 text-gray-600 text-sm">
                      <div className="flex items-center space-x-1">
                        <Clock size={16} />
                        <span>{plan.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Target size={16} />
                        <span>{plan.totalCaloriesPerWeek} calo/tuần</span>
                      </div>
                    </div>
                  </div>
                  {selectedPlan?.id === plan.id && (
                    <div className="bg-black text-white p-2 rounded-full">
                      <CheckCircle size={20} />
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  {plan.exercises.map((planExercise, index) => {
                    const exercise = exercises.find(ex => ex.id === planExercise.exerciseId);
                    return (
                      <div key={index} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="font-semibold text-black">{exercise?.name}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(exercise?.difficulty)}`}>
                            {getDifficultyText(exercise?.difficulty)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{exercise?.description}</p>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">{planExercise.duration} phút</span>
                          <div className="flex space-x-1">
                            {planExercise.days.map((day) => (
                              <span key={day} className="bg-black text-white px-2 py-1 rounded text-xs">
                                {getDayName(day)}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={() => handleSelectPlan(plan)}
                  className={`w-full mt-4 py-3 rounded-lg font-semibold transition-colors ${
                    selectedPlan?.id === plan.id
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-black hover:bg-gray-200'
                  }`}
                >
                  {selectedPlan?.id === plan.id ? 'Đã chọn' : 'Chọn chương trình'}
                </button>
              </div>
            ))}
          </div>

          {/* Daily Activity Tracker */}
          <div className="space-y-6">
            {/* Today's Stats */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-black mb-4 flex items-center">
                <Calendar className="mr-2" size={20} />
                Hôm nay
              </h3>
              
              <div className="bg-black text-white p-4 rounded-lg mb-4">
                <div className="text-sm text-gray-300 mb-1">Tổng calo đã đốt</div>
                <div className="text-3xl font-bold">{getTotalCaloriesToday()}</div>
                <div className="text-sm text-gray-300">calo</div>
              </div>

              <div className="space-y-3">
                {getTodayActivities().map((activity) => (
                  <div key={activity.id} className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium text-black">{activity.exerciseName}</div>
                        <div className="text-sm text-gray-600">{activity.duration} phút</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-black">{activity.caloriesBurned}</div>
                        <div className="text-xs text-gray-600">calo</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowAddActivity(true)}
                className="w-full mt-4 bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2"
              >
                <Plus size={20} />
                <span>Thêm hoạt động</span>
              </button>
            </div>

            {/* Add Activity Modal */}
            {showAddActivity && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
                  <h3 className="text-xl font-bold text-black mb-4">Thêm hoạt động mới</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bài tập
                      </label>
                      <select
                        value={newActivity.exerciseId}
                        onChange={(e) => setNewActivity({...newActivity, exerciseId: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      >
                        <option value="">Chọn bài tập</option>
                        {exercises.map((exercise) => (
                          <option key={exercise.id} value={exercise.id}>
                            {exercise.name} ({exercise.caloriesPerMinute} calo/phút)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Thời gian (phút)
                      </label>
                      <input
                        type="number"
                        value={newActivity.duration}
                        onChange={(e) => setNewActivity({...newActivity, duration: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                        placeholder="Nhập số phút"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ghi chú (tùy chọn)
                      </label>
                      <textarea
                        value={newActivity.notes}
                        onChange={(e) => setNewActivity({...newActivity, notes: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                        rows={3}
                        placeholder="Thêm ghi chú..."
                      />
                    </div>
                  </div>

                  <div className="flex space-x-3 mt-6">
                    <button
                      onClick={() => setShowAddActivity(false)}
                      className="flex-1 bg-gray-100 text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                    >
                      Hủy
                    </button>
                    <button
                      onClick={handleAddActivity}
                      className="flex-1 bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                    >
                      Thêm
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Available Exercises */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-black mb-4">Bài tập có sẵn</h3>
              
              <div className="space-y-3">
                {exercises.map((exercise) => (
                  <div key={exercise.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-black">{exercise.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(exercise.difficulty)}`}>
                        {getDifficultyText(exercise.difficulty)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{exercise.description}</p>
                    <div className="text-sm text-black font-medium">
                      {exercise.caloriesPerMinute} calo/phút
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExercisePlans;
