import { Link } from 'react-router-dom';

export function BookCard({ title, author, genre, availability, bookUrl }) {
  return (
    <article className="book-card">
      <div className="book-card-heading">
        <p className="genre">{genre}</p>
        <h2>{title}</h2>
        <p className="author">{author}</p>
      </div>
      <div className="book-card-footer">
        <span className="availability" data-on-loan={availability === 'On loan'}>
          {availability}
        </span>
        <Link to={bookUrl} aria-label={`View book: ${title}`}>
          View book <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
