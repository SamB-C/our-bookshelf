/**
 * @jest-environment jsdom
 */

// Import component
import { ManageBook } from '@/app/my-library/components';

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Define test data
const BOOK = {
    bookId: 1,
    title: 'Title',
    author: 'Author',
    tags: ['Tag'],
    location: 'Location'
};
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
const GROUP1 = 'Group1';
const MYBOOKS = 'My Books';


// Test the ManageBook component
describe("ManageBook Component Tests", () => {
    // Correct render
    it("Renders the correct components", () => {
        // Render component
        render(<ManageBook book={BOOK} groups={GROUPS} 
            removeContent={() => {}} setGroups={() => {}} deleteRequest={() => {}}/>);
        // Check if Book component rendered
        const bookComponent = screen.getByTestId('book');
        expect(bookComponent).toBeInTheDocument();
        // Check if MultiSelect component rendered
        const multiSelectComponent = screen.getByTestId('multi-select');
        expect(multiSelectComponent).toBeInTheDocument();
        // Check if DeleteButton component rendered
        const deleteButtonComponent = screen.getByTestId('delete-button');
        expect(deleteButtonComponent).toBeInTheDocument();
    }),

    // Correct props passed in
    it("Passes in the correct props to child components", () => {
        // Render component
        render(<ManageBook book={BOOK} groups={GROUPS} 
            removeContent={() => {}} setGroups={() => {}} deleteRequest={() => {}}/>);
        // Check title of book exists
        const title = screen.getByText(BOOK.title);
        expect(title).toBeInTheDocument();
        // Check multiselect options are correct
        const option1 = screen.getByText(GROUPS[1].name);
        const option2 = screen.getByText(GROUPS[2].name);
        expect(option1).toBeInTheDocument();
        expect(option2).toBeInTheDocument();
        // Check multiselect checkboxes are correct
        const option1Checkbox = screen.getByTestId('option-1');
        const option2Checkbox = screen.getByTestId('option-2');
        expect(option1Checkbox).toBeChecked();
        expect(option2Checkbox).not.toBeChecked();
        // Check delete button error message
        const deleteButtonError = screen.getByText(/Warning: You cannot undo this action. Deleting a book is permanent. Do you wish to proceed?/);
        expect(deleteButtonError).toBeInTheDocument();
    })
});