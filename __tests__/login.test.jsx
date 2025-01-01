/**
 * @jest-environment jsdom
 */

// Import component
import { Login } from "@/app/(accounts)/login/components";

// Import the mocked request functions
import { getUserSalt, loginAttempt } from "@/app/(accounts)/login/__mock__/requests";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe } from "node:test";

// Define test data
const CORRECT_USERNAME = 'User1';
const CORRECT_PASSWORD = 'Password1234!';
const INCORRECT_USERNAME = 'NotUser1';
const INCORRECT_PASSWORD = 'IncorrectPassword1234!';

describe("Login Component Tests", () => {
    // Correct Render
    it("Renders component successfully", () => {
        render(<Login submissionRequest={loginAttempt} getSaltRequest={getUserSalt}/>);
        // Test for the presence of the username and password inputs
        const usernameInput = screen.getByPlaceholderText("Enter Username");
        const passwordInput = screen.getByPlaceholderText("Enter Password");
        expect(usernameInput).toBeInTheDocument();
        expect(passwordInput).toBeInTheDocument();
        // Test for presence of the submit button
        const submitButton = screen.queryByRole("button");
        expect(submitButton).toBeInTheDocument();
        // Test for presence of create new user link
        const link = screen.queryByRole("link");
        expect(link).toBeInTheDocument();
    }),

    // Failed submission by username
    it("Failed submission by username", async () => {
        const user = userEvent.setup();
        
        render(<Login submissionRequest={loginAttempt} getSaltRequest={getUserSalt}/>);
        // Input correct username and password
        const usernameInput = screen.getByPlaceholderText("Enter Username");
        const passwordInput = screen.getByPlaceholderText("Enter Password")
        await user.type(usernameInput, INCORRECT_USERNAME);
        await user.type(passwordInput, CORRECT_PASSWORD);
        expect(usernameInput).toHaveValue(INCORRECT_USERNAME);
        expect(passwordInput).toHaveValue(CORRECT_PASSWORD);
        // Click submit button
        const submitButton = screen.getByRole("button");
        user.click(submitButton);
        waitFor(() => {
            // Wait for error message to appear
            const errorMessage = screen.getByText("Incorrect Username or Password");
            expect(errorMessage).toBeInTheDocument();
        });
    }),

    // Failed submission by password
    it("Failed submission by password", async () => {
        const user = userEvent.setup();
        render(<Login submissionRequest={loginAttempt} getSaltRequest={getUserSalt}/>);
        // Input correct username and password
        const usernameInput = screen.getByPlaceholderText("Enter Username");
        const passwordInput = screen.getByPlaceholderText("Enter Password");
        user.type(usernameInput, CORRECT_USERNAME);
        waitFor(() => expect(usernameInput).toHaveValue(CORRECT_USERNAME));
        user.type(passwordInput, INCORRECT_PASSWORD);
        waitFor(() => {
            expect(passwordInput).toHaveValue(INCORRECT_PASSWORD)
            // Click submit button
            const submitButton = screen.getByRole("button");
            expect(submitButton).toBeEnabled();
        });
        const submitButton = screen.getByRole("button");
        user.click(submitButton);
        waitFor(() => {
            // Wait for error message to appear
            const errorMessage = screen.getByText("Incorrect Username or Password");
            expect(errorMessage).toBeInTheDocument();
        });
    }),

    // Username presence check
    it("Submit button inactive without username", async () => {
        const user = userEvent.setup();
        render(<Login submissionRequest={loginAttempt} getSaltRequest={getUserSalt}/>);
        // Input correct password
        const passwordInput = screen.getByPlaceholderText("Enter Password");
        user.type(passwordInput, CORRECT_PASSWORD);
        waitFor(() => {
            expect(passwordInput).toHaveValue(CORRECT_PASSWORD);
            // Check if submit button is disabled
            const submitButton = screen.getByRole("button");
            expect(submitButton).toBeDisabled();
        })
    }),

    // Password presence check
    it("Submit button inactive without password", async () => {
        const user = userEvent.setup();
        render(<Login submissionRequest={loginAttempt} getSaltRequest={getUserSalt}/>);
        // Input correct username
        const usernameInput = screen.getByPlaceholderText("Enter Username");
        user.type(usernameInput, CORRECT_USERNAME);
        waitFor(() => {
            expect(usernameInput).toHaveValue(CORRECT_USERNAME);
            // Check if submit button is disabled
            const submitButton = screen.getByRole("button");
            expect(submitButton).toBeDisabled();
        })
    }),

    // Submit button active
    it("Submit button active when all fields filled", async () => {
        const user = userEvent.setup();
        render(<Login submissionRequest={loginAttempt} getSaltRequest={getUserSalt}/>);
        // Input correct username and password
        const usernameInput = screen.getByPlaceholderText("Enter Username");
        user.type(usernameInput, CORRECT_USERNAME);
        waitFor(() => expect(usernameInput).toHaveValue(CORRECT_USERNAME));
        const passwordInput = screen.getByPlaceholderText("Enter Password");
        user.type(passwordInput, CORRECT_PASSWORD);
        waitFor(() => {
            expect(passwordInput).toHaveValue(CORRECT_PASSWORD);
            // Check if submit button is disabled
            const submitButton = screen.getByRole("button");
            expect(submitButton).toBeEnabled();
        })
    })
});