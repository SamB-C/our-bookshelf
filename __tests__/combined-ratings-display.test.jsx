/**
 * @jest-environment jsdom
 */

// Import component
import { CombinedRatingsDisplay } from "@/app/(accounts)/account-page/components";

// Import fake request function
import { getCombinedRatingHistory } from '@/app/(accounts)/account-page/__mock__/requests';

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Test the Navbar component
describe("Navbar Component Tests", () => {
    // Two IndividualRatingsDisplay components exist
    it("Renders two IndividualRatingsDisplay components", () => {
        // Render component
        render(<CombinedRatingsDisplay getData={getCombinedRatingHistory}/>);
        // Check for two IndividualRatingsDisplay components
        const individualRatingsDisplayComponents = screen.getAllByTestId('individual-ratings-display');
        expect(individualRatingsDisplayComponents).toHaveLength(2);
    })
});