/**
 * @jest-environment jsdom
 */

// Import component
import { LocationDisplay } from '@/app/(accounts)/account-page/components';

// Import mock request function
import { getLocation } from '@/app/(accounts)/account-page/__mock__/requests';

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Test the LocationDisplay component
describe("LocationDisplay Component Tests", () => {
    // Display valid location
    it("Renders correctly", () => {
        // Render component
        render(<LocationDisplay user="User1" otherUser="User2" getLocation={getLocation}/>);
        // Check for correct text
        const locationText = screen.getByText("Location: England");
        expect(locationText).toBeInTheDocument();
    })
});