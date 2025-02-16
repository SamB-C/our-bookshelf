/**
 * @jest-environment jsdom
 */

// Import component
import { CurrentExchangeLink } from "@/app/(accounts)/account-page/components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";


// Test the CurrentExchangeLink component
describe("CurrentExchangeLink Component Tests", () => {
    // Correct render
    it("Renders correctly", () => {
        // Render component
        render(<CurrentExchangeLink user="User1" otherUser="User2" />);
        // Check for presence of link
        const exchange = screen.getByRole("link");
        expect(exchange).toBeInTheDocument();
        // Check fot correct username
        const exchangeText = screen.getByText("Current Exchange");
        expect(exchangeText).toBeInTheDocument();
    })
})