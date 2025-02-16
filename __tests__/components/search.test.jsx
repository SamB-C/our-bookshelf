/**
 * @jest-environment jsdom
 */

// Import component
import { Search } from "@/app/search/components";

// Import testing functions
import { jest } from "@jest/globals";
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from '@testing-library/user-event';
import { describe } from "node:test";

// Define test data
const VALID_TITLE = "Title";
const ONE_TAG = "Tag1";
const THREE_TAGS = ["Tag1", "Tag2", "Tag3"];


// Mock function
const getSearchResults = (title, tags) => [];
const mockGetSearchResults = jest.fn().mockImplementation(getSearchResults);

// Test the Search component
describe("Search Component Tests", () => {
    // Correct Render
    it("Renders the correct content", () => {
        // Render component
        render(<Search getSearchResults={mockGetSearchResults} />);
        // Check for presence of search bar
        const searchBar = screen.getByPlaceholderText("Search by title");
        expect(searchBar).toBeInTheDocument();
        // Check for presence of tag input
        const tagInput = screen.getByPlaceholderText("Input tag");
        expect(tagInput).toBeInTheDocument();
        // Check for presence of tag submit
        const tagSubmit = screen.getByTestId("tag-submit");
        expect(tagSubmit).toBeInTheDocument();
        expect(tagSubmit).toBeDisabled();
        // Check for presence of search button
        const searchButton = screen.getByTestId("search-button");
        expect(searchButton).toBeInTheDocument();
        expect(searchButton).toBeDisabled();
        // Check for presence of warning text
        const warningText = screen.getByText("Complete a search for results to show");
        expect(warningText).toBeInTheDocument();
    }),

    // Search with title
    it("Has correct response to simple search", () => {
        const user = userEvent.setup();
        // Render component
        render(<Search getSearchResults={mockGetSearchResults} />);
        // Input title
        const searchBar = screen.getByPlaceholderText("Search by title");
        user.type(searchBar, VALID_TITLE);
        waitFor(() => {
            // Check for results header
            const resultsHeader = screen.getByText("Results");
            expect(resultsHeader).toHaveRole("heading");
            // Check for book list component
            const bookList = screen.getByTestId("book-list");
            expect(bookList).toBeInTheDocument();
        });
    }),

    // Add tags
    it("Can add tags to search", () => {
        const user = userEvent.setup();
        // Render component
        render(<Search getSearchResults={mockGetSearchResults} />);
        // Input tags
        const tagInput = screen.getByPlaceholderText("Input tag");
        const tagSubmit = screen.getByTestId("tag-submit");
        THREE_TAGS.forEach(tag => {
            user.type(tagInput, tag);
            waitFor(() => {
                // Check tag submit now enabled
                expect(tagSubmit).toBeEnabled();
                // Check correct value in tag input
                expect(tagInput).toHaveValue(tag);
            });
            // Submit tag
            user.click(tagSubmit);
            waitFor(() => {
                // Check tag appears
                const tagElement = screen.getByText(tag);
                expect(tagElement).toBeInTheDocument();
            });
        });
    }),

    // Input with tags
    it("Has correct response to search with tags", () => {
        const user = userEvent.setup();
        // Render component
        render(<Search getSearchResults={mockGetSearchResults} />);
        // Input title
        const searchBar = screen.getByPlaceholderText("Search by title");
        user.type(searchBar, VALID_TITLE);
        const searchButton = screen.getByTestId("search-button");
        waitFor(() => {
            // Check correct value in search bar
            expect(searchBar).toHaveValue(VALID_TITLE);
            // Check submit button enabled
            expect(searchButton).toBeEnabled();
        });
        // Input tags
        const tagInput = screen.getByPlaceholderText("Input tag");
        const tagSubmit = screen.getByTestId("tag-submit");
        THREE_TAGS.forEach(tag => {
            // Type in tag
            user.type(tagInput, tag);
            waitFor(() => {
                // Check tag submit now enabled
                expect(tagSubmit).toBeEnabled();
                // Check correct value in tag input
                expect(tagInput).toHaveValue(tag);
            });
            // Submit tag
            user.click(tagSubmit);
            waitFor(() => {
                // Check tag appears
                const tagElement = screen.getByText(tag);
                expect(tagElement).toBeInTheDocument();
            });
        });
        // Submit search
        user.click(searchButton);
        waitFor(() => {
            // Check request made with correct data
            expect(mockGetSearchResults).toHaveBeenCalledWith(VALID_TITLE, THREE_TAGS);
            // Check for results header
            const resultsHeader = screen.getByText("Results");
            expect(resultsHeader).toHaveRole("heading");
            // Check for book list component
            const bookList = screen.getByTestId("book-list");
            expect(bookList).toBeInTheDocument();
            // Check tags are removed
            THREE_TAGS.forEach(tag => {
                const tagElement = screen.queryAllByText(tag);
                expect(tagElement).toHaveLength(0);
            });
        });
    }),

    // No title but tags
    it("Has inactive submit button when only tags are input", () => {
        const user = userEvent.setup();
        // Render component
        render(<Search getSearchResults={mockGetSearchResults} />);
        // Input tag
        const tagInput = screen.getByPlaceholderText("Input tag");
        const tagSubmit = screen.getByTestId("tag-submit");
        user.type(tagInput, ONE_TAG);
        waitFor(() => {
            // Check tag submit now enabled
            expect(tagSubmit).toBeEnabled();
            // Check correct value in tag input
            expect(tagInput).toHaveValue(ONE_TAG);
        });
        // Submit tag
        user.click(tagSubmit);
        waitFor(() => {
            // Check tag appears
            const tagElement = screen.getByText(ONE_TAG);
            expect(tagElement).toBeInTheDocument();
            // Check search button disabled
            const searchButton = screen.getByTestId("search-button");
            expect(searchButton).toBeDisabled();
        });
    });
})