import React, { useState, useEffect } from 'react';
import { bookAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import BookForm from './BookForm';
import BookCard from './BookCard';
import './BookCatalog.css';

const BookCatalog = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const { user, isAdmin } = useAuth();

  // Get unique categories
  const categories = ['All', ...new Set(books.map(book => book.category))];

  // Load books from API
  const loadBooks = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await bookAPI.getAll();
      if (result.success) {
        setBooks(result.data);
        setSuccess('Data buku berhasil dimuat');
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(result.message || 'Gagal memuat data buku');
      }
    } catch (error) {
      console.error('Error loading books:', error);
      setError('Gagal memuat data buku. Pastikan backend berjalan di http://localhost:8000');
    } finally {
      setLoading(false);
    }
  };

  // Load books on component mount
  useEffect(() => {
    loadBooks();
  }, []);

  // Filter books based on search and category
  useEffect(() => {
    let results = books;

    if (searchTerm) {
      results = results.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'All') {
      results = results.filter(book => book.category === selectedCategory);
    }

    setFilteredBooks(results);
  }, [searchTerm, selectedCategory, books]);

  // CRUD Operations
  const addBook = (newBook) => {
    setBooks(prev => [...prev, newBook]);
    setSuccess('Buku berhasil ditambahkan');
    setTimeout(() => setSuccess(''), 3000);
  };

  const updateBook = (updatedBook) => {
    setBooks(prev => prev.map(book =>
      book.id === updatedBook.id ? updatedBook : book
    ));
    setEditingBook(null);
    setSuccess('Buku berhasil diperbarui');
    setTimeout(() => setSuccess(''), 3000);
  };

  const deleteBook = async (bookId) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus buku ini?')) {
      return;
    }

    try {
      const result = await bookAPI.delete(bookId);
      if (result.success) {
        setBooks(prev => prev.filter(book => book.id !== bookId));
        setSuccess('Buku berhasil dihapus');
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(result.message || 'Gagal menghapus buku');
      }
    } catch (error) {
      setError(error.message || 'Gagal menghapus buku');
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">📚</div>
        <p>Memuat koleksi buku...</p>
      </div>
    );
  }

  return (
    <div className="book-catalog">
      <main className="main-content">
        {/* Search Section */}
        <div className="search-section">
          <div className="container">
            <div className="search-controls">
              <div className="search-input-group">
                <input
                  type="text"
                  placeholder="Cari buku berdasarkan judul atau penulis..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <span className="search-icon">🔍</span>
              </div>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="category-select"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              {isAdmin() && (
                <button
                  className="btn-add-book"
                  onClick={() => setShowForm(true)}
                >
                  + Tambah Buku
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Stats & Messages */}
        <div className="info-section">
          <div className="container">
            <div className="books-stats">
              <p>Menampilkan {filteredBooks.length} dari {books.length} buku</p>
            </div>

            {success && (
              <div className="success-message">
                {success}
              </div>
            )}

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            {!isAdmin() && (
              <div className="user-notice">
                <span>👋 Anda login sebagai User. Hanya bisa melihat daftar buku.</span>
              </div>
            )}
          </div>
        </div>

        {/* Books Grid */}
        <div className="books-grid-container">
          <div className="container">
            <div className="books-grid">
              {filteredBooks.length > 0 ? (
                filteredBooks.map(book => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onEdit={isAdmin() ? handleEdit : null}
                    onDelete={isAdmin() ? deleteBook : null}
                    isAdmin={isAdmin()}
                  />
                ))
              ) : (
                <div className="no-books">
                  <div className="no-books-icon">📖</div>
                  <h3>Tidak ada buku yang ditemukan</h3>
                  <p>Coba ubah pencarian atau filter kategori</p>
                  {isAdmin() && (
                    <button
                      className="btn-add-first"
                      onClick={() => setShowForm(true)}
                    >
                      + Tambah Buku Pertama
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Book Form Modal */}
      {isAdmin() && (
        <BookForm
          showForm={showForm}
          onClose={handleCloseForm}
          onAddBook={addBook}
          onUpdateBook={updateBook}
          editingBook={editingBook}
        />
      )}
    </div>
  );
};

export default BookCatalog;
