import React, { useState, useEffect } from 'react';
import { bookAPI } from '../../services/api';

const BookForm = ({
  showForm,
  onClose,
  onAddBook,
  onUpdateBook,
  editingBook
}) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: 'Fiksi',
    year: new Date().getFullYear(),
    pages: 0,
    rating: 0,
    description: '',
    image: 'https://via.placeholder.com/200x300/667eea/FFFFFF?text=Cover+Buku'
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const categories = ['Fiksi', 'Non-Fiksi', 'Sejarah', 'Filsafat', 'Pengembangan Diri', 'Ekonomi', 'Sains', 'Teknologi'];

  // Reset form ketika showForm berubah
  useEffect(() => {
    if (editingBook) {
      setFormData(editingBook);
    } else if (showForm) {
      setFormData({
        title: '',
        author: '',
        category: 'Fiksi',
        year: new Date().getFullYear(),
        pages: 0,
        rating: 0,
        description: '',
        image: 'https://via.placeholder.com/200x300/667eea/FFFFFF?text=Cover+Buku'
      });
    }
    setError('');
  }, [showForm, editingBook]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (editingBook) {
        const result = await bookAPI.update(editingBook.id, formData);
        if (result.success) {
          onUpdateBook(result.data);
        } else {
          setError(result.message || 'Gagal mengupdate buku');
        }
      } else {
        const result = await bookAPI.create(formData);
        if (result.success) {
          onAddBook(result.data);
        } else {
          setError(result.message || 'Gagal menambahkan buku');
        }
      }

      onClose();
    } catch (error) {
      console.error('Error saving book:', error);
      setError(error.message || 'Terjadi kesalahan saat menyimpan data');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'year' || name === 'pages' ?
        parseInt(value) :
        name === 'rating' ? parseFloat(value) : value
    }));
  };

  if (!showForm) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{editingBook ? 'Edit Buku' : 'Tambah Buku Baru'}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="book-form">
          <div className="form-row">
            <div className="form-group">
              <label>Judul Buku *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Masukkan judul buku"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label>Penulis *</label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                required
                placeholder="Masukkan nama penulis"
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Kategori</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                disabled={loading}
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Tahun Terbit</label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                min="1900"
                max={new Date().getFullYear()}
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Jumlah Halaman</label>
              <input
                type="number"
                name="pages"
                value={formData.pages}
                onChange={handleChange}
                min="1"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label>Rating (1-5)</label>
              <input
                type="number"
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                min="0"
                max="5"
                step="0.1"
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-group">
            <label>URL Gambar Cover</label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Masukkan URL gambar cover"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Deskripsi Buku</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Masukkan deskripsi buku"
              disabled={loading}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={onClose}
              disabled={loading}
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn-submit"
              disabled={loading}
            >
              {loading ? 'Menyimpan...' : (editingBook ? 'Update Buku' : 'Tambah Buku')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;
