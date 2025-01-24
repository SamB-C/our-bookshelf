/**
 * @jest-environment jsdom
 */

// Import component
import { RecommendationsList } from "@/app/recommendations/components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Define test data
const RECOMMEDATIONS = [
    {
        group: "My Books",
        books: []
    },
    {
        group: "Other Group",
        books: []
    }
];

// Mock function
const getRecommedations = (user) => RECOMMEDATIONS;

// Test the RecommendationsList component
describe("RecommendationsList Component Tests", () => {
    // Render lists
    it("Renders the correct book lists and headers", () => {
        // Render component
        render(<RecommendationsList user="User" getRecommendations={getRecommedations} />);
        // Check for presence of recommendations header
        const recommendationsHeader = screen.getByText("Recommendations");
        expect(recommendationsHeader).toHaveRole("heading");
        // Check for presence of my books header text
        const myBooksHeaderText = screen.getByText("My Books");
        expect(myBooksHeaderText).toBeInTheDocument();
        // Check for presence of other group header text
        const otherGroupHeaderText = screen.getByText("Other Group");
        expect(otherGroupHeaderText).toBeInTheDocument();
        // Check for start of headers
        const headerStarts = screen.getAllByText("Based Off");
        expect(headerStarts).toHaveLength(2);
        headerStarts.forEach((header) => {
            expect(header).toHaveRole("heading");
        });
        // Check for presence of two book lists
        const bookLists = screen.getAllByTestId("book-list");
        expect(bookLists).toHaveLength(2);
    })
})