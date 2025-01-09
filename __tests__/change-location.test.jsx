/**
 * @jest-environment jsdom
 */

// Import component
import { ChangeLocation } from "@/app/(accounts)/account-details/components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe } from "node:test";

// Test data
const USERNAME = "User1";
const NEW_LOCATION = "France";

// Test the ChangeLocation component
describe("ChangeLocation Component Tests", () => {
    // Correct render
    it("Renders correctly", () => {
        // Render component
        render(<ChangeLocation user={USERNAME} />);
        // Check for input label
        const inputLabel = screen.getByText("Change Location:");
        expect(inputLabel).toBeInTheDocument();
        // Check for input field
        const input = screen.getByPlaceholderText("New location");
        expect(input).toBeInTheDocument();
        // Check for submit button
        const submitButton = screen.getByTestId('submit-button-change-location');
        expect(submitButton).toBeInTheDocument();
    }),

    // Presence check
    it("Has inactive submit button till input is filled", () => {
        // Render component
        render(<ChangeLocation user={USERNAME} />);
        // Get input
        const input = screen.getByPlaceholderText("New location");
        expect(input).toBeInTheDocument();
        // Check if submit button is disabled
        const submitButton = screen.getByTestId('submit-button-change-location');
        expect(submitButton).toBeDisabled();
    }),

    // Valid location
    it("Has active submit button for valid location", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangeLocation user={USERNAME} />);
        // Get input
        const input = screen.getByPlaceholderText("New location");
        expect(input).toBeInTheDocument();
        // Get submit button
        const submitButton = screen.getByTestId('submit-button-change-location');
        expect(submitButton).toBeInTheDocument();
        // Input valid location
        user.type(input, NEW_LOCATION);
        waitFor(() => {
            expect(submitButton).toBeEnabled();
        });
        user.click(submitButton);
        waitFor(() => {
            const successMessage = screen.getByText("Location changed successfully.");
            expect(successMessage).toBeInTheDocument();
        });
    })
})