import { useState } from 'react';
import type { ProfileBook } from '@/data/profile';

export function Book3D({ book }: { book: ProfileBook }) {
  const [flipped, setFlipped] = useState(false);
  const canFlip = Boolean(book.backImage);

  const bookBody = (
    <div className="book-3d-stage">
      <div className={`book-3d ${flipped ? 'is-flipped' : ''}`}>
        <div className="book-face book-front">
          {book.coverImage && (
            <img
              src={book.coverImage}
              alt={book.coverAlt ?? book.title}
              loading="lazy"
              width={book.coverWidth}
              height={book.coverHeight}
            />
          )}
          <span className="book-sheen" aria-hidden="true" />
        </div>
        <div className="book-face book-back">
          {book.backImage ? (
            <img
              src={book.backImage}
              alt={`Back cover of ${book.title}`}
              loading="lazy"
            />
          ) : (
            <div className="book-back-solid" aria-hidden="true" />
          )}
        </div>
        <div className="book-face book-spine" aria-hidden="true">
          {book.spineImage ? (
            <img src={book.spineImage} alt="" loading="lazy" />
          ) : (
            <div className="book-spine-solid" />
          )}
        </div>
        <div className="book-face book-pages-right" aria-hidden="true" />
        <div className="book-face book-pages-top" aria-hidden="true" />
        <div className="book-face book-pages-bottom" aria-hidden="true" />
      </div>
      <div className="book-shadow" aria-hidden="true" />
    </div>
  );

  if (!canFlip) {
    return <div className="book-3d-wrapper">{bookBody}</div>;
  }

  return (
    <div className="book-3d-wrapper">
      <button
        type="button"
        className="book-3d-button"
        onClick={() => setFlipped((prev) => !prev)}
        aria-pressed={flipped}
        aria-label={flipped ? `Show front cover of ${book.title}` : `Show back cover of ${book.title}`}
      >
        {bookBody}
      </button>
    </div>
  );
}
