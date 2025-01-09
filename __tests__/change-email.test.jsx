/**
 * @jest-environment jsdom
 */

// Import component
import { ChangeEmail } from "@/app/(accounts)/account-details/components";

// Import testing functions
import { waitFor } from "@testing-library/dom";
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe } from "node:test";

// Define test data
const USERNAME = 'User1';
const VALID_EMAIL = 'user1@example.com';
const INVALID_EMAIL_NO_AT_OR_DOT = 'user1examplecom';
const INVALID_EMAIL_NO_AT = 'user1example.com';
const INVALID_EMAIL_NO_DOT = 'user1@examplecom';


// Test ChangeEmail Component
describe("Change Email Component Tests", () => {
    // Correct render
    it("Renders correctly", () => {
        // Render component
        render(<ChangeEmail user={USERNAME} />);
        // Check for correct label
        const label = screen.getByText('Change Email:');
        expect(label).toBeInTheDocument();
        // Check for input field
        const input = screen.getByPlaceholderText('New email');
        expect(input).toBeInTheDocument();
        // Check for submit button
        const button = screen.getByTestId('submit-button-change-email');
        expect(button).toBeInTheDocument();
    })

    // Presence check
    it("Has inactive submit button when input empty", () => {
        // Render component
        render(<ChangeEmail user={USERNAME} />);
        // Check if submit button disabled
        const button = screen.getByTestId('submit-button-change-email');
        expect(button).toBeDisabled();
    }), 

    // Invalid email no @
    it("Has inactive submit button when input is invalid (no @)", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangeEmail user={USERNAME} />);
        // Input invalid email
        const input = screen.getByPlaceholderText('New email');
        user.type(input, INVALID_EMAIL_NO_AT);
        waitFor(() => {
            // Check if submit button disabled
            const button = screen.getByTestId('submit-button-change-email');
            expect(button).toBeDisabled();
            // Check for error message
            const errorMessage = screen.getByText('You have entered an invalid email.');
            expect(errorMessage).toBeInTheDocument();
        });
    }),

    // Invalid email no .
    it("Has inactive submit button when input is invalid (no .)", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangeEmail user={USERNAME} />);
        // Input invalid email
        const input = screen.getByPlaceholderText('New email');
        user.type(input, INVALID_EMAIL_NO_DOT);
        waitFor(() => {
            // Check if submit button disabled
            const button = screen.getByTestId('submit-button-change-email');
            expect(button).toBeDisabled();
            // Check for error message
            const errorMessage = screen.getByText('You have entered an invalid email.');
            expect(errorMessage).toBeInTheDocument();
        });
    }),

    // Invalid email no @ or .
    it("Has inactive submit button when input is invalid (no @ or .)", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangeEmail user={USERNAME} />);
        // Input invalid email
        const input = screen.getByPlaceholderText('New email');
        user.type(input, INVALID_EMAIL_NO_AT_OR_DOT);
        waitFor(() => {
            // Check if submit button disabled
            const button = screen.getByTestId('submit-button-change-email');
            expect(button).toBeDisabled();
            // Check for error message
            const errorMessage = screen.getByText('You have entered an invalid email.');
            expect(errorMessage).toBeInTheDocument();
        });
    }),

    // Valid email
    it("Has active submit button when input is valid", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangeEmail user={USERNAME} />);
        // Input valid email
        const input = screen.getByPlaceholderText('New email');
        user.type(input, VALID_EMAIL);
        // Get submit button
        const button = screen.getByTestId('submit-button-change-email');
        waitFor(() => {
            // Check if submit button enabled
            expect(button).toBeEnabled();
        });
        user.click(button);
        waitFor(() => {
            // Check for success message
            const successMessage = screen.getByText('Email successfully changed.');
            expect(successMessage).toBeInTheDocument();
        })
    })
});