/**
 * @jest-environment jsdom
 */

// Import component
import { TermsInputForm } from "@/app/(exchanges)/create-terms-of-exchange/components";

// Import testing functions
import '@testing-library/jest-dom';
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe } from "node:test";


// Define test data
const USER1 = "User1";
const USER2 = "User2";
const EXAMPLE_BOOK = {
    bookId: 1,
    title: "Title",
    author: "Author",
    tags: ['Tag'],
    location: "Location"
};
const REQUIREMENT_1 = {
    id: 1,
    requirement: "requirement 1"
};
const REQUIREMENT_2 = {
    id: 2,
    requirement: "requirement 2"
};
const EXAMPLE_USERS = {
    lending: USER2,
    borrowing: USER1
};
const BLANK_EXCHANGE = {
    state: 'pending',
    exchangeId: 1,
    book: EXAMPLE_BOOK,
    users: EXAMPLE_USERS,
    confirmed: {
        lender: false,
        borrower: false
    },
    requirements: [],
    startDate: '0000-00-00',
    endDate: '0000-00-00'
};
const FILLED_EXCAHNGE = {
    state: 'pending',
    exchangeId: 1,
    book: EXAMPLE_BOOK,
    users: EXAMPLE_USERS,
    confirmed: {
        lender: true,
        borrower: false
    },
    requirements: [REQUIREMENT_1, REQUIREMENT_2],
    startDate: '3000-01-01',
    endDate: '3000-01-02'
};
const AGREED_EXCHANGE = {
    state: 'pending',
    exchangeId: 1,
    book: EXAMPLE_BOOK,
    users: EXAMPLE_USERS,
    confirmed: {
        lender: false,
        borrower: true
    },
    requirements: [REQUIREMENT_1, REQUIREMENT_2],
    startDate: '3000-01-01',
    endDate: '3000-01-02'
};
const INVALID_DATES_EXCHANGE = {
    state: 'pending',
    exchangeId: 1,
    book: EXAMPLE_BOOK,
    users: EXAMPLE_USERS,
    confirmed: {
        lender: false,
        borrower: true
    },
    requirements: [REQUIREMENT_1, REQUIREMENT_2],
    startDate: '1000-01-02',
    endDate: '1000-01-01'
};
const NEW_START_DATE = '2999-01-01';
// Define mock request functions
const getExchange = jest.fn();
const changeStartDate = jest.fn();
const changeEndDate = jest.fn();
const addRequirement = jest.fn();
const deleteRequirement = jest.fn();
const deleteExchange = jest.fn();
const agreeToExchange = jest.fn();

// Test the CreateGroup component
describe("TermsInputForm Component Tests", () => {
    // Render Empty Exchange
    it("Renders the empty exchange form correctly", () => {
        // Set getExchange to return BLANK_EXCHANGE
        getExchange.mockReturnValueOnce(BLANK_EXCHANGE);
        // Render component
        render(<TermsInputForm user={USER1} exchangeId={1}
            getExchange={getExchange} changeStartDate={changeStartDate}
            changeEndDate={changeEndDate} addRequirement={addRequirement} 
            deleteRequirement={deleteRequirement} deleteExchange={deleteExchange} 
            agreeToExchange={agreeToExchange} />);
        // Check for date inputs
        const startDate = screen.getByTestId('start-date');
        expect(startDate).toBeInTheDocument();
        waitFor(() => {
            expect(startDate).toHaveValue(BLANK_EXCHANGE.startDate);
        })
        const endDate = screen.getByTestId('end-date');
        expect(endDate).toBeInTheDocument();
        waitFor(() => {
            expect(endDate).toHaveValue(BLANK_EXCHANGE.endDate);
        })
        // Check for confirmed checkboxes (disabled)
        const confirmedHeader = screen.getByText('Confirmed:');
        expect(confirmedHeader).toHaveRole('heading');
        const lenderCheckLabel = screen.getByText('Lender');
        expect(lenderCheckLabel).toBeInTheDocument();
        const lenderCheck = screen.getByTestId('lender-check');
        expect(lenderCheck).toBeInTheDocument();
        expect(lenderCheck).not.toBeChecked();
        expect(lenderCheck).toBeDisabled();
        const borrowerCheckLabel = screen.getByText('Borrower');
        expect(borrowerCheckLabel).toBeInTheDocument();
        const borrowerCheck = screen.getByTestId('borrower-check');
        expect(borrowerCheck).toBeInTheDocument();
        expect(borrowerCheck).not.toBeChecked();
        expect(borrowerCheck).toBeDisabled();
        // Check for specific requirements content
        const requirementsLabel = screen.getByText('Specific Requirements:');
        expect(requirementsLabel).toBeInTheDocument();
        const existingRequirements = screen.queryAllByTestId('requirement');
        expect(existingRequirements).toHaveLength(0);
        const requirmentInput = screen.getByPlaceholderText('Add a requirement');
        expect(requirmentInput).toBeInTheDocument();
        const addRequirementButton = screen.getByTestId('add-requirement-button');
        expect(addRequirementButton).toBeInTheDocument();
        expect(addRequirementButton).toBeDisabled();
        // Check for delete exchange button
        const deleteButton = screen.getByTestId('delete-button');
        expect(deleteButton).toBeInTheDocument();
        // Check for agree to exchange button
        const agreeButton = screen.getByTestId('agree-button');
        expect(agreeButton).toBeInTheDocument();
        waitFor(() => {
            expect(agreeButton).toBeDisabled();
        })
        // Check for agree button dialog
        const agreeDialog = screen.getByTestId('agree-dialog');
        expect(agreeDialog).toBeInTheDocument();
        expect(agreeDialog).not.toBeVisible();
    }),


    // Render filled exchange
    it("Renders a filled exchange correctly", () => {
        // Set getExchange to return FILLED_EXCHANGE
        getExchange.mockReturnValueOnce(FILLED_EXCAHNGE);
        // Render component
        render(<TermsInputForm user={USER1} exchangeId={1}
            getExchange={getExchange} changeStartDate={changeStartDate}
            changeEndDate={changeEndDate} addRequirement={addRequirement} 
            deleteRequirement={deleteRequirement} deleteExchange={deleteExchange} 
            agreeToExchange={agreeToExchange} />);
        // Check for correct date values
        const startDate = screen.getByTestId('start-date');
        expect(startDate).toHaveValue(FILLED_EXCAHNGE.startDate);
        const endDate = screen.getByTestId('end-date');
        expect(endDate).toHaveValue(FILLED_EXCAHNGE.endDate);
        // Check for confirmed checkboxes
        const lenderCheck = screen.getByTestId('lender-check');
        expect(lenderCheck).toBeChecked();
        const borrowerCheck = screen.getByTestId('borrower-check');
        expect(borrowerCheck).not.toBeChecked();
        // Check for specific requirement texts
        FILLED_EXCAHNGE.requirements.forEach(requirement => {
            const requirementText = screen.getByText(requirement.requirement);
            expect(requirementText).toBeInTheDocument();
        })
        // Check for 2 specific requirement delete buttons (3 including the delete exchange button)
        const deleteButtons = screen.queryAllByTestId('delete-button');
        expect(deleteButtons).toHaveLength(3);
        // Check that agree button is enabled
        const agreeButton = screen.getByTestId('agree-button');
        expect(agreeButton).toBeEnabled();
    }),

    // Change start date
    it("Changes the start date correctly", () => {
        // Set getExchange to return BLANK_EXCHANGE
        getExchange.mockReturnValueOnce(BLANK_EXCHANGE);
        changeStartDate.mockReturnValueOnce({
            ...BLANK_EXCHANGE,
            startDate: FILLED_EXCAHNGE.startDate
        })
        // Render component
        render(<TermsInputForm user={USER1} exchangeId={1}
            getExchange={getExchange} changeStartDate={changeStartDate}
            changeEndDate={changeEndDate} addRequirement={addRequirement} 
            deleteRequirement={deleteRequirement} deleteExchange={deleteExchange} 
            agreeToExchange={agreeToExchange} />);
        // Get start date input
        const startDate = screen.getByTestId('start-date');
        // Change start date
        fireEvent.change(startDate, { target: { value: FILLED_EXCAHNGE.startDate } });
        waitFor(() => {
            expect(startDate).toHaveValue(FILLED_EXCAHNGE.startDate);
            expect(changeStartDate).toHaveBeenCalled();
        });
    }),

    // Render agreed exchange
    it("Removes user agreement after user uses input", () => {
        // Set getExchange to return AGREED_EXCHANGE
        getExchange.mockReturnValueOnce(AGREED_EXCHANGE);
        changeStartDate.mockReturnValueOnce({
            ...AGREED_EXCHANGE,
            confirmed: {
                lender: false,
                borrower: false
            }
        });
        // Render component
        render(<TermsInputForm user={USER1} exchangeId={1}
            getExchange={getExchange} changeStartDate={changeStartDate}
            changeEndDate={changeEndDate} addRequirement={addRequirement} 
            deleteRequirement={deleteRequirement} deleteExchange={deleteExchange} 
            agreeToExchange={agreeToExchange} />);
        // Check that borrower check is checked
        const borrowerCheck = screen.getByTestId('borrower-check');
        expect(borrowerCheck).toBeChecked();
        // Change start date
        const startDate = screen.getByTestId('start-date');
        //startDate.value = NEW_START_DATE;
        fireEvent.change(startDate, {target: {value: NEW_START_DATE}});
        waitFor(() => {
            expect(startDate).toHaveValue(AGREED_EXCHANGE.startDate);
            expect(changeStartDate).toHaveBeenCalled();
        });
        // Check if borrower check is removed
        expect(borrowerCheck).not.toBeChecked();
    }),

    // Change return date
    it("Changes the return date correctly", () => {
        // Set getExchange to return BLANK_EXCHANGE
        getExchange.mockReturnValueOnce(BLANK_EXCHANGE);
        changeEndDate.mockReturnValueOnce({
            ...BLANK_EXCHANGE,
            endDate: FILLED_EXCAHNGE.endDate
        })
        // Render component
        render(<TermsInputForm user={USER1} exchangeId={1}
            getExchange={getExchange} changeStartDate={changeStartDate}
            changeEndDate={changeEndDate} addRequirement={addRequirement} 
            deleteRequirement={deleteRequirement} deleteExchange={deleteExchange} 
            agreeToExchange={agreeToExchange} />);
        // Get end date input
        const endDate = screen.getByTestId('end-date');
        // Change end date
        fireEvent.change(endDate, { target: { value: FILLED_EXCAHNGE.endDate } });
        waitFor(() => {
            expect(endDate).toHaveValue(FILLED_EXCAHNGE.endDate);
            expect(changeEndDate).toHaveBeenCalled();
        })
    }),

    // Add requirement
    it("Adds a requirement correctly", () => {
        const user = userEvent.setup();
        // Set getExchange to return BLANK_EXCHANGE
        getExchange.mockReturnValueOnce(BLANK_EXCHANGE);
        addRequirement.mockReturnValueOnce({
            ...BLANK_EXCHANGE,
            requirements: [REQUIREMENT_1]
        });
        // Render component
        render(<TermsInputForm user={USER1} exchangeId={1}
            getExchange={getExchange} changeStartDate={changeStartDate}
            changeEndDate={changeEndDate} addRequirement={addRequirement} 
            deleteRequirement={deleteRequirement} deleteExchange={deleteExchange} 
            agreeToExchange={agreeToExchange} />);
        // Get specific requirement input
        const requirementInput = screen.getByPlaceholderText('Add a requirement');
        expect(requirementInput).toBeInTheDocument();
        // Check that add requirement button is disabled
        const addRequirementButton = screen.getByTestId('add-requirement-button');
        expect(addRequirementButton).toBeDisabled();
        // Input a requirement
        user.type(requirementInput, REQUIREMENT_1.requirement);
        // Check that requirement input is filled
        waitFor(() => {
            expect(requirementInput).toHaveValue(REQUIREMENT_1.requirement);
            // Check that add requirement button is enabled
            expect(addRequirementButton).toBeEnabled();
        });
        // Click add requirement button
        user.click(addRequirementButton);
        waitFor(() => {
            // Check that addRequirement was called
            expect(addRequirement).toHaveBeenCalled();
            // Check that the requirement was added to DOM
            const requirementText = screen.getByText(REQUIREMENT_1.requirement);
            expect(requirementText).toBeInTheDocument();
            // Check that requirement delete button added (so there are 2 delete buttons)
            const deleteButtons = screen.queryAllByTestId('delete-button');
            expect(deleteButtons).toHaveLength(2);
        });
    }),

    // Delete requirement
    it("Deletes a requirement correctly", () => {
        const user = userEvent.setup();
        // Set getExchange to return FILLED_EXCAHNGE
        getExchange.mockReturnValueOnce(FILLED_EXCAHNGE);
        deleteRequirement.mockReturnValueOnce({
            ...FILLED_EXCAHNGE,
            requirements: [REQUIREMENT_1]
        });
        // Render component
        render(<TermsInputForm user={USER1} exchangeId={1}
            getExchange={getExchange} changeStartDate={changeStartDate}
            changeEndDate={changeEndDate} addRequirement={addRequirement} 
            deleteRequirement={deleteRequirement} deleteExchange={deleteExchange} 
            agreeToExchange={agreeToExchange} />);
        // Get delete button for second requirement
        const requirement2DeleteButton = screen.getAllByTestId('delete-button')[1];
        // Click delete button
        user.click(requirement2DeleteButton);
        const confirmDeleteButton = screen.queryAllByTestId('confirm-button')[1];
        waitFor(() => {
            // Check that dialog appears
            const secondDialog = screen.getByTestId('dialog');
            expect(secondDialog).toBeVisible();
            // Check confirm delete button visible
            expect(confirmDeleteButton).toBeVisible();
        });
        // Click confirm delete button
        user.click(confirmDeleteButton);
        waitFor(() => {
            // Check request sent
            expect(deleteRequirement).toHaveBeenCalled();
            // Check that the requirement was removed from the DOM
            const requirementText = screen.queryByText(REQUIREMENT_2.requirement);
            expect(requirementText).toHaveLength(0);
            // Check that delete button was removed (so there are only 2 delete buttons)
            const deleteButtons = screen.queryAllByTestId('delete-button');
            expect(deleteButtons).toHaveLength(2);
        });
    }),

    // Delete exchange
    it("Sends a delete exchange request correctly", () => {
        const user = userEvent.setup();
        // Set getExchange to return BLANK_EXCHANGE
        getExchange.mockReturnValueOnce(BLANK_EXCHANGE);
        // Render component
        render(<TermsInputForm user={USER1} exchangeId={1}
            getExchange={getExchange} changeStartDate={changeStartDate}
            changeEndDate={changeEndDate} addRequirement={addRequirement} 
            deleteRequirement={deleteRequirement} deleteExchange={deleteExchange} 
            agreeToExchange={agreeToExchange} />);
        // Get delete exchange button
        const deleteButton = screen.getByTestId('delete-button');
        expect(deleteButton).toBeInTheDocument();
        // Click delete exchange button
        user.click(deleteButton);
        const confirmDeleteButton = screen.getByTestId('confirm-button');
        waitFor(() => {
            // Check that dialog appears
            const dialog = screen.getByTestId('dialog');
            expect(dialog).toBeVisible();
            // Check confirm delete button visible
            expect(confirmDeleteButton).toBeVisible();
        });
        // Click confirm delete button
        user.click(confirmDeleteButton);
        waitFor(() => {
            // Check request sent
            expect(deleteExchange).toHaveBeenCalled();
        });
    }),

    // Agree to exchange cancel
    it("Cancels the agree to exchange dialog correctly", () => {
        const user = userEvent.setup();
        // Set getExchange to return FILLED_EXCAHNGE
        getExchange.mockReturnValueOnce(FILLED_EXCAHNGE);
        // Render component
        render(<TermsInputForm user={USER1} exchangeId={1}
            getExchange={getExchange} changeStartDate={changeStartDate}
            changeEndDate={changeEndDate} addRequirement={addRequirement} 
            deleteRequirement={deleteRequirement} deleteExchange={deleteExchange} 
            agreeToExchange={agreeToExchange} />);
        // Get agree button
        const agreeButton = screen.getByTestId('agree-button');
        expect(agreeButton).toBeInTheDocument();
        expect(agreeButton).toBeEnabled();
        // Click agree button
        user.click(agreeButton);
        const cancelAgreeButton = screen.getByTestId('cancel-agree-button');
        waitFor(() => {
            // Check that agree dialog appears
            const agreeDialog = screen.getByTestId('agree-dialog');
            expect(agreeDialog).toBeVisible();
            // Check that cancel button is visible
            expect(cancelAgreeButton).toBeVisible();
        });
        // Click cancel button
        user.click(cancelAgreeButton);
        waitFor(() => {
            // Check that agree dialog is hidden
            const agreeDialog = screen.getByTestId('agree-dialog');
            expect(agreeDialog).not.toBeVisible();
            // Check agree request not sent
            expect(agreeToExchange).not.toHaveBeenCalled();
        });
    }),

    // Agree to exchange first
    it("Agrees to the exchange correctly", () => {
        const user = userEvent.setup();
        // Set getExchange to return FILLED_EXCHANGE but with lender confirmed removed
        const FILLED_EXCHANGE_NO_CONFIRMATION = {
            ...FILLED_EXCAHNGE,
            confimed: {
                lender: false,
                borrower: false
            }
        }
        getExchange.mockReturnValueOnce(FILLED_EXCHANGE_NO_CONFIRMATION);
        agreeToExchange.mockReturnValueOnce({
            ...FILLED_EXCHANGE_NO_CONFIRMATION,
            confirmed: {
                lender: false,
                borrower: true
            }
        });
        // Render component
        render(<TermsInputForm user={USER1} exchangeId={1}
            getExchange={getExchange} changeStartDate={changeStartDate}
            changeEndDate={changeEndDate} addRequirement={addRequirement} 
            deleteRequirement={deleteRequirement} deleteExchange={deleteExchange} 
            agreeToExchange={agreeToExchange} />);
        // Get agree button
        const agreeButton = screen.getByTestId('agree-button');
        expect(agreeButton).toBeInTheDocument();
        expect(agreeButton).toBeEnabled();
        // Click agree button
        user.click(agreeButton);
        const confirmAgreeButton = screen.getByTestId('confirm-agree-button');
        waitFor(() => {
            // Check that agree dialog appears
            const agreeDialog = screen.getByTestId('agree-dialog');
            expect(agreeDialog).toBeVisible();
            // Check that confirm button is visible
            expect(confirmAgreeButton).toBeVisible();
        });
        // Click confirm button
        user.click(confirmAgreeButton);
        waitFor(() => {
            // Check that agree dialog is hidden
            const agreeDialog = screen.getByTestId('agree-dialog');
            expect(agreeDialog).not.toBeVisible();
            // Check agree request sent
            expect(agreeToExchange).toHaveBeenCalled();
            // Check that borrower check is checked
            const borrowerCheck = screen.getByTestId('borrower-check');
            expect(borrowerCheck).toBeChecked();
        });
    }),

    // Agree to exchange early start date
    it("Displays error message for early start date", () => {
        // Set getExchange to return INVALID_DATES_EXCHANGE
        getExchange.mockReturnValueOnce(INVALID_DATES_EXCHANGE);
        // Render component
        render(<TermsInputForm user={USER1} exchangeId={1}
            getExchange={getExchange} changeStartDate={changeStartDate}
            changeEndDate={changeEndDate} addRequirement={addRequirement} 
            deleteRequirement={deleteRequirement} deleteExchange={deleteExchange} 
            agreeToExchange={agreeToExchange} />);
        // Check for error messages
        const startDateError = screen.getByText("Start date must be after today's date");
        expect(startDateError).toBeInTheDocument();
        const endDateError = screen.getByText("End date must be after start date");
        expect(endDateError).toBeInTheDocument();
        // Check that agree button is disabled
        const agreeButton = screen.getByTestId('agree-button');
        expect(agreeButton).toBeDisabled();
    })
});