/**
 * @jest-environment jsdom
 */

// Import component
import { CreateExchangeLink } from '@/app/(accounts)/account-page/components';

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Test the CreateExchangeLink component
describe("CreateExchangeLink Component Tests", () => {
    // Correct render
    it("Renders correctly", () => {
        // Render component
        render(<CreateExchangeLink user={'User1'} otherUser={'User2'} bookId={1}/>);
        // Check if link rendered
        const link = screen.getByRole('link');
        expect(link).toBeInTheDocument();
        // Check if link has correct text
        const linkText = screen.getByText('Create Exchange');
        expect(linkText).toBeInTheDocument();
    })
});