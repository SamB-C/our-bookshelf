/**
 * @jest-environment jsdom
 */

// Import component
import { AccountPageBooksDisplay } from '@/app/(accounts)/account-page/components';

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Define test data
const LOGGED_IN_USER = 'User1';
const PASSED_IN_USER = 'User2';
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

// Mock request functions
const returnNoBooks = (otherUser) => NO_BOOKS;
const returnOneBook = (otherUser) => ONE_BOOK;
const returnThreeBooks = (otherUser) => THREE_BOOKS;


// Test the AccountPageBooksDisplay component
describe("AccountPageBooksDisplay Component Tests", () => {
    // No Books
    it("Renders error message when there are no books to display", () => {
        // Render component
        render(<AccountPageBooksDisplay user={LOGGED_IN_USER} otherUser={PASSED_IN_USER} getBooks={returnNoBooks}/>);
        // Check if correct error text rendered
        const noBooksText = screen.getByText('No books to display');
        expect(noBooksText).toBeInTheDocument();
    }),

    // One Book
    it("Renders one book correctly", () => {
        // Render component
        render(<AccountPageBooksDisplay user={LOGGED_IN_USER} otherUser={PASSED_IN_USER} getBooks={returnOneBook}/>);
        // Check if book component rendered
        const bookComponent = screen.getByTestId('book');
        expect(bookComponent).toBeInTheDocument();
        // Check if exchange link created
        const createExchangeLink = screen.getByTestId('create-exchange-link');
        expect(createExchangeLink).toBeInTheDocument();
    }),

    // Three Books
    it("Renders three books correctly", () => {
        // Render component
        render(<AccountPageBooksDisplay user={LOGGED_IN_USER} otherUser={PASSED_IN_USER} getBooks={returnThreeBooks}/>);
        // Check if all book components rendered
        const bookComponents = screen.getAllByTestId('book');
        expect(bookComponents.length).toBe(3);
        // Check if all exchange links created
        const createExchangeLinks = screen.getAllByTestId('create-exchange-link');
        expect(createExchangeLinks.length).toBe(3);
    })
});