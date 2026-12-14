import {
  Link,
  Outlet,
  Route,
  Routes,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import { books } from './books.js';
import { BookCard } from './components/BookCard.jsx';

function Welcome() {
  return (
    <section className="panel welcome">
      <h1>Welcome to the Book Library</h1>
      <p>Browse the catalog and check which books are available.</p>
      <Link className="button" to="/books">Browse the catalog</Link>
    </section>
  );
}

function Catalog() {
  const [searchParams] = useSearchParams();
  const genre = searchParams.get('genre');

  return (
    <section aria-labelledby="catalog-heading">
      <h1 id="catalog-heading">Book catalog</h1>
      <nav className="genres" aria-label="Catalog genres">
        <Link to="/books" aria-current={genre === null ? 'page' : undefined}>
          All books
        </Link>
        <Link to="/books?genre=fiction" aria-current={genre === 'fiction' ? 'page' : undefined}>
          Fiction
        </Link>
        <Link to="/books?genre=science" aria-current={genre === 'science' ? 'page' : undefined}>
          Science
        </Link>
      </nav>
      {genre && <p className="selection">Selected genre: {genre}</p>}
      <div className="book-grid">
        {books.map((book) => <BookCard key={book.bookUrl} {...book} />)}
      </div>
    </section>
  );
}

function BookDetails() {
  const { id } = useParams();
  const book = books.find(({ bookUrl }) => bookUrl === `/books/${id}`);

  return (
    <section className="panel details">
      <Link to="/books">← Back to catalog</Link>
      <h1>{book?.title ?? 'Book not found'}</h1>
      <p>Book ID: {id}</p>
      {book && <p className="author">{book.author}</p>}
    </section>
  );
}

export function App() {
  return (
    <>
      <header className="site-header">
        <div className="container header-content">
          <Link className="brand" to="/">Book Library</Link>
          <Link to="/books">Catalog</Link>
        </div>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/books" element={<Outlet />}>
            <Route index element={<Catalog />} />
            <Route path=":id" element={<BookDetails />} />
          </Route>
          <Route path="*" element={
            <section className="panel">
              <h1>Page not found</h1>
              <Link to="/books">Back to catalog</Link>
            </section>
          } />
        </Routes>
      </main>
    </>
  );
}
