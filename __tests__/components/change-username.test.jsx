/**
 * @jest-environment jsdom
 */

// Import component
import { ChangeUsername } from "@/app/(accounts)/account-details/components";

// Import mock request functions
import { changeUsername } from "@/app/(accounts)/account-details/__mock__/requests";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe } from "node:test";

// Test data
const OLD_USERNAME = "User1";
const REPEAT_USERNAME = "User2";
const NEW_USERNAME = "User3";

// Test the ChangeUsername component
describe("ChangeUsername Component Tests", () => {
    // Correct render
    it("Renders correctly", () => {
        // Render component
        render(<ChangeUsername user={OLD_USERNAME} changeUsername={changeUsername} />);
        // Check for input label
        const inputLabel = screen.getByText("Change Username:");
        expect(inputLabel).toBeInTheDocument();
        // Check for input field
        const input = screen.getByPlaceholderText("New username");
        expect(input).toBeInTheDocument();
        // Check for submit button
        const submitButton = screen.getByTestId('submit-button');
        expect(submitButton).toBeInTheDocument();
    }),

    // Presence check
    it("Has inactive submit button till input is filled", () => {
        // Render component
        render(<ChangeUsername user={OLD_USERNAME} changeUsername={changeUsername}/>);
        // Get input
        const input = screen.getByPlaceholderText("New username");
        // Check if submit button is disabled
        const submitButton = screen.getByTestId('submit-button');
        expect(submitButton).toBeDisabled();
    }),

    // Repeat username
    it("Displays error message for repeat username", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangeUsername user={OLD_USERNAME} changeUsername={changeUsername}/>);
        // Get input
        const input = screen.getByPlaceholderText("New username");
        // Get submit button
        const submitButton = screen.getByTestId('submit-button');
        // Input repeat username
        user.type(input, REPEAT_USERNAME);
        waitFor(() => {
            // Check submit button active
            expect(submitButton).toBeEnabled();
        });
        // Click submit button
        user.click(submitButton);
        waitFor(() => {
            // Check for error message
            const errorMessage = screen.getByText("Username already exists. Choose another username.");
            expect(errorMessage).toBeInTheDocument();
        })
    }),

    // Username change success
    it("Confirms username change", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangeUsername user={OLD_USERNAME} changeUsername={changeUsername}/>);
        // Get input
        const input = screen.getByPlaceholderText("New username");
        // Get submit button
        const submitButton = screen.getByTestId('submit-button');
        // Input new username
        user.type(input, NEW_USERNAME);
        waitFor(() => {
            // Check submit button active
            expect(submitButton).toBeEnabled();
        });
        // Click submit button
        user.click(submitButton);
        waitFor(() => {
            // Check for success message
            const successMessage = screen.getByText("Username changed successfully.");
            expect(successMessage).toBeInTheDocument();
        });
    })
})