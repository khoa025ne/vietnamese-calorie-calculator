import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  posts: [
    {
      id: 1,
      title: '10 Mẹo Giảm Cân Hiệu Quả Mà Bạn Nên Biết',
      excerpt: 'Khám phá những phương pháp giảm cân khoa học và bền vững không cần ăn kiêng khắc nghiệt.',
      content: `
        ## 1. Uống đủ nước
        Việc uống đủ nước không chỉ giúp cơ thể hoạt động tốt mà còn hỗ trợ quá trình đốt cháy calo.
        
        ## 2. Ăn chậm và chú ý
        Ăn chậm giúp não nhận biết cảm giác no, từ đó giảm lượng thức ăn tiêu thụ.
        
        ## 3. Tăng cường protein
        Protein giúp cảm giác no lâu hơn và tiêu tốn nhiều năng lượng để tiêu hóa.
      `,
      author: 'Chuyên gia dinh dưỡng',
      publishedAt: '2024-01-15',
      tags: ['giảm cân', 'dinh dưỡng', 'sức khỏe'],
      readTime: 5,
      imageUrl: '/api/placeholder/600/300'
    },
    {
      id: 2,
      title: 'Tập Luyện Tại Nhà: 15 Phút Mỗi Ngày',
      excerpt: 'Bộ bài tập đơn giản có thể thực hiện tại nhà mà không cần thiết bị.',
      content: `
        ## Khởi động (3 phút)
        - Xoay cổ, vai
        - Duỗi chân, tay
        - Đi bộ tại chỗ
        
        ## Bài tập chính (10 phút)
        - Squat: 3 hiệp x 15 lần
        - Push-up: 3 hiệp x 10 lần
        - Plank: 3 hiệp x 30 giây
        
        ## Thư giãn (2 phút)
        - Duỗi cơ
        - Thở sâu
      `,
      author: 'Huấn luyện viên fitness',
      publishedAt: '2024-01-10',
      tags: ['tập luyện', 'fitness', 'tại nhà'],
      readTime: 7,
      imageUrl: '/api/placeholder/600/300'
    },
    {
      id: 3,
      title: 'Thực Đơn Eat Clean Cho Người Bận Rộn',
      excerpt: 'Gợi ý thực đơn healthy dễ thực hiện cho những người có lịch trình bận rộn.',
      content: `
        ## Nguyên tắc Eat Clean
        - Ăn thực phẩm tự nhiên
        - Hạn chế thực phẩm chế biến sẵn
        - Uống nhiều nước
        
        ## Thực đơn 1 tuần
        ### Thứ 2
        - Sáng: Yến mạch + trái cây
        - Trưa: Salad gà nướng
        - Tối: Cá hồi + rau củ
        
        ### Thứ 3
        - Sáng: Smoothie xanh
        - Trưa: Cơm gạo lứt + thịt bò
        - Tối: Canh rau + đậu phụ
      `,
      author: 'Chuyên gia dinh dưỡng',
      publishedAt: '2024-01-05',
      tags: ['eat clean', 'thực đơn', 'healthy'],
      readTime: 10,
      imageUrl: '/api/placeholder/600/300'
    }
  ],
  selectedPost: null,
  categories: ['giảm cân', 'dinh dưỡng', 'tập luyện', 'eat clean', 'healthy'],
  selectedCategory: null,
  loading: false,
  error: null,
};

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    selectPost: (state, action) => {
      state.selectedPost = state.posts.find(post => post.id === action.payload);
    },
    selectCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    addPost: (state, action) => {
      state.posts.unshift({
        id: Date.now(),
        ...action.payload,
        publishedAt: new Date().toISOString().split('T')[0],
      });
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
  selectPost,
  selectCategory,
  addPost,
  setLoading,
  setError,
} = blogSlice.actions;

export default blogSlice.reducer;
