/**
 * @jest-environment jsdom
 */

// Import component
import { Logo } from "@/app/shared_components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Tests
describe("Logo Component Tests", () => {
    // Logo presence check
    it("Contains the logo", () => {
        // Render component
        render(<Logo />);
        // Get image
        const logo = screen.getByRole("img");
        // Check if image is present and has correct source
        expect(logo).toBeInTheDocument();
        expect(logo).toHaveAttribute("src", "/logo-color.svg");
    })
});