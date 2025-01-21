/**
 * @jest-environment jsdom
 */

// Import component
import { ManageGroups } from '@/app/my-library/components';

// Import mock request
import { getGroups } from '@/app/my-library/__mock__/requests';

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from '@testing-library/user-event';
import { describe } from "node:test";



// Test the ManageGroups component
describe("ManageGroups Component Tests", () => {
    // Render My Books
    it("should render My Books", () => {
        // Render component
        render(<ManageGroups user="user" getGroups={getGroups} deleteGroup={() => {}} 
            deleteBook={() => {}} setGroups={() => {}}/>);
        // Check if My Books rendered
        const dropDown = screen.getByText('My Books');
        expect(dropDown).toBeInTheDocument();
        // Check if two manage book componets rendered
        const manageBooks = screen.getAllByTestId('manage-book');
        expect(manageBooks.length).toBe(2);
        // Check that there are only two delete button components
        const deleteButtons = screen.queryAllByTestId('delete-button');
        expect(deleteButtons.length).toBe(3);
    }),

    // Change group displayed
    it("should change group displyed", () => {
        const user = userEvent.setup();
        // Render component
        render(<ManageGroups user="user" getGroups={getGroups} deleteGroup={() => {}} 
            deleteBook={() => {}} setGroups={() => {}}/>);
        // Get select element
        const select = screen.getByTestId('select');
        // Click on group 1
        user.click(select);
        const group1option = screen.getAllByText('Group 1')[0];
        waitFor(() => {
            // Check if group 1 option is visible
            expect(group1option).toBeVisible();
        })
        // Select group 1
        user.click(group1option);
        waitFor(() => {
            // Check if group 1 is displayed
            const selectOptions = screen.getAllByTestId('select-option');
            expect(selectOptions.length).toBe(2);
            expect(selectOptions[1]).toHaveContent('Group 1');
            // Check if only 1 manage book componets rendered
            const manageBooks = screen.getAllByTestId('manage-books');
            expect(manageBooks.length).toBe(1);
            // Check if delete button component rendered
            const deleteButtons = screen.queryAllByTestId('delete-button');
            expect(deleteButtons.length).toBe(2);
        });
    }),

    // Delete group
    it("should delete group", () => {
        const user = userEvent.setup();
        // Set up mock delete group request
        const deleteGroup = jest.fn();
        // Render component
        render(<ManageGroups user="user" getGroups={getGroups} deleteGroup={deleteGroup} 
            deleteBook={() => {}} setGroups={() => {}}/>);
        // Get select element
        const select = screen.getByTestId('select');
        // Click on group 1
        user.click(select);
        const group1option = screen.getAllByTestId('select-option')[1];
        waitFor(() => {
            // Check if group 1 option is visible
            expect(group1option).toBeVisible();
        })
        // Select group 1
        user.click(group1option);
        waitFor(() => {
            // Check if group 1 is displayed
            const group1 = screen.getByText('Group 1');
            expect(group1).toBeVisible();
        });
        // Click delete button
        const deleteButtons = screen.getAllByTestId('delete-button');
        user.click(deleteButtons[1]);
        waitFor(() => {
            // Check if dialog displayed
            const warning = screen.getByText(/Warning: deleting a group is permanent, you will not be able to undo this action. Do you wish to proceed?/);
            expect(warning).toBeVisible();
        });
        // Click confirm button
        const confirmButtons = screen.getAllByTestId('confirm-button');
        user.click(confirmButtons[1]);
        waitFor(() => {
            // Check if deleteGroup is called
            expect(deleteGroup).toHaveBeenCalled();
            // Check if group 1 is no longer an option
            const groups = screen.getAllByTestId('select-option');
            expect(groups.length).toBe(1);
            // Check if My Books is displayed
            expect(groups[0]).toBeVisible();
            expect(groups[0]).toHaveContent('My Books');
            const manageBooks = screen.getAllByTestId('manage-books');
            expect(manageBooks.length).toBe(2);
        })
    })
});