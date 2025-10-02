import React from 'react';

const BookCard = ({ book, onEdit, onDelete, isAdmin }) => {
  const getRatingStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;

    return (
      <>
        {'⭐'.repeat(fullStars)}
        {halfStar && '⭐'}
        {'☆'.repeat(5 - fullStars - (halfStar ? 1 : 0))}
      </>
    );
  };

  return (
    <div className="book-card">
      <div className="book-image">
        <img src={book.image} alt={book.title} />
        <div className="book-category">{book.category}</div>
      </div>

      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">oleh {book.author}</p>

        <div className="book-rating">
          {getRatingStars(book.rating)}
          <span className="rating-text">({book.rating}/5)</span>
        </div>

        <p className="book-description">{book.description}</p>

        <div className="book-meta">
          <span className="book-year">📅 {book.year}</span>
          <span className="book-pages">📖 {book.pages} halaman</span>
        </div>

        {isAdmin && (
          <div className="book-actions">
            <button
              className="btn-edit"
              onClick={() => onEdit(book)}
            >
              ✏️ Edit
            </button>
            <button
              className="btn-delete"
              onClick={() => onDelete(book.id)}
            >
              🗑️ Hapus
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookCard;
