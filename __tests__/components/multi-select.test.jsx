/**
 * @jest-environment jsdom
 */

// Import component
import { MultiSelect } from "@/app/shared_components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe } from "node:test";

// Test data
const OPTIONS = {
    'option1': true,
    'option2': true,
    'option3': false,
    'option4': false
};
const NO_OPTIONS = {};
const BUTTON_TEXT = 'Select Options';
const ERROR_MESSAGE = 'No options to display';
const OPTIONS_AFTER = {
    'option1': true,
    'option2': false,
    'option3': true,
    'option4': false
}

// Test the DeleteButton component
describe("DeleteButton Component Tests", () => {
    // Correct render
    it("Render correctly", () => {
        // Render component
        render(<MultiSelect 
            options={OPTIONS} 
            buttonText={BUTTON_TEXT} 
            submitHandler={() => {}} 
            errorMessage={ERROR_MESSAGE}/>);
        // Check for button
        const button = screen.getByTestId('multi-select-button');
        expect(button).toBeInTheDocument();
    }),

    // Correct dialog with options
    it("Shows dialog with options after clicking button", () => {
        const user = userEvent.setup();
        // Render component
        render(<MultiSelect 
            options={OPTIONS} 
            buttonText={BUTTON_TEXT} 
            submitHandler={() => {}} 
            errorMessage={ERROR_MESSAGE}/>);
        // Click button
        const button = screen.getByTestId('multi-select-button');
        user.click(button);
        waitFor(() => {
            const dialog = screen.getByTestId('multi-select-dialog');
            expect(dialog).toBeInTheDocument();
            expect(dialog).toBeVisible();
            // Check for options
            Object.keys(OPTIONS).forEach((option, index) => {
                // Check if option checkbox exists
                const optionElement = screen.getByTestId(`option-${index + 1}`);
                expect(optionElement).toBeInTheDocument();
                expect(optionElement).toBeVisible();
                expect(optionElement).toHaveRole('checkbox');
                // Check if option is checked
                if (OPTIONS[option]) {
                    expect(optionElement).toBeChecked();
                } else {
                    expect(optionElement).toBeChecked();
                }
                // Check for option text
                const optionText = screen.getByText(option);
                expect(optionText).toBeInTheDocument();
                expect(optionText).toBeVisible();
            });
            // Check for submit button
            const submitButton = screen.getByTestId('submit-button');
            expect(submitButton).toBeInTheDocument();
            expect(submitButton).toBeVisible();
        });
    }),

    // Correct dialog with no options
    it("Shows dialog with error message when no options", () => {
        const user = userEvent.setup();
        // Render component
        render(<MultiSelect 
            options={NO_OPTIONS} 
            buttonText={BUTTON_TEXT} 
            submitHandler={() => {}} 
            errorMessage={ERROR_MESSAGE}/>);
        // Click button
        const button = screen.getByTestId('multi-select-button');
        user.click(button);
        waitFor(() => {
            const dialog = screen.getByTestId('multi-select-dialog');
            expect(dialog).toBeInTheDocument();
            expect(dialog).toBeVisible();
            // Check for error message
            const error = screen.getByText(ERROR_MESSAGE);
            expect(error).toBeInTheDocument();
            expect(error).toBeVisible();
            // Check for cancel button
            const cancelButton = screen.getByTestId('cancel-button');
            expect(cancelButton).toBeInTheDocument();
            expect(cancelButton).toBeVisible();
            // Check that submit button and options do not exist
            const submitButton = screen.queryByTestId('submit-button');
            expect(submitButton.length).toBe(0);
            const checkboxes = screen.queryAllByRole('checkbox');
            expect(checkboxes.length).toBe(0);
        });
    }),

    // Correct dialog with options submit
    it("Correctly submits options", () => {
        const user = userEvent.setup();
        // Define mock function
        const mock_submit = jest.fn();
        // Render component
        render(<MultiSelect 
            options={OPTIONS} 
            buttonText={BUTTON_TEXT} 
            submitHandler={mock_submit} 
            errorMessage={ERROR_MESSAGE}/>);
        // Click button
        const button = screen.getByTestId('multi-select-button');
        user.click(button);
        waitFor(() => {
            const dialog = screen.getByTestId('multi-select-dialog');
            expect(dialog).toBeInTheDocument();
            expect(dialog).toBeVisible();
        });
        // Deselect option 2
        const option2 = screen.getByTestId('option-2');
        user.click(option2);
        waitFor(() => {
            expect(option2).not.toBeChecked();
        });
        // Select option 3
        const option3 = screen.getByTestId('option-3');
        user.click(option3);
        waitFor(() => {
            expect(option3).toBeChecked();
        });
        // Submit
        const submitButton = screen.getByTestId('submit-button');
        user.click(submitButton);
        waitFor(() => {
            // Check that submit function was called
            expect(mock_submit).toHaveBeenCalled();
            expect(mock_submit).toHaveBeenCalledWith(OPTIONS_AFTER);
            // Check that dialog is closed
            const dialog = screen.getByTestId('multi-select-dialog');
            expect(dialog).not.toBeVisible();
        });
    }),

    // Cancel button works
    it("Correctly cancels dialog", () => {
        const user = userEvent.setup();
        // Define mock function
        const mock_submit = jest.fn();
        // Render component
        render(<MultiSelect 
            options={NO_OPTIONS} 
            buttonText={BUTTON_TEXT} 
            submitHandler={mock_submit} 
            errorMessage={ERROR_MESSAGE}/>);
        // Click button
        const button = screen.getByTestId('multi-select-button');
        user.click(button);
        waitFor(() => {
            const cancelButton = screen.getByTestId('cancel-button');
            expect(cancelButton).toBeInTheDocument();
            expect(cancelButton).toBeVisible();
        });
        // Click cancel
        const cancelButton = screen.getByTestId('cancel-button');
        user.click(cancelButton);
        waitFor(() => {
            // Check that dialog is closed
            const dialog = screen.getByTestId('multi-select-dialog');
            expect(dialog).not.toBeVisible();
            // Check that submit function was not called
            expect(mock_submit).not.toHaveBeenCalled();
        })
    });
});