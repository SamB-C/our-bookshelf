/**
 * @jest-environment jsdom
 */

// Import component
import { StarRating } from '@/app/(accounts)/account-page/components';

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Test data
const NO_STARS = 0;
const FLOAT_STARS = 3.75;
const FIVE_STARS = 5;
const SIX_STARS = 6;

// Test the StarRating component
describe("StarRating Component Tests", () => {
    // Correct render
    it("Renders correctly", () => {
        // Render component
        render(<StarRating stars={NO_STARS}/>);
        // Get the five stars
        const stars = screen.queryAllByTestId("star");
        // Check if there are five stars
        expect(stars).toHaveLength(5);
    }),

    // No stars
    it("Renders correctly with no stars", () => {
        // Render component
        render(<StarRating stars={NO_STARS} />);
        // Get the five stars
        const stars = screen.queryAllByTestId("star");
        // Check how many stars are filled
        const filledStars = stars.filter(star => star.classList.contains("checked"));
        expect(filledStars).toHaveLength(NO_STARS);
    }),

    // Rounding
    it("Rounds correctly", () => {
        // Render component
        render(<StarRating stars={FLOAT_STARS} />);
        // Get the five stars
        const stars = screen.queryAllByTestId("star");
        // Check how many stars are filled
        const filledStars = stars.filter(star => star.classList.contains("checked"));
        expect(filledStars).toHaveLength(4);
    }),

    // Five stars
    it("Renders correctly with five stars", () => {
        // Render component
        render(<StarRating stars={FIVE_STARS} />);
        // Get the five stars
        const stars = screen.queryAllByTestId("star");
        // Check how many stars are filled
        const filledStars = stars.filter(star => star.classList.contains("checked"));
        expect(filledStars).toHaveLength(FIVE_STARS);
    }),

    // Invalid number of stars
    it("Renders correctly with invalid number of stars", () => {
        // Define the mock error function
        const errorFunction = jest.fn();
        // Render component - with mock error function passed in
        render(<StarRating stars={SIX_STARS} errorFunction={errorFunction}/>);
        // Get the five stars
        const stars = screen.queryAllByTestId("star");
        // Check how many stars are filled
        const filledStars = stars.filter(star => star.classList.contains("checked"));
        expect(filledStars).toHaveLength(FIVE_STARS);
        // Check if error message is displayed in the console
        expect(errorFunction).toHaveBeenCalled();
    })
});