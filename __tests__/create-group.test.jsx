/**
 * @jest-environment jsdom
 */

// Import component
import { CreateGroup } from '@/app/my-library/components';

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from '@testing-library/user-event';
import { describe } from "node:test";

// Define test data
const VALID_GROUP_NAME = "Group1";
const INVALID_GROUP_NAME = "My Books";
const EXISTING_GROUP = "Existing Group";

const createGroup = (user, groupName) => {
    if (groupName === EXISTING_GROUP) {
        return "Group already exists";
    } else {
        return "Group Created Successfully";
    }
}


// Test the CreateGroup component
describe("CreateGroup Component Tests", () => {
    // Correct Render
    it("Renders Correctly", () => {
        // Render component
        render(<CreateGroup user={"User"} createGroup={createGroup}/>);
        // Check for header
        const header = screen.getByText("Create Group");
        expect(header).toHaveRole("heading");
        // Check for input
        const input = screen.getByPlaceholderText("Group Name");
        expect(input).toBeInTheDocument();
        // Check for button
        const button = screen.getByTestId("create-group-button");
        expect(button).toBeInTheDocument();
        expect(button).toBeDisabled();
    }),

    it("Submits valid group correctly", () => {
        const user = userEvent.setup();
        // Render component
        render(<CreateGroup user={"User"} createGroup={createGroup}/>);
        // Get input
        const input = screen.getByPlaceholderText("Group Name");
        // Type in input
        user.type(input, VALID_GROUP_NAME);
        const button = screen.getByTestId("create-group-button");
        waitFor(() => {
            // Check button has become enabled
            expect(button).toBeEnabled();
        });
        // Click button
        user.click(button);
        waitFor(() => {
            // Check success message appears
            const success = screen.getByText("Group Created Successfully");
            expect(success).toBeInTheDocument();
        });
    }),

    // Create invalid group
    it("Submits invalid group correctly", () => {
        const user = userEvent.setup();
        // Render component
        render(<CreateGroup user={"User"} createGroup={createGroup}/>);
        // Get input
        const input = screen.getByPlaceholderText("Group Name");
        // Type in input
        user.type(input, INVALID_GROUP_NAME);
        const button = screen.getByTestId("create-group-button");
        waitFor(() => {
            // Check button is still disabled
            expect(button).toBeDisabled();
            // Check error message displayed
            const error = screen.getByText("This group name is reserved");
            expect(error).toBeInTheDocument();
        });
    }),

    // Create existing group
    it("Submits existing group correctly", () => {
        const user = userEvent.setup();
        // Render component
        render(<CreateGroup user={"User"} createGroup={createGroup}/>);
        // Get input
        const input = screen.getByPlaceholderText("Group Name");
        // Type in input
        user.type(input, EXISTING_GROUP);
        const button = screen.getByTestId("create-group-button");
        waitFor(() => {
            // Check button has become enabled
            expect(button).toBeEnabled();
        });
        // Click button
        user.click(button);
        waitFor(() => {
            // Check error message appears
            const error = screen.getByText("Group already exists");
            expect(error).toBeInTheDocument();
        });
    });
    
});