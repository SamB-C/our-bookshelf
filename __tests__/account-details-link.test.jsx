/**
 * @jest-environment jsdom
 */

// Import component
import { AccountDetailsLink } from '@/app/(accounts)/account-page/components';

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Test the AccountDetailsLink component
describe("AccountDetailsLink Component Tests", () => {
    // Correct render
    it("Renders correctly", () => {
        // Render component
        render(<AccountDetailsLink />);
        // Check for the link
        expect(screen.getByText('Alter Account Information')).toHaveRole('link');
    })
})