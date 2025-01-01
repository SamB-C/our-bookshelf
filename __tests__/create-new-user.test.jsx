/**
 * @jest-environment jsdom
 */

// Import component
import { CreateNewUser } from "@/app/(accounts)/create-new-user/components";

// Import the mocked request functions
import { CreateNewUserAttempt } from "@/app/(accounts)/create-new-user/__mock__/requests";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe } from "node:test";
import { act } from "react";

// Define test data
const USERNAME = 'User1';
const REPEATED_USERNAME = 'AlreadyAUser';
const EMAIL = 'user1@example.com';
const INVALID_EMAIL_NO_AT_OR_DOT = 'user1examplecom';
const INVALID_EMAIL_NO_AT = 'user1example.com';
const INVALID_EMAIL_NO_DOT = 'user1@examplecom';
const LOCATION = 'England';
const PASSWORD = 'Password1234!';
const DIFFERENT_PASSWORD = 'Passw0rd1234!';

// Define Placeholders
const UsernamePlaceholder = "Enter Username";
const EmailPlaceholder = "Enter Email";
const LocationPlaceholder = "Enter Location";
const PasswordPlaceholder = "Enter Password";
const ConfirmPasswordPlaceholder = "Confirm Password";

const UsernameHeaderTextMatch = /^Username$/
const UsernameDescriptionTextMatch = /^Input a unique username. This will be your handle on the website, that other people will view.$/
const EmailHeaderTextMatch = /^Email$/
const EmailDescriptionTextMatch = /^Input your email address, so that we can contact you about any exchanges.$/
const LocationHeaderTextMatch = /^Location$/
const LocationDescriptionTextMatch = /^Input your local town, so we can recommend users in your local area.$/
const PasswordHeaderTextMatch = /^Password$/
const PasswordDescriptionTextMatch = /^Input a password. Make it secure but memorable, to keep your account safe.$/
const ConfirmPasswordHeaderTextMatch = /^Confirm Password$/
const ConfirmPasswordDescriptionTextMatch = /^Re-enter your password to confirm it is correct.$/
const DisclaimerSnippet = /I agree/

/**
 * Function to fill in an input box and check if the box has been filled in correctly.
 * @param user User event object
 * @param value Value to type into input box
 * @param placeholderText Placeholder text of input box
 */
const fillInInput = async (user, value, placeholderText) => {
    const inputBox = screen.getByPlaceholderText(placeholderText);
    expect(inputBox).toBeInTheDocument();
    user.type(inputBox, value);
    waitFor(() => expect(inputBox).toHaveValue(value));
}

describe("Create New User Component Tests", () => {
    // Correct render
    it("Renders component successfully", () => {
        // Render component
        render(<CreateNewUser submissionRequest={CreateNewUserAttempt} />);
        
        // Test for presence of username header, description and input
        const usernameHeader = screen.getByText(UsernameHeaderTextMatch);
        expect(usernameHeader).toHaveRole('heading');
        const usernameDescription = screen.getByText(UsernameDescriptionTextMatch);
        expect(usernameDescription).toBeInTheDocument();
        const usernameInput = screen.getByPlaceholderText(UsernamePlaceholder);
        expect(usernameInput).toBeInTheDocument();

        // Test for presence of email header, description and input
        const emailHeader = screen.getByText(EmailHeaderTextMatch);
        expect(emailHeader).toHaveRole('heading');
        const emailDescription = screen.getByText(EmailDescriptionTextMatch);
        expect(emailDescription).toBeInTheDocument();
        const emailInput = screen.getByPlaceholderText(EmailPlaceholder);
        expect(emailInput).toBeInTheDocument();

        // Test for presence of location header, description and input
        const locationHeader = screen.getByText(LocationHeaderTextMatch);
        expect(locationHeader).toHaveRole('heading');
        const locationDescription = screen.getByText(LocationDescriptionTextMatch);
        expect(locationDescription).toBeInTheDocument();
        const locationInput = screen.getByPlaceholderText(LocationPlaceholder);
        expect(locationInput).toBeInTheDocument();

        // Test for presence of password header, description and input
        const passwordHeader = screen.getByText(PasswordHeaderTextMatch);
        expect(passwordHeader).toHaveRole('heading');
        const passwordDescription = screen.getByText(PasswordDescriptionTextMatch);
        expect(passwordDescription).toBeInTheDocument();
        const passwordInput = screen.getByPlaceholderText(PasswordPlaceholder);
        expect(passwordInput).toBeInTheDocument();

        // Test for presence of confirm password header, description and input
        const confirmPasswordHeader = screen.getByText(ConfirmPasswordHeaderTextMatch);
        expect(confirmPasswordHeader).toHaveRole('heading');
        const confirmPasswordDescription = screen.getByText(ConfirmPasswordDescriptionTextMatch);
        expect(confirmPasswordDescription).toBeInTheDocument();
        const confirmPasswordInput = screen.getByPlaceholderText(ConfirmPasswordPlaceholder);
        expect(confirmPasswordInput).toBeInTheDocument();

        // Test for presence of disclaimer check box and description
        const disclaimerCheckbox = screen.getByRole('checkbox');
        expect(disclaimerCheckbox).toBeInTheDocument();
        const disclaimerDescription = screen.getByText(DisclaimerSnippet);
        expect(disclaimerDescription).toBeInTheDocument();

        // Test for presence of submit button
        const submitButton = screen.getByRole('button');
        expect(submitButton).toBeInTheDocument();
    }),

    // All fields present
    it("Has an active submit button", async () => {
        // Set up user event
        const user = userEvent.setup();
        // Render component
        render(<CreateNewUser submissionRequest={CreateNewUserAttempt} />);
        // Input all valid details
        fillInInput(user, USERNAME, UsernamePlaceholder);
        fillInInput(user, EMAIL, EmailPlaceholder);
        fillInInput(user, LOCATION, LocationPlaceholder);
        fillInInput(user, PASSWORD, PasswordPlaceholder);
        fillInInput(user, PASSWORD, ConfirmPasswordPlaceholder);
        const disclaimerCheckbox = screen.getByRole('checkbox');
        user.click(disclaimerCheckbox);
        waitFor(() => {
            expect(disclaimerCheckbox).toBeChecked()
            // Check if submit button is enabled
            const submitButton = screen.getByRole('button');
            expect(submitButton).toBeEnabled();
        });
    })

    // Failed submission by repeated username
    it("Displays error message for repeated username", async () => {
        // Setup user event
        const user = userEvent.setup();
        // Render component
        render(<CreateNewUser submissionRequest={CreateNewUserAttempt} />);

        // Input repeated username
        fillInInput(user, REPEATED_USERNAME, UsernamePlaceholder);
        // Input other valid details
        fillInInput(user, EMAIL, EmailPlaceholder);
        fillInInput(user, LOCATION, LocationPlaceholder);
        fillInInput(user, PASSWORD, PasswordPlaceholder);
        fillInInput(user, PASSWORD, ConfirmPasswordPlaceholder);
        const disclaimerCheckbox = screen.getByRole('checkbox');
        user.click(disclaimerCheckbox);
        waitFor(() => expect(disclaimerCheckbox).toBeChecked());
        // Click submit button
        const submitButton = screen.getByRole('button');
        user.click(submitButton);
        waitFor(() => {
            // Check for error message
            const errorMessage = screen.getByText("Username already exists");
            expect(errorMessage).toBeInTheDocument();
        });

    }),

    // Username presence check
    it("Displays error message for empty username", async () => {
        // Setup user event
        const user = userEvent.setup();
        // Render component
        render(<CreateNewUser submissionRequest={CreateNewUserAttempt} />);
        // Input other valid details
        fillInInput(user, EMAIL, EmailPlaceholder);
        fillInInput(user, LOCATION, LocationPlaceholder);
        fillInInput(user, PASSWORD, PasswordPlaceholder);
        fillInInput(user, PASSWORD, ConfirmPasswordPlaceholder);
        const disclaimerCheckbox = screen.getByRole('checkbox');
        user.click(disclaimerCheckbox);
        waitFor(() => expect(disclaimerCheckbox).toBeChecked());
        // Check for error message and disabled submit button
        const errorMessage = screen.getByText("Username is required");
        expect(errorMessage).toBeInTheDocument();
        const submitButton = screen.getByRole('button');
        expect(submitButton).toBeDisabled();
    }),

    // Email presence check
    it("Displays error message for empty email", async () => {
        // Setup user event
        const user = userEvent.setup();
        // Render component
        render(<CreateNewUser submissionRequest={CreateNewUserAttempt} />);
        // Input other valid details
        fillInInput(user, USERNAME, UsernamePlaceholder);
        fillInInput(user, LOCATION, LocationPlaceholder);
        fillInInput(user, PASSWORD, PasswordPlaceholder);
        fillInInput(user, PASSWORD, ConfirmPasswordPlaceholder);
        const disclaimerCheckbox = screen.getByRole('checkbox');
        user.click(disclaimerCheckbox);
        waitFor(() => expect(disclaimerCheckbox).toBeChecked());
        // Check for error message and disabled submit button
        const errorMessage = screen.getByText("Email is required");
        expect(errorMessage).toBeInTheDocument();
        const submitButton = screen.getByRole('button');
        expect(submitButton).toBeDisabled();
    }),

    // Failed submission by invalid email
    it("Displays error message for invalid email", async () => {
        // Setup user event
        const user = userEvent.setup();
        // Render component
        render(<CreateNewUser submissionRequest={CreateNewUserAttempt} />);
        // Input other valid details
        fillInInput(user, USERNAME, UsernamePlaceholder);
        fillInInput(user, LOCATION, LocationPlaceholder);
        fillInInput(user, PASSWORD, PasswordPlaceholder);
        fillInInput(user, PASSWORD, ConfirmPasswordPlaceholder);
        const disclaimerCheckbox = screen.getByRole('checkbox');
        user.click(disclaimerCheckbox);
        waitFor(() => expect(disclaimerCheckbox).toBeChecked());

        const submitButton = screen.getByRole('button');
        const invalidEmails = [INVALID_EMAIL_NO_AT_OR_DOT, INVALID_EMAIL_NO_AT, INVALID_EMAIL_NO_DOT];
        const emailInput = screen.getByPlaceholderText(EmailPlaceholder);
        expect(emailInput).toBeInTheDocument();
        invalidEmails.forEach(async (email) => {
            // Input invalid email
            user.type(emailInput, email);
            waitFor(() => {
                // Check for error message
                const errorMessage = screen.getByText("Invalid email");
                expect(errorMessage).toBeInTheDocument();
                // Check if submit button is disabled
                expect(submitButton).toBeDisabled();
            })
            // Clear email input
            user.clear(emailInput);
            waitFor(() => expect(emailInput).toHaveValue(""));
        });
    }),

    // Location presence check
    it("Displays error message for empty location", async () => {
        // Setup user event
        const user = userEvent.setup();
        // Render component
        render(<CreateNewUser submissionRequest={CreateNewUserAttempt} />);
        // Input other valid details
        fillInInput(user, USERNAME, UsernamePlaceholder);
        fillInInput(user, EMAIL, EmailPlaceholder);
        fillInInput(user, PASSWORD, PasswordPlaceholder);
        fillInInput(user, PASSWORD, ConfirmPasswordPlaceholder);
        const disclaimerCheckbox = screen.getByRole('checkbox');
        user.click(disclaimerCheckbox);
        waitFor(() => expect(disclaimerCheckbox).toBeChecked());
        // Check for error message and disabled submit button
        const errorMessage = screen.getByText("Location is required");
        expect(errorMessage).toBeInTheDocument();
        const submitButton = screen.getByRole('button');
        expect(submitButton).toBeDisabled();
    }),

    // Password presence check
    it("Displays error message for empty password", async () => {
        // Setup user event
        const user = userEvent.setup();
        // Render component
        render(<CreateNewUser submissionRequest={CreateNewUserAttempt} />);
        // Input other valid details
        fillInInput(user, USERNAME, UsernamePlaceholder);
        fillInInput(user, EMAIL, EmailPlaceholder);
        fillInInput(user, LOCATION, LocationPlaceholder);
        fillInInput(user, PASSWORD, ConfirmPasswordPlaceholder);
        const disclaimerCheckbox = screen.getByRole('checkbox');
        user.click(disclaimerCheckbox);
        waitFor(() => expect(disclaimerCheckbox).toBeChecked());
        // Check for error message and disabled submit button
        const errorMessage = screen.getByText("Password is required");
        expect(errorMessage).toBeInTheDocument();
        const submitButton = screen.getByRole('button');
        expect(submitButton).toBeDisabled();
    }),

    // Confirm Password presence check
    it("Displays error message for empty confirm password", async () => {
        // Setup user event
        const user = userEvent.setup();
        // Render component
        render(<CreateNewUser submissionRequest={CreateNewUserAttempt} />);
        // Input other valid details
        fillInInput(user, USERNAME, UsernamePlaceholder);
        fillInInput(user, EMAIL, EmailPlaceholder);
        fillInInput(user, LOCATION, LocationPlaceholder);
        fillInInput(user, PASSWORD, PasswordPlaceholder);
        const disclaimerCheckbox = screen.getByRole('checkbox');
        user.click(disclaimerCheckbox);
        waitFor(() => expect(disclaimerCheckbox).toBeChecked());
        // Check for error message and disabled submit button
        const errorMessage = screen.getByText("Confirm Password is required");
        expect(errorMessage).toBeInTheDocument();
        const submitButton = screen.getByRole('button');
        expect(submitButton).toBeDisabled();
    }),

    // Password equivalence check
    it("Displays error message for non-matching passwords", async () => {
        // Setup user event
        const user = userEvent.setup();
        // Render component
        render(<CreateNewUser submissionRequest={CreateNewUserAttempt} />);
        // Input other valid details
        fillInInput(user, USERNAME, UsernamePlaceholder);
        fillInInput(user, EMAIL, EmailPlaceholder);
        fillInInput(user, LOCATION, LocationPlaceholder);
        fillInInput(user, PASSWORD, PasswordPlaceholder);
        fillInInput(user, DIFFERENT_PASSWORD, PasswordPlaceholder);
        const disclaimerCheckbox = screen.getByRole('checkbox');
        expect(disclaimerCheckbox).toBeInTheDocument();
        user.click(disclaimerCheckbox);
        waitFor(() => {
            expect(disclaimerCheckbox).toBeChecked();
            // Check for error message and disabled submit button
            const errorMessage = screen.getByText("Passwords do not match");
            expect(errorMessage).toBeInTheDocument();
            const submitButton = screen.getByRole('button');
            expect(submitButton).toBeDisabled();
        });
    }),

    // Confirm Password presence check
    it("Has disabled submit button until disclaimer checked", () => {
        // Setup user event
        const user = userEvent.setup();
        // Render component
        render(<CreateNewUser submissionRequest={CreateNewUserAttempt} />);
        // Input other valid details
        fillInInput(user, USERNAME, UsernamePlaceholder);
        fillInInput(user, EMAIL, EmailPlaceholder);
        fillInInput(user, LOCATION, LocationPlaceholder);
        fillInInput(user, PASSWORD, PasswordPlaceholder);
        fillInInput(user, PASSWORD, ConfirmPasswordPlaceholder);
        // Check disabled submit button
        const submitButton = screen.getByRole('button');
        expect(submitButton).toBeDisabled();
    })
});