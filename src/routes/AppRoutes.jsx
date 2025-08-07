import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Home from '../features/calorie/pages/HomePage';
import CalorieCalculator from '../features/calorie/pages/CalorieCalculator';
import DietPlans from '../features/diet/pages/DietPlans';
import ExercisePlans from '../features/exercise/pages/ExercisePlans';
import Blog from '../features/blog/pages/Blog';
import BlogPost from '../features/blog/pages/BlogPost';

const AppRoutes = () => {
  return (
    <Router>
      <div className="min-h-screen bg-white text-black">
        <Header />
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/calculator" element={<CalorieCalculator />} />
            <Route path="/diet-plans" element={<DietPlans />} />
            <Route path="/exercise-plans" element={<ExercisePlans />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default AppRoutes;
