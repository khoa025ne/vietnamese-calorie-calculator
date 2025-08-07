# CalorieFit - Ứng dụng tính toán calo và hỗ trợ giảm cân

## Mô tả

CalorieFit là một ứng dụng web hiện đại được xây dựng bằng React + Vite + TailwindCSS, hỗ trợ người dùng tính toán lượng calo cần thiết hàng ngày và đưa ra kế hoạch giảm cân, chế độ ăn uống và tập luyện phù hợp.

## Tính năng chính

### 🧮 Tính toán Calo
- Tính BMR (Basal Metabolic Rate) dựa trên công thức Mifflin-St Jeor
- Tính TDEE (Total Daily Energy Expenditure) 
- Đưa ra lượng calo mục tiêu dựa trên mục đích (giảm/tăng/duy trì cân nặng)
- Lưu lịch sử tính toán

### 🍽️ Chế độ ăn uống
- Kế hoạch dinh dưỡng được thiết kế sẵn cho các mục tiêu khác nhau
- Thực đơn chi tiết cho từng bữa ăn (sáng, trưa, tối, phụ)
- Tính toán calo cho từng món ăn
- Gợi ý thực phẩm lành mạnh

### 💪 Kế hoạch tập luyện  
- Các bài tập được phân loại theo độ khó và loại hình
- Chương trình tập luyện có sẵn cho từng mục tiêu
- Theo dõi hoạt động hàng ngày
- Tính toán lượng calo đốt cháy

### 📝 Blog kiến thức
- Bài viết về dinh dưỡng, sức khỏe
- Tips giảm cân hiệu quả
- Hướng dẫn tập luyện
- Chia sẻ kinh nghiệm từ chuyên gia

## Cấu trúc dự án

```
src/
├── app/                    # Redux store và cấu hình toàn cục
│   └── store.js
├── components/             # Component tái sử dụng
│   ├── Header.jsx
│   └── Footer.jsx
├── features/               # Các tính năng chính
│   ├── calorie/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   └── CalorieCalculator.jsx
│   │   └── calorieSlice.js
│   ├── diet/
│   │   ├── components/
│   │   ├── pages/
│   │   │   └── DietPlans.jsx
│   │   └── dietSlice.js
│   ├── exercise/
│   │   ├── components/
│   │   ├── pages/
│   │   │   └── ExercisePlans.jsx
│   │   └── exerciseSlice.js
│   └── blog/
│       ├── components/
│       ├── pages/
│       │   ├── Blog.jsx
│       │   └── BlogPost.jsx
│       └── blogSlice.js
├── routes/                 # Định tuyến
│   └── AppRoutes.jsx
├── utils/                  # Utilities
├── App.jsx
└── main.jsx
```

## Công nghệ sử dụng

- **React 19** - Framework JavaScript
- **Vite** - Build tool nhanh chóng
- **TailwindCSS** - Framework CSS tiện ích
- **Redux Toolkit** - Quản lý state
- **React Router** - Định tuyến
- **Lucide React** - Icons

## Thiết kế

- **Tone màu**: Đen trắng sang trọng, tối giản
- **Typography**: Font system hiện đại
- **Layout**: Responsive, mobile-first
- **UX**: Trải nghiệm người dùng mượt mà, trực quan

## Cách chạy dự án

1. Cài đặt dependencies:
```bash
npm install
```

2. Chạy development server:
```bash
npm run dev
```

3. Mở trình duyệt và truy cập `http://localhost:5173`

## Cách sử dụng

1. **Tính toán calo**: Nhập thông tin cá nhân (tuổi, giới tính, cân nặng, chiều cao, mức độ hoạt động, mục tiêu) để tính toán lượng calo cần thiết.

2. **Chọn chế độ ăn**: Xem và chọn kế hoạch dinh dưỡng phù hợp với mục tiêu của bạn.

3. **Lập kế hoạch tập luyện**: Chọn chương trình tập luyện và theo dõi hoạt động hàng ngày.

4. **Đọc blog**: Tìm hiểu kiến thức về dinh dưỡng và sức khỏe từ các chuyên gia.

## Tính năng nổi bật

- ✅ Giao diện đẹp, hiện đại với tone màu đen trắng sang trọng
- ✅ Responsive hoàn toàn trên mọi thiết bị
- ✅ Tính toán chính xác dựa trên công thức khoa học
- ✅ Kế hoạch cá nhân hóa cho từng người dùng
- ✅ Theo dõi tiến trình và lịch sử
- ✅ Nội dung blog chất lượng từ chuyên gia
- ✅ Performance tối ưu với Vite
- ✅ State management hiệu quả với Redux Toolkit

## Phát triển tiếp theo

- [ ] Thêm chức năng đăng ký/đăng nhập
- [ ] Tích hợp database để lưu trữ dữ liệu người dùng  
- [ ] Thêm biểu đồ theo dõi tiến trình
- [ ] Tích hợp API thực phẩm để tra cứu calo
- [ ] Thêm chức năng nhắc nhở và thông báo
- [ ] Tích hợp thiết bị đeo tay (smartwatch, fitness tracker)

---

Được phát triển với ❤️ bằng React + Vite + TailwindCSS+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
