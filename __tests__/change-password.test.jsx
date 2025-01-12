/**
 * @jest-environment jsdom
 */

// Import component
import { ChangePassword } from "@/app/(accounts)/account-details/components";

// Import mock request functions
import { changePassword, getSalt } from "@/app/(accounts)/account-details/__mock__/requests";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe } from "node:test";

// Test data
const USERNAME = "User1";
const OLD_PASSWORD = "Password1234!";
const WRONG_OLD_PASSWORD = "Password1234";
const NEW_PASSWORD = "NewPassword1234!";
const WRONG_NEW_PASSWORD = "NewPassw0rd1234!";

// Test the ChangePassword component
describe("ChangePassword Component Tests", () => {
    // Correct render
    it("Renders correctly", () => {
        // Render component
        render(<ChangePassword user={USERNAME} getSalt={getSalt} changePassword={changePassword} />);
        // Check for header
        const header = screen.getByText("Change Password");
        expect(header).toHaveRole("heading");
        // Check for old password input label and input box
        const oldPasswordLabel = screen.getByText("Old Password:");
        expect(oldPasswordLabel).toBeInTheDocument();
        const oldPasswordInput = screen.getByPlaceholderText("Old password");
        expect(oldPasswordInput).toBeInTheDocument();
        // Check for new password input label and input box
        const newPasswordLabel = screen.getByText("New Password:");
        expect(newPasswordLabel).toBeInTheDocument();
        const newPasswordInput = screen.getByPlaceholderText("New password");
        expect(newPasswordInput).toBeInTheDocument();
        // Check for confirm password input label and input box
        const confirmPasswordLabel = screen.getByText("Confirm New Password:");
        expect(confirmPasswordLabel).toBeInTheDocument();
        const confirmPasswordInput = screen.getByPlaceholderText("Confirm new password");
        expect(confirmPasswordInput).toBeInTheDocument();
        // Check for submit button
        const submitButton = screen.getByTestId('submit-button-change-password');
        expect(submitButton).toHaveRole("button");
    }),

    // Old password presence check
    it("Has inactive submit button till old password is filled", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangePassword user={USERNAME} getSalt={getSalt} changePassword={changePassword} />);
        // Get new password input
        const newPasswordInput = screen.getByPlaceholderText("New password");
        expect(newPasswordInput).toBeInTheDocument();
        // Get confirm password input
        const confirmPasswordInput = screen.getByPlaceholderText("Confirm new password");
        expect(confirmPasswordInput).toBeInTheDocument();
        // Add value to new password input
        user.type(newPasswordInput, NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(newPasswordInput).toHaveValue(NEW_PASSWORD);
        });
        // Add value to confirm password input
        user.type(confirmPasswordInput, NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(confirmPasswordInput).toHaveValue(NEW_PASSWORD);
            // Check if submit button inactive
            const submitButton = screen.getByTestId('submit-button-change-password');
            expect(submitButton).toBeDisabled();
        });
    }),

    // New password presence check
    it("Has inactive submit button till new password is filled", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangePassword user={USERNAME} getSalt={getSalt} changePassword={changePassword} />);
        // Get old password input
        const oldPasswordInput = screen.getByPlaceholderText("Old password");
        expect(oldPasswordInput).toBeInTheDocument();
        // Get confirm password input
        const confirmPasswordInput = screen.getByPlaceholderText("Confirm new password");
        expect(confirmPasswordInput).toBeInTheDocument();
        // Add value to old password input
        user.type(oldPasswordInput, OLD_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(oldPasswordInput).toHaveValue(OLD_PASSWORD);
        });
        // Add value to confirm password input
        user.type(confirmPasswordInput, NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(confirmPasswordInput).toHaveValue(NEW_PASSWORD);
            // Check if submit button inactive
            const submitButton = screen.getByTestId('submit-button-change-password');
            expect(submitButton).toBeDisabled();
        });
    }),

    // Confirm new password presence check
    it("Has inactive submit button till confirm new password is filled", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangePassword user={USERNAME} getSalt={getSalt} changePassword={changePassword} />);
        // Get old password input
        const oldPasswordInput = screen.getByPlaceholderText("Old password");
        expect(oldPasswordInput).toBeInTheDocument();
        // Get new password input
        const newPasswordInput = screen.getByPlaceholderText("New password");
        expect(newPasswordInput).toBeInTheDocument();
        // Add value to old password input
        user.type(oldPasswordInput, OLD_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(oldPasswordInput).toHaveValue(OLD_PASSWORD);
        });
        // Add value to new password input
        user.type(newPasswordInput, NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(newPasswordInput).toHaveValue(NEW_PASSWORD);
            // Check if submit button inactive
            const submitButton = screen.getByTestId('submit-button-change-password');
            expect(submitButton).toBeDisabled();
        });
    }),

    // All fields full
    it("Has active submit button when all fields are filled", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangePassword user={USERNAME} getSalt={getSalt} changePassword={changePassword} />);
        // Get all password inputs
        const oldPasswordInput = screen.getByPlaceholderText("Old password");
        expect(oldPasswordInput).toBeInTheDocument();
        const newPasswordInput = screen.getByPlaceholderText("New password");
        expect(newPasswordInput).toBeInTheDocument();
        const confirmPasswordInput = screen.getByPlaceholderText("Confirm new password");
        expect(confirmPasswordInput).toBeInTheDocument();
        // Add value to old password input
        user.type(oldPasswordInput, OLD_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(oldPasswordInput).toHaveValue(OLD_PASSWORD);
        });
        // Add value to new password input
        user.type(newPasswordInput, NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(newPasswordInput).toHaveValue(NEW_PASSWORD);
        });
        // Add value to confirm password input
        user.type(confirmPasswordInput, NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(confirmPasswordInput).toHaveValue(NEW_PASSWORD);
            // Check if submit button active
            const submitButton = screen.getByTestId('submit-button-change-password');
            expect(submitButton).toBeEnabled();
        });
    })

    // Incorrect old password
    it("Displays error message for incorrect old password", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangePassword user={USERNAME} getSalt={getSalt} changePassword={changePassword} />);
        // Get all password inputs
        const oldPasswordInput = screen.getByPlaceholderText("Old password");
        expect(oldPasswordInput).toBeInTheDocument();
        const newPasswordInput = screen.getByPlaceholderText("New password");
        expect(newPasswordInput).toBeInTheDocument();
        const confirmPasswordInput = screen.getByPlaceholderText("Confirm new password");
        expect(confirmPasswordInput).toBeInTheDocument();
        // Get submit button
        const submitButton = screen.getByTestId('submit-button-change-password');
        expect(submitButton).toBeInTheDocument();
        // Add value to old password input
        user.type(oldPasswordInput, WRONG_OLD_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(oldPasswordInput).toHaveValue(WRONG_OLD_PASSWORD);
        });
        // Add value to new password input
        user.type(newPasswordInput, NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(newPasswordInput).toHaveValue(NEW_PASSWORD);
        });
        // Add value to confirm password input
        user.type(confirmPasswordInput, NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(confirmPasswordInput).toHaveValue(NEW_PASSWORD);
            // Check if submit button active
            expect(submitButton).toBeEnabled();
        });
        // Click submit button
        user.click(submitButton);
        waitFor(() => {
            // Check for error message
            const errorMessage = screen.getByText("Old password is incorrect.");
            expect(errorMessage).toBeInTheDocument();
        })
    }),

    // New passwords don't match
    it("Displays error message if new passwords don't match", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangePassword user={USERNAME} getSalt={getSalt} changePassword={changePassword} />);
        // Get all password inputs
        const oldPasswordInput = screen.getByPlaceholderText("Old password");
        expect(oldPasswordInput).toBeInTheDocument();
        const newPasswordInput = screen.getByPlaceholderText("New password");
        expect(newPasswordInput).toBeInTheDocument();
        const confirmPasswordInput = screen.getByPlaceholderText("Confirm new password");
        expect(confirmPasswordInput).toBeInTheDocument();
        // Get submit button
        const submitButton = screen.getByTestId('submit-button-change-password');
        expect(submitButton).toBeInTheDocument();
        // Add value to old password input
        user.type(oldPasswordInput, OLD_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(oldPasswordInput).toHaveValue(OLD_PASSWORD);
        });
        // Add value to new password input
        user.type(newPasswordInput, NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(newPasswordInput).toHaveValue(NEW_PASSWORD);
        });
        // Add value to confirm password input
        user.type(confirmPasswordInput, WRONG_NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(confirmPasswordInput).toHaveValue(WRONG_NEW_PASSWORD);
            // Expect submit button inactive
            expect(submitButton).toBeDisabled();
            // Check for error message
            const errorMessage = screen.getByText("Passwords do not match.");
            expect(errorMessage).toBeInTheDocument();
        });
    }),

    // New passwords don't match error message removed.
    it("Displays no error message if passwords match after passwords previously didn't match", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangePassword user={USERNAME} getSalt={getSalt} changePassword={changePassword} />);
        // Get all password inputs
        const oldPasswordInput = screen.getByPlaceholderText("Old password");
        expect(oldPasswordInput).toBeInTheDocument();
        const newPasswordInput = screen.getByPlaceholderText("New password");
        expect(newPasswordInput).toBeInTheDocument();
        const confirmPasswordInput = screen.getByPlaceholderText("Confirm new password");
        expect(confirmPasswordInput).toBeInTheDocument();
        // Get submit button
        const submitButton = screen.getByTestId('submit-button-change-password');
        expect(submitButton).toBeInTheDocument();
        // Add value to old password input
        user.type(oldPasswordInput, OLD_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(oldPasswordInput).toHaveValue(OLD_PASSWORD);
        });
        // Add value to new password input
        user.type(newPasswordInput, NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(newPasswordInput).toHaveValue(NEW_PASSWORD);
        });
        // Add value to confirm password input
        user.type(confirmPasswordInput, WRONG_NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(confirmPasswordInput).toHaveValue(WRONG_NEW_PASSWORD);
            // Expect submit button inactive
            expect(submitButton).toBeDisabled();
            // Check for error message
            const errorMessage = screen.getByText("Passwords do not match.");
            expect(errorMessage).toBeInTheDocument();
        });
        // Change confirm password input value
        user.clear(confirmPasswordInput);
        waitFor(() => {
            // Check if value is cleared
            expect(confirmPasswordInput).toHaveValue("");
        });
        // Add correct confirm password input value
        user.type(confirmPasswordInput, NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(confirmPasswordInput).toHaveValue(NEW_PASSWORD);
            // Check if submit button active
            expect(submitButton).toBeEnabled();
            // Check if error message removed
            const errorMessage = screen.queryAllByText("Passwords do not match.");
            expect(errorMessage).toHaveLength(0);
        });
    }),

    // Correct Details
    it("Confirms password change success", () => {
        const user = userEvent.setup();
        // Render component
        render(<ChangePassword user={USERNAME} getSalt={getSalt} changePassword={changePassword} />);
        // Get all password inputs
        const oldPasswordInput = screen.getByPlaceholderText("Old password");
        expect(oldPasswordInput).toBeInTheDocument();
        const newPasswordInput = screen.getByPlaceholderText("New password");
        expect(newPasswordInput).toBeInTheDocument();
        const confirmPasswordInput = screen.getByPlaceholderText("Confirm new password");
        expect(confirmPasswordInput).toBeInTheDocument();
        // Get submit button
        const submitButton = screen.getByTestId('submit-button-change-password');
        expect(submitButton).toBeInTheDocument();
        // Add value to old password input
        user.type(oldPasswordInput, OLD_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(oldPasswordInput).toHaveValue(OLD_PASSWORD);
        });
        // Add value to new password input
        user.type(newPasswordInput, NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(newPasswordInput).toHaveValue(NEW_PASSWORD);
        });
        // Add value to confirm password input
        user.type(confirmPasswordInput, NEW_PASSWORD);
        waitFor(() => {
            // Check if value is added
            expect(confirmPasswordInput).toHaveValue(NEW_PASSWORD);
            // Check if submit button active
            expect(submitButton).toBeEnabled();
        });
        // Click submit button
        user.click(submitButton);
        waitFor(() => {
            // Check for success message
            const successMessage = screen.getByText("Password changed successfully.");
            expect(successMessage).toBeInTheDocument();
        })
    })
});