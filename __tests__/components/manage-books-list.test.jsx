/**
 * @jest-environment jsdom
 */

// Import component
import { ManageBooksList } from '@/app/my-library/components';

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from '@testing-library/user-event';
import { describe } from "node:test";

// Define test data
const createBook = (i) => {
    return {
        bookId: i,
        title: `Title${i}`,
        author: 'Author',
        tags: ['Tag'],
        location: 'Location'
    }
}
const NO_BOOKS = [];
const ONE_BOOK = [createBook(1)];
const MULTIPLE_BOOKS = [createBook(1), createBook(2)];
const GROUPS = [
    {
        groupId: 1,
        name: 'My Books',
        books: [1]
    },
    {
        groupId: 2,
        name: 'Group1',
        books: [1]
    },
    {
        groupId: 3,
        name: 'Group2',
        books: []
    }
];


// Test the ManageBooksList component
describe("ManageBooksList Component Tests", () => {
    // Empty list
    it("should render error message when no books are passed in", () => {
        // Render component
        render(<ManageBooksList books={NO_BOOKS} groups={GROUPS} setGroups={() => {}} 
            removeContent={() => {}} deleteRequest={() => {}} user=""/>)
        // Check error message displayed
        const errorMessage = screen.getByText('No books in group');
        expect(errorMessage).toBeInTheDocument();
    }),

    // One book
    it("should render one book", () => {
        // Render component
        render(<ManageBooksList books={ONE_BOOK} groups={GROUPS} setGroups={() => {}} 
        removeContent={() => {}} deleteRequest={() => {}} user=""/>)
        // Check book displayed
        const allManageBooks = screen.getAllByTestId('manage-book');
        expect(allManageBooks.length).toBe(1);
    }),

    // Multiple books
    it("should render multiple books", () => {
        // Render component
        render(<ManageBooksList books={MULTIPLE_BOOKS} groups={GROUPS} setGroups={() => {}} 
        removeContent={() => {}} deleteRequest={() => {}} user=""/>)
        // Check books displayed
        const allManageBooks = screen.getAllByTestId('manage-book');
        expect(allManageBooks.length).toBe(2);
    }),
    
    // Test deleteRequest function
    it("should call delete request with argument 2 when second delete button is clicked", () => {
        const user = userEvent.setup();
        // Mock deleteRequest function
        const deleteRequest = jest.fn();
        // Render component
        render(<ManageBooksList books={MULTIPLE_BOOKS} groups={GROUPS} setGroups={() => {}} 
        removeContent={() => {}} deleteRequest={deleteRequest} user=""/>);
        // Click second delete button
        const deleteButtons = screen.getAllByTestId('delete-button');
        user.click(deleteButtons[1]);
        const confirmButtons = screen.getAllByText('Confirm');
        waitFor(() => {
            // Check dialog displayed
            expect(confirmButtons[1]).toBeVisible();
        });
        // Click delete button
        user.click(confirmButtons[1]);
        waitFor(() => {
            // Check deleteRequest called with correct argument
            expect(deleteRequest).toHaveBeenCalledWith(2);
        });
    }),

    // Test setGroups function
    it("should call setGroups with argument 2 when second multiselect used", () => {
        const user = userEvent.setup();
        // Mock setGroups function
        const setGroups = jest.fn();
        // Render component
        render(<ManageBooksList books={MULTIPLE_BOOKS} groups={GROUPS} setGroups={setGroups} 
        removeContent={() => {}} deleteRequest={() => {}} user=""/>);
        // Click on second multi-select
        const multiSelects = screen.getAllByTestId('multi-select-button');
        user.click(multiSelects[1]);
        const submitButtons = screen.getAllByTestId('submit-button');
        waitFor(() => {
            // Check dialog displayed
            expect(submitButtons[1]).toBeVisible();
        });
        // Click submit button
        user.click(submitButtons[1]);
        waitFor(() => {
            // Check setGroups called with correct argument
            expect(setGroups).toHaveBeenCalledWith(2);
        })
    })
});