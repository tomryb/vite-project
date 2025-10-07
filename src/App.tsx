import { useEffect, useState } from "react";
import "./App.css";
import CardContentComponent from "./CardContentComponent";
import AliveCheckButton from "./AliveCheckButton";

interface Author {
  name: string;
  birth_year: number;
  death_year: number;
}

export interface Book {
  id: string;
  title: string;
  authors: Author[];
}

interface GutendexResponse {
  results: Book[];
}

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [aliveCheck, setAliveCheck] = useState<boolean | null>(null);

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      try {
        const response = await fetch("https://gutendex.com/books?topic=programming");
        const data: GutendexResponse = await response.json();
        console.log(data)
        setBooks(data.results);
      } catch (error) {
        console.error("Error during fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  const checkAuthorsAlive = () => {
    const allAlive = books.every((book: Book) => {
      book.authors.every(
        (a) =>
          a.death_year !== null
      );
    });

    setAliveCheck(allAlive);
  };

  return (
    <>
      <div>
        <h1>Programming Books from Gutendex</h1>
        <CardContentComponent books={books} loading={loading} />
        <AliveCheckButton onCheck={checkAuthorsAlive} aliveCheck={aliveCheck} />
      </div>
    </>
  );
}

export default App;
