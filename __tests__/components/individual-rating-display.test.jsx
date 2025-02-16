/**
 * @jest-environment jsdom
 */

// Import component
import { IndividualRatingsDisplay } from "@/app/(accounts)/account-page/components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Test data
const EMPTY_PAST_RATINGS_OBJECT = {
    overallRating: null,
    pastRatings: []
};
const PAST_RATING_OBJECT_1_RATING = {
    overallRating: 5,
    pastRatings: [
        {
            starRating: 5,
            specficRequirements: [
                {
                    requirment: 'Requirement 1',
                    met: true
                }
            ],
            comment: 'No Comment'
        }
    ]
};
const PAST_RATING_OBJECT_4_RATINGS = {
    overallRating: 5,
    pastRatings: [
        {
            starRating: 5,
            specficRequirements: [
                {
                    requirment: 'Requirement 1',
                    met: true
                }
            ],
            comment: 'No Comment'
        },
        {
            starRating: 5,
            specficRequirements: [
                {
                    requirment: 'Requirement 2',
                    met: true
                }
            ],
            comment: 'No Comment'
        },
        {
            starRating: 5,
            specficRequirements: [
                {
                    requirment: 'Requirement 3',
                    met: true
                }
            ],
            comment: 'No Comment'
        },
        {
            starRating: 5,
            specficRequirements: [
                {
                    requirment: 'Requirement 4',
                    met: true
                }
            ],
            comment: 'No Comment'
        },
    ]
};
const BORROWING = "Borrowing";
const LENDING = "Lending";

// Test the IndividualRatingDisplay component
describe("IndividualRatingDisplay Component Tests", () => {
    // Argument of Lending
    it("Renders the lending heading", () => {
        // Render component
        render(<IndividualRatingsDisplay role={LENDING} ratings={PAST_RATING_OBJECT_1_RATING}/>);
        // Check for heading
        const lendingHeading = screen.getByText("Lending");
        expect(lendingHeading).toHaveRole("heading");
    }),

    // Argument of Borrowing
    it("Renders the borrowing heading", () => {
        // Render component
        render(<IndividualRatingsDisplay role={BORROWING} ratings={PAST_RATING_OBJECT_1_RATING}/>);
        // Check for heading
        const borrowingHeading = screen.getByText("Borrowing");
        expect(borrowingHeading).toHaveRole("heading");
    }),

    // PastRatings is empty
    it("Renders correctly with no past ratings", () => {
        // Render component
        render(<IndividualRatingsDisplay role={LENDING} ratings={EMPTY_PAST_RATINGS_OBJECT}/>);
        // Check for no past ratings
        const noPastRatings = screen.getByText("No past ratings");
        expect(noPastRatings).toBeInTheDocument();
        // Check for no overall rating component
        const overallRating = screen.queryAllByTestId("overall-rating");
        expect(overallRating).toHaveLength(0);
        // Check for no recent rating components
        const recentRatings = screen.queryAllByTestId("recent-rating");
        expect(recentRatings).toHaveLength(0);
    }),

    // PastRatings 1 entry
    it("Renders correctly with 1 past rating", () => {
        // Render component
        render(<IndividualRatingsDisplay role={LENDING} ratings={PAST_RATING_OBJECT_1_RATING}/>);
        // Check for overall rating component
        const overallRating = screen.getByTestId("overall-rating");
        expect(overallRating).toBeInTheDocument();
        // Check for recent rating component
        const recentRatings = screen.getByTestId("recent-rating");
        expect(recentRatings).toBeInTheDocument();
    }),

    // PastRatings 4 entries
    it("Renders correctly with 4 past ratings", () => {
        // Render component
        render(<IndividualRatingsDisplay role={LENDING} ratings={PAST_RATING_OBJECT_4_RATINGS}/>);
        // Check for overall rating component
        const overallRating = screen.getByTestId("overall-rating");
        expect(overallRating).toBeInTheDocument();
        // Check for recent rating components
        const recentRatings = screen.queryAllByTestId("recent-rating");
        expect(recentRatings).toHaveLength(4);
    })
})