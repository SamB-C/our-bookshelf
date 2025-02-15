'use client';

import Image from "next/image";
import React, { useEffect, useState } from "react";
import styles from "./page.module.css";
import { changeTitle, getBook } from "./test";
import { BookType } from "./types";


type Props = {
    getBook: () => Promise<BookType>,
    changeTitle: (title: string) => Promise<BookType>
}

const TestComponent: React.FC<Props> = ({
    getBook,
    changeTitle
}) => {
    // Set state of input
    const [input, setInput] = useState('');
    // Set state of book
    const [book, setBook] = useState<BookType | null>(null);

    // Get book on mount
    useEffect(() => {
        getBook()
            .then(book => setBook(book))
            .catch(err => console.error(err));
    }, []);

    // Update book title
    const handleSubmit = () => {
        changeTitle(input)
            .then(book => setBook(book))
            .catch(err => console.error(err));
    }

    return (
        <div>
          <ul>
              <li>{book?.title}</li>
              <li>{book?.author}</li>
          </ul>
          <input onChange={e => setInput(e.target.value)} type="text"/>
          <button onClick={handleSubmit}>Change Title</button>
        </div>
    )
}

export default function Page() {
    return (
      <TestComponent getBook={getBook} changeTitle={changeTitle}/>
    )
};

