import type { Book } from "./App";

interface BookCardProps {
  book: Book;
}

function CardComponent({ book }: BookCardProps) {
  return (
    <>
      <div>
        <h2>{book.title}</h2>
        <p>
          {book.authors.length > 0
            ? book.authors.map((a) => a.name).join(", ")
            : "Unknown author"}
        </p>
      </div>
    </>
  );
}

export default CardComponent;
