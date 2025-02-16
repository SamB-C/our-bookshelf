/**
 * @jest-environment jsdom
 */

// Import component
import { DeleteButton } from "@/app/shared_components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe } from "node:test";

// Test data
const WARNING_MESSAGE = 'This is a warning message';

// Test the DeleteButton component
describe("DeleteButton Component Tests", () => {
    // Correct render
    it("Renders correctly", () => {
        // Render component
        render(<DeleteButton deleteRequest={()=>{}} deleteContent={()=>{}} warningMessage={WARNING_MESSAGE}/>);
        // Check for button
        const button = screen.getByTestId('deletion-button');
        expect(button).toBeInTheDocument();
        expect(button).toHaveTextContent('Delete');
    }),

    // Dialog shows
    it("Renders correctly", () => {
        const user = userEvent.setup();
        // Define mock functions
        const mockRequest = jest.fn();
        const mockDeleteContent = jest.fn();
        // Render component
        render(<DeleteButton deleteRequest={mockRequest} deleteContent={mockDeleteContent} warningMessage={WARNING_MESSAGE}/>);
        // Click button
        const button = screen.getByTestId('deletion-button');
        user.click(button);
        waitFor(() => {
            // Check for dialog
            const dialog = screen.getByTestId('deletion-dialog');
            expect(dialog).toBeInTheDocument();
            // Check if the dialog is currently open
            expect(dialog).toHaveAttribute('open');
            // Check content of dialog
            const warning = screen.getByText(WARNING_MESSAGE);
            expect(warning).toBeInTheDocument();
            expect(warning).toBeVisible();
            // Check for cancel button
            const cancelButton = screen.getByTestId('cancel-button');
            expect(cancelButton).toBeInTheDocument();
            expect(cancelButton).toBeVisible();
            expect(cancelButton).toHaveTextContent('Cancel');
            // Check for confirm button
            const confirmButton = screen.getByTestId('confirm-button');
            expect(confirmButton).toBeInTheDocument();
            expect(confirmButton).toBeVisible();
            expect(confirmButton).toHaveTextContent('Confirm');
        });
    }),

    // Test cancel
    it("Closes dialog without calling functions on cancel", () => {
        const user = userEvent.setup();
        // Define mock functions
        const mockRequest = jest.fn();
        const mockDeleteContent = jest.fn();
        // Render component
        render(<DeleteButton deleteRequest={mockRequest} deleteContent={mockDeleteContent} warningMessage={WARNING_MESSAGE}/>);
        // Get button and cancel button
        const button = screen.getByTestId('deletion-button');
        const cancelButton = screen.getByTestId('cancel-button');
        // Click button
        user.click(button);
        waitFor(() => {
            // Check for cancel button to be visible
            expect(cancelButton).toBeVisible();
        })
        // Click cancel
        user.click(cancelButton);
        waitFor(() => {
            // Check for dialog to close
            const dialog = screen.getByTestId('deletion-dialog');
            expect(dialog).not.toBeVisible();
            expect(cancelButton).not.toBeVisible();
            // Check if mock functions were not called
            expect(mockRequest).not.toHaveBeenCalled();
            expect(mockDeleteContent).not.toHaveBeenCalled();
            // Check if delete button is visible
            expect(button).toBeInTheDocument();
            expect(button).toBeVisible();
        });
    }),

    // Test confirm
    it("Closes dialog without calling functions on cancel", () => {
        const user = userEvent.setup();
        // Define mock functions
        const mockRequest = jest.fn();
        const mockDeleteContent = jest.fn();
        // Render component
        render(<DeleteButton deleteRequest={mockRequest} deleteContent={mockDeleteContent} warningMessage={WARNING_MESSAGE}/>);
        // Get button and cancel button
        const button = screen.getByTestId('deletion-button');
        const confirmButton = screen.getByTestId('confirm-button');
        // Click button
        user.click(button);
        waitFor(() => {
            // Check for cancel button to be visible
            expect(confirmButton).toBeVisible();
        })
        // Click cancel
        user.click(confirmButton);
        waitFor(() => {
            // Check for dialog to close
            const dialog = screen.getByTestId('deletion-dialog');
            expect(dialog).not.toBeVisible();
            expect(confirmButton).not.toBeVisible();
            // Check if mock functions were called
            expect(mockRequest).toHaveBeenCalled();
            expect(mockDeleteContent).toHaveBeenCalled();
            // Check if delete button is visible
            expect(button).toBeInTheDocument();
            expect(button).toBeVisible();
        });
    })
});