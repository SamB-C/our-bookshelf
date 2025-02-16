/**
 * @jest-environment jsdom
 */

// Import component
import { Exchanges } from "@/app/(exchanges)/current-exchanges/components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Test data
const mockGetExchanges = jest.fn(() => {
    return {
        'pending': [],
        'current': [],
        'complete': []
    }
});

// Test the Exchanges component
describe("Exchanges Component Tests", () => {
    // Correct Render
    it("Renders correctly", () => {
        // Render component
        render(<Exchanges user="User" getExchanges={mockGetExchanges} />);
        // Check if headings are rendered
        const pending = screen.getByText("Pending");
        expect(pending).toHaveRole("heading");
        const current = screen.getByText("Current");
        expect(current).toHaveRole("heading");
        const complete = screen.getByText("Complete");
        expect(complete).toHaveRole("heading");
        // Check if exchangeList components are rendered
        const exchangeLists = screen.getAllByTestId("exchange-list");
        expect(exchangeLists).toHaveLength(3);
        // Ensure getExchanges is called
        expect(mockGetExchanges).toHaveBeenCalled();
    })
})