/**
 * @jest-environment jsdom
 */

// Import component
import { Book } from "@/app/shared_components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Test data
const ONE_TAG = ['Tag'];
const THREE_TAGS = ['Tag1', 'Tag2', 'Tag3'];
const NO_TAGS = [];
/**
 * Helper function to create a test Book object with the given tags
 * @param {Array<string>} tags 
 * @returns Book object with the given tags
 */
const getTestBook = tags => {
    return {
        bookId: 1,
        title: 'Title',
        author: 'Author',
        tags: tags,
        location: 'Location'
    }
}


// Test the Book component
describe("Book Component Tests", () => {
    // Render one tag
    it("Renders correctly with one tag", () => {
        // Render component
        render(<Book book={getTestBook(ONE_TAG)}/>);
        // Check if title is rendered
        const title = screen.getByText('Title');
        expect(title).toBeInTheDocument();
        // Check if author is rendered
        const author = screen.getByText('Author');
        expect(author).toBeInTheDocument();
        // Check if location is rendered
        const location = screen.getByText('Location');
        expect(location).toBeInTheDocument();
        // Check if tag is rendered
        const tag = screen.getByText('Tag');
        expect(tag).toBeInTheDocument();
    }),

    // Render three tags
    it("Renders correctly with three tags", () => {
        // Render component
        render(<Book book={getTestBook(THREE_TAGS)}/>);
        // Check if title is rendered
        const title = screen.getByText('Title');
        expect(title).toBeInTheDocument();
        // Check if author is rendered
        const author = screen.getByText('Author');
        expect(author).toBeInTheDocument();
        // Check if location is rendered
        const location = screen.getByText('Location');
        expect(location).toBeInTheDocument();
        // Check if tags are rendered
        THREE_TAGS.forEach(tag => {
            // Check tag
            const tagElement = screen.getByText(tag);
            expect(tagElement).toBeInTheDocument();
        })
    }),

    // Render no tags
    it("Renders correctly with no tags", () => {
        // Render component
        render(<Book book={getTestBook(NO_TAGS)}/>);
        // Check if title is rendered
        const title = screen.getByText('Title');
        expect(title).toBeInTheDocument();
        // Check if author is rendered
        const author = screen.getByText('Author');
        expect(author).toBeInTheDocument();
        // Check if location is rendered
        const location = screen.getByText('Location');
        expect(location).toBeInTheDocument();
        // Check if no tags message is rendered
        const noTags = screen.getByText('No tags');
        expect(noTags).toBeInTheDocument();
    })
})