/**
 * @jest-environment jsdom
 */

// Import component
import { OverallRating } from "@/app/(accounts)/account-page/components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Test data
const RATING = 4;

// Test the OverallRating component
describe("OverallRating Component Tests", () => {
    // Correct render
    it("Renders correctly", () => {
        // Render component
        render(<OverallRating overallRating={RATING}/>);
        // Check for heading
        const overallRatingHeading = screen.getByText("Overall Rating:");
        expect(overallRatingHeading).toBeInTheDocument();
        // Check for presence of star rating
        const starRating = screen.getByTestId("star-rating");
        expect(starRating).toBeInTheDocument();
        // Check the number of checked stars
        const stars = screen.queryAllByTestId("star");
        const filledStars = stars.filter(star => star.classList.contains("checked"));
        expect(filledStars).toHaveLength(RATING);
    })
})