import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

// Mock data untuk testing
const mockUsers = [
  { id: 1, name: 'Administrator', email: 'admin@bookcatalog.com', role: 'admin' },
  { id: 2, name: 'Regular User', email: 'user@bookcatalog.com', role: 'user' }
];

const mockBooks = [
  {
    id: 1,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Fiksi",
    year: 2005,
    pages: 529,
    rating: 4.5,
    description: "Kisah tentang persahabatan sekelompok anak di Belitung yang penuh dengan impian dan semangat belajar.",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1489732961i/1362193.jpg"
  },
  {
    id: 2,
    title: "Bumi Manusia",
    author: "Pramoedya Ananta Toer",
    category: "Sejarah",
    year: 1980,
    pages: 535,
    rating: 4.8,
    description: "Novel sejarah yang mengisahkan perjuangan Minke dalam menghadapi kolonialisme Belanda.",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1565658920i/1398034.jpg"
  },
   {
    id: 3,
    title: "Laut bercerita",
    author: "Andrea Hirata",
    category: "Fiksi",
    year: 2017,
    pages: 394,
    rating: 4.8,
    description: "Laut Bercerita menceritakan terkait perilaku kekejaman dan kebengisan yang dirasakan oleh kelompok aktivis mahasiswa di masa Orde Baru. .",
    image: "https://cdn.gramedia.com/uploads/items/9786024246945_Laut-Bercerita.jpg"
  },
   {
    id: 4,
    title: "Sejarah Nusantara Yang Disembunyikan",
    author: "Fatimah Purwoko",
    category: "Sejarah",
    year: 2005,
    pages: 529,
    rating: 4.5,
    description: "Mengungkap Sejarah Nusantara Yang tersembunyi selama ini",
    image: "https://bukukita.com/babacms/displaybuku/118053_f.jpg"
  },
   {
    id: 5,
    title: "Nusantara",
    author: "Bernard H.M. Vlekke",
    category: "Sejarah",
    year: 1943,
    pages: 557,
    rating: 4.3,
    description: "Buku yang memuat sejarah Nusantara mulai dari era Belanda sampai era Soetomo",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1209963724i/3273735.jpg"
  },
   {
    id: 6,
    title: "Iblis Menggugat Tuhan",
    author: "Syekh Siti Jenar",
    category: "Filsafat",
    year: 2007,
    pages: 340,
    rating: .5,
    description: "Buku ini mengeksplorasi dialog antara Iblis dan Tuhan, di mana Iblis tidak hanya digambarkan sebagai makhluk yang menentang perintah Tuhan, tetapi juga sebagai sosok yang memiliki argumen logis terhadap keputusannya untuk tidak bersujud kepada Adam.",
    image: "https://s3proxy.cdn-zlib.sk/covers300/collections/userbooks/46138073ac3ff572df6400f754ea315044df11d43223f18faa79cd2efa3e627d.png"
  },
   {
    id: 7,
    title: "Pyschology of Money",
    author: "Andrea Hirata",
    category: "Ekonomi",
    year: 2005,
    pages: 529,
    rating: 4.5,
    description: "Kisah tentang persahabatan sekelompok anak di Belitung yang penuh dengan impian dan semangat belajar.",
    image: "https://www.justologist.com/content/images/2023/08/7354b4e11acdc3786190bbc709a54adb.jpg"
  },
   {
    id: 8,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Teknologi",
    year: 2005,
    pages: 529,
    rating: 4.5,
    description: "Kisah tentang persahabatan sekelompok anak di Belitung yang penuh dengan impian dan semangat belajar.",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1489732961i/1362193.jpg"
  },
   {
    id: 9,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Filsafat",
    year: 2005,
    pages: 529,
    rating: 4.5,
    description: "Kisah tentang persahabatan sekelompok anak di Belitung yang penuh dengan impian dan semangat belajar.",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1489732961i/1362193.jpg"
  },
   {
    id: 10,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Non-Fiksi",
    year: 2005,
    pages: 529,
    rating: 4.5,
    description: "Kisah tentang persahabatan sekelompok anak di Belitung yang penuh dengan impian dan semangat belajar.",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1489732961i/1362193.jpg"
  },
   {
    id: 11,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Ekonomi",
    year: 2005,
    pages: 529,
    rating: 4.5,
    description: "Kisah tentang persahabatan sekelompok anak di Belitung yang penuh dengan impian dan semangat belajar.",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1489732961i/1362193.jpg"
  },
   {
    id: 12,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Sejarah",
    year: 2005,
    pages: 529,
    rating: 4.5,
    description: "Kisah tentang persahabatan sekelompok anak di Belitung yang penuh dengan impian dan semangat belajar.",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1489732961i/1362193.jpg"
  },
   {
    id: 13,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Pengembangan Diri",
    year: 2005,
    pages: 529,
    rating: 4.5,
    description: "Kisah tentang persahabatan sekelompok anak di Belitung yang penuh dengan impian dan semangat belajar.",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1489732961i/1362193.jpg"
  },
   {
    id: 14,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Ekonomi",
    year: 2005,
    pages: 529,
    rating: 4.5,
    description: "Kisah tentang persahabatan sekelompok anak di Belitung yang penuh dengan impian dan semangat belajar.",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1489732961i/1362193.jpg"
  },
   {
    id: 15,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Ekonomi",
    year: 2005,
    pages: 529,
    rating: 4.5,
    description: "Kisah tentang persahabatan sekelompok anak di Belitung yang penuh dengan impian dan semangat belajar.",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1489732961i/1362193.jpg"
  },
   {
    id: 16,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Teknologi",
    year: 2005,
    pages: 529,
    rating: 4.5,
    description: "Kisah tentang persahabatan sekelompok anak di Belitung yang penuh dengan impian dan semangat belajar.",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1489732961i/1362193.jpg"
  },
   {
    id: 17,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Fiksi",
    year: 2005,
    pages: 529,
    rating: 4.5,
    description: "Kisah tentang persahabatan sekelompok anak di Belitung yang penuh dengan impian dan semangat belajar.",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1489732961i/1362193.jpg"
  },
   {
    id: 18,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    category: "Fiksi",
    year: 2005,
    pages: 529,
    rating: 4.5,
    description: "Kisah tentang persahabatan sekelompok anak di Belitung yang penuh dengan impian dan semangat belajar.",
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1489732961i/1362193.jpg"
  }
];

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

// Auth API dengan fallback ke mock data
export const authAPI = {
  register: async (userData) => {
    try {
      console.log('📝 Attempting registration to backend...');
      const response = await api.post('/register', userData);
      return response.data;
    } catch (error) {
      console.warn('⚠️ Backend unavailable, using mock registration');
      // Fallback ke mock data
      return new Promise((resolve) => {
        setTimeout(() => {
          const newUser = {
            id: Date.now(),
            name: userData.name,
            email: userData.email,
            role: 'user'
          };
          resolve({
            success: true,
            message: 'Registration successful (mock)',
            data: {
              user: newUser,
              token: 'mock-jwt-token-' + Date.now()
            }
          });
        }, 1000);
      });
    }
  },

  login: async (credentials) => {
    try {
      console.log('🔐 Attempting login to backend...');
      const response = await api.post('/login', credentials);
      return response.data;
    } catch (error) {
      console.warn('⚠️ Backend unavailable, using mock login');
      // Fallback ke mock data
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const user = mockUsers.find(u =>
            u.email === credentials.email &&
            credentials.password === 'password123'
          );

          if (user) {
            resolve({
              success: true,
              message: 'Login successful (mock)',
              data: {
                user: user,
                token: 'mock-jwt-token-' + user.id
              }
            });
          } else {
            reject({
              success: false,
              message: 'Invalid credentials (mock)'
            });
          }
        }, 1000);
      });
    }
  },

  logout: async () => {
    try {
      await api.post('/logout');
    } catch (error) {
      console.warn('⚠️ Backend unavailable, using mock logout');
    }
    return { success: true, message: 'Logout successful' };
  },

  getUser: async () => {
    try {
      const response = await api.get('/user');
      return response.data;
    } catch (error) {
      console.warn('⚠️ Backend unavailable, using mock user');
      const token = localStorage.getItem('token');
      if (token && token.includes('mock')) {
        const userId = parseInt(token.split('-').pop());
        const user = mockUsers.find(u => u.id === userId);
        if (user) {
          return { success: true, data: { user } };
        }
      }
      throw { message: 'Not authenticated' };
    }
  }
};

// Book API dengan fallback
export const bookAPI = {
  getAll: async () => {
    try {
      const response = await api.get('/books');
      return response.data;
    } catch (error) {
      console.warn('⚠️ Backend unavailable, using mock books');
      return { success: true, data: mockBooks };
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/books/${id}`);
      return response.data;
    } catch (error) {
      const book = mockBooks.find(b => b.id === parseInt(id));
      if (book) {
        return { success: true, data: book };
      }
      throw { message: 'Book not found' };
    }
  },

  create: async (bookData) => {
    try {
      const response = await api.post('/books', bookData);
      return response.data;
    } catch (error) {
      const newBook = {
        ...bookData,
        id: Date.now()
      };
      mockBooks.push(newBook);
      return { success: true, data: newBook };
    }
  },

  update: async (id, bookData) => {
    try {
      const response = await api.put(`/books/${id}`, bookData);
      return response.data;
    } catch (error) {
      const index = mockBooks.findIndex(b => b.id === parseInt(id));
      if (index !== -1) {
        mockBooks[index] = { ...mockBooks[index], ...bookData };
        return { success: true, data: mockBooks[index] };
      }
      throw { message: 'Book not found' };
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/books/${id}`);
      return response.data;
    } catch (error) {
      const index = mockBooks.findIndex(b => b.id === parseInt(id));
      if (index !== -1) {
        mockBooks.splice(index, 1);
        return { success: true, message: 'Book deleted' };
      }
      throw { message: 'Book not found' };
    }
  },
};

export default api;
