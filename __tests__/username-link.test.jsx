/**
 * @jest-environment jsdom
 */

// Import component
import { UsernameLink } from "@/app/shared_components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Test data
const USER = 'User1'

// Test the UsernameLink component
describe("UsernameLink Component Tests", () => {
    // Correct render
    it("Renders correctly", () => {
        // Render component
        render(<UsernameLink user={USER}/>);
        // Check for presence of link
        const username = screen.getByRole("link");
        expect(username).toBeInTheDocument();
        // Check fot correct username
        const usernameText = screen.getByText(USER);
        expect(usernameText).toBeInTheDocument();
    })
})