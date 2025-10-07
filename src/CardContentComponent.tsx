import CardComponent from "./CardComponent";
import type { Book } from "./App";

interface BookListProps {
  books: Book[];
  loading: boolean;
}

function CardContentComponent({ books, loading }: BookListProps) {
  if (loading) {
    return <p>Loading books...</p>;
  }

  if (books.length === 0) {
    return <p>No books to display</p>;
  }
  return (
    <>
      <div>
        {books.map((book) => (
          <CardComponent key={book.id} book={book} />
        ))}
      </div>
    </>
  );
}

export default CardContentComponent;
