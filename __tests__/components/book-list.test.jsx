/**
 * @jest-environment jsdom
 */

// Import component
import { BookList } from "@/app/shared_components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Define test data
const NO_BOOKS = [];
const ONE_BOOK = [
    {
        bookId: 1,
        title: 'Title1',
        author: 'Author1',
        tags: ['Tag1'],
        location: 'Location1'
    }
];
const THREE_BOOKS = [
    ONE_BOOK[0],
    {
        bookId: 2,
        title: 'Title2',
        author: 'Author2',
        tags: ['Tag2'],
        location: 'Location2'
    },
    {
        bookId: 3,
        title: 'Title3',
        author: 'Author3',
        tags: ['Tag3'],
        location: 'Location3'
    }
];

// Test the BookList component
describe("BookList Component Tests", () => {
    // No books
    it("Renders correctly with no books", () => {
        // Render component
        render(<BookList books={NO_BOOKS} />);
        // Check for presence of no books message
        const noBooks = screen.getByText("No books to display");
        expect(noBooks).toBeInTheDocument();
    }),

    // One book
    it("Renders correctly with one book", () => {
        // Render component
        render(<BookList books={ONE_BOOK} />);
        // Check for presence of book component
        const book = screen.getByTestId("book");
        expect(book).toBeInTheDocument();
    }),

    // Three books
    it("Renders correctly with three books", () => {
        // Render component
        render(<BookList books={THREE_BOOKS} />);
        // Check for presence of three book components
        const books = screen.getAllByTestId("book");
        expect(books.length).toBe(3);
    })
})