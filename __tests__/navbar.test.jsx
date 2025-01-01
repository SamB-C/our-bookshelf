/**
 * @jest-environment jsdom
 */

// Import component
import { Navbar } from "@/app/shared_components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Test the Navbar component
describe("Navbar Component Tests", () => {
    // Correct render
    it("Renders correctly", () => {
        // Render component
        render(<Navbar />);
        // Check for presence of Logo component
        expect(screen.getByRole("img")).toBeInTheDocument();
        // Check for presence of links
        const myTransactions = screen.getByText("My Transactions");
        expect(myTransactions).toHaveRole("link");
        const myLibrary = screen.getByText("My Library");
        expect(myLibrary).toHaveRole("link");
        const recommendations = screen.getByText("Recommendations");
        expect(recommendations).toHaveRole("link");
        const search = screen.getByText("Search");
        expect(search).toHaveRole("link");
        const profile = screen.getByText("Profile");
        expect(profile).toHaveRole("link");
    })
})