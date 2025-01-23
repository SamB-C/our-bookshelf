/**
 * @jest-environment jsdom
 */

// Import component
import { AddBook } from '@/app/my-library/components';

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from '@testing-library/user-event';
import { describe } from "node:test";

// Define test data
const TITLE1 = "Title";
const AUTHOR1 = "Author";
const TAG1 = "tag1";
const TAG2 = "tag2";
const TAG3 = "tag3";
const addBook = (title, author, tags, user) => {
    return "Book created successfully";
}


// Test the AddBook component
describe("AddBook Component Tests", () => {
    // Correct Render
    it("Renders correctly", () => {
        // Render component
        render(<AddBook user="User" addBook={addBook} />);
        // Check for header
        const header = screen.getAllByText("Add Book")[0];
        expect(header).toHaveRole("heading");
        // Check for title input
        const titleInput = screen.getByPlaceholderText("Title");
        expect(titleInput).toBeInTheDocument();
        // Check for author input
        const authorInput = screen.getByPlaceholderText("Author");
        expect(authorInput).toBeInTheDocument();
        // Check for tags input
        const tagsInput = screen.getByPlaceholderText("Tag");
        expect(tagsInput).toBeInTheDocument();
        // Check for tags submit button (disabled)
        const tagsSubmitButton = screen.getByTestId("tags-submit-button");
        expect(tagsSubmitButton).toBeInTheDocument();
        expect(tagsSubmitButton).toBeDisabled();
        // Check for submit button (disabled)
        const submit = screen.getByTestId("add-book-button");
        expect(submit).toBeInTheDocument();
        expect(submit).toBeDisabled();
    }),

    // Title presence check
    it("Has disabled submit button when title is empty", () => {
        const user = userEvent.setup();
        // Render component
        render(<AddBook user="User" addBook={addBook} />);
        // Input author
        const authorInput = screen.getByPlaceholderText("Author");
        user.type(authorInput, AUTHOR1);
        waitFor(() => {
            // Check input has been entered
            expect(authorInput).toHaveValue(AUTHOR1);
            // Check submit button is disabled
            const submit = screen.getByTestId("add-book-button");
            expect(submit).toBeDisabled();
        });
    }),

    // Author presence check
    it("Has disabled submit button when author is empty", () => {
        const user = userEvent.setup();
        // Render component
        render(<AddBook user="User" addBook={addBook} />);
        // Input title
        const titleInput = screen.getByPlaceholderText("Title");
        user.type(titleInput, TITLE1);
        waitFor(() => {
            // Check input has been entered
            expect(titleInput).toHaveValue(TITLE1);
            // Check submit button disabled
            const submit = screen.getByTestId("add-book-button");
            expect(submit).toBeDisabled();
        });
    }),

    // Submit no tag
    it("Submits correctly with no tags", () => {
        const user = userEvent.setup();
        // Render component
        render(<AddBook user="User" addBook={addBook} />);
        // Input title
        const titleInput = screen.getByPlaceholderText("Title");
        user.type(titleInput, TITLE1);
        waitFor(() => {
            // Check input has been entered
            expect(titleInput).toHaveValue(TITLE1);
        });
        // Input author
        const authorInput = screen.getByPlaceholderText("Author");
        user.type(authorInput, AUTHOR1);
        waitFor(() => {
            // Check input has been entered
            expect(authorInput).toHaveValue(AUTHOR1);
        });
        // Submit
        const submit = screen.getByTestId("add-book-button");
        user.click(submit);
        waitFor(() => {
            // Check for success message
            const success = screen.getByText("Book created successfully");
            expect(success).toBeInTheDocument();
            // Check inputs are reset
            expect(titleInput).toHaveValue("");
            expect(authorInput).toHaveValue("");
        });
    }),

    // Add tags
    it("Can add tags", () => {
        const user = userEvent.setup();
        // Render component
        render(<AddBook user="User" addBook={addBook} />);
        // Add tags
        const tagsInput = screen.getByPlaceholderText("Tag");
        const tagsSubmitButton = screen.getByTestId("tags-submit-button");
        [TAG1, TAG2, TAG3].forEach(tag => {
            // Add tag
            user.type(tagsInput, tag);
            waitFor(() => {
                // Check input has been entered
                expect(tagsInput).toHaveValue(tag);
                // Check submit button is enabled
                expect(tagsSubmitButton).toBeEnabled();
            });
            // Submit tag 1
            user.click(tagsSubmitButton);
            waitFor(() => {
                // Check input has been reset
                expect(tagsInput).toHaveValue("");
                // Check submit is disabled
                expect(tagsSubmitButton).toBeDisabled();
            });
        });

        // Check tags have been added
        waitFor(() => {
            const tags = screen.queryAllByText(/tag/);
            expect(tags).toHaveLength(3);
        })
    }),

    // Submit with tags
    it("Submits correctly with tags", () => {
        const user = userEvent.setup();
        // Render component
        render(<AddBook user="User" addBook={addBook} />);
        // Input title
        const titleInput = screen.getByPlaceholderText("Title");
        user.type(titleInput, TITLE1);
        waitFor(() => {
            // Check input has been entered
            expect(titleInput).toHaveValue(TITLE1);
        });
        // Input author
        const authorInput = screen.getByPlaceholderText("Author");
        user.type(authorInput, AUTHOR1);
        const submit = screen.getByTestId("add-book-button");
        waitFor(() => {
            // Check input has been entered
            expect(authorInput).toHaveValue(AUTHOR1);
            expect(submit).toBeEnabled();
        });
        // Add tags
        const tagsInput = screen.getByPlaceholderText("Tag");
        const tagsSubmitButton = screen.getByTestId("tags-submit-button");
        [TAG1, TAG2, TAG3].forEach(tag => {
            // Add tag
            user.type(tagsInput, tag);
            waitFor(() => {
                // Check input has been entered
                expect(tagsInput).toHaveValue(tag);
            });
            // Submit tag 1
            user.click(tagsSubmitButton);
            waitFor(() => {
                // Check input has been reset
                expect(tagsInput).toHaveValue("");
                expect(tagsSubmitButton).toBeDisabled();
                // Check tags have been added
                const tagText = screen.getByText(tag);
                expect(tagText).toBeInTheDocument();
            });
        });
        // Submit
        user.click(submit);
        waitFor(() => {
            // Check for success message
            const success = screen.getByText("Book created successfully");
            expect(success).toBeInTheDocument();
            // Check inputs are reset
            expect(titleInput).toHaveValue("");
            expect(authorInput).toHaveValue("");
            // Check tags have been removed
            const tags = screen.queryAllByText(/tag/);
            expect(tags).toHaveLength(0);
            // Check submit button now disabled
            expect(submit).toBeDisabled();
        })
    })
    
});