/**
 * @jest-environment jsdom
 */

// Import component
import { RateExchangeForm } from "@/app/(exchanges)/rate-exchange/components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe } from "node:test";

// Test data
const EXAMPLE_BOOK = {
    bookId: 1,
    title: "Title",
    author: "Author",
    tags: ["Tag"],
    location: "Location"
};
const REQUIREMENT_1 = {
    id: 1,
    requirement: 'requirement 1'
};
const REQUIREMENT_2 = {
    id: 2,
    requirement: 'requirement 2'
};
const EXAMPLE_USERS = {
    lending: 'user2',
    borrowing: 'user1'
};
const EXCHANGE_NO_REQUIREMENTS = {
    state: 'complete',
    exchangeId: 1,
    book: EXAMPLE_BOOK,
    users: EXAMPLE_USERS,
    confirmed: {
        lender: true,
        borrower: true
    },
    requirements: [],
    startDate: '01/01/3000',
    endDate: '02/01/3000'
};
const EXCHANGE_ONE_REQUIREMENT = {
    ...EXCHANGE_NO_REQUIREMENTS,
    requirements: [REQUIREMENT_1]
};
const EXCHANGE_MULTIPLE_REQUIREMENTS = {
    ...EXCHANGE_NO_REQUIREMENTS,
    requirements: [
        REQUIREMENT_1,
        REQUIREMENT_2
    ]
};
const RATING = {
    overallRating: 5,
    startDateMet: true,
    endDateMet: false,
    requirementsMet: [
        {
            requirementId: 1,
            met: true
        },
        {
            requirementId: 2,
            met: false
        }
    ],
    comment: "Test comment"
};

// Define mock request function
const mockAddRating = jest.fn();

// Test the RateExchangeForm component
describe('RateExchangeForm Component Tests', () => {
    // Render no requirements
    it("Renders component correctly with no requirements", () => {
        // Render component
        render(<RateExchangeForm user="user1" exchange={EXCHANGE_NO_REQUIREMENTS}
            addRating={mockAddRating} />);
        // Check for empty star rating input
        const unfilledStars = screen.queryAllByTestId('unfilled-star');
        expect(unfilledStars).toHaveLength(5);
        // Check for lending and return date checkboxes and labels
        const lendingDateCheckbox = screen.getByTestId('lending-date-checkbox');
        expect(lendingDateCheckbox).toBeInTheDocument();
        expect(lendingDateCheckbox).toBeChecked();
        const lendingDateLabel = screen.getByText(`Book lent on ${EXCHANGE_NO_REQUIREMENTS.startDate}`);
        expect(lendingDateLabel).toBeInTheDocument();
        const returnDateCheckbox = screen.getByTestId('return-date-checkbox');
        expect(returnDateCheckbox).toBeInTheDocument();
        expect(returnDateCheckbox).toBeChecked();
        const returnDateLabel = screen.getByText(`Book returned on ${EXCHANGE_NO_REQUIREMENTS.endDate}`);
        expect(returnDateLabel).toBeInTheDocument();
        // Check for requirements met text and error message
        const requirementsMetText = screen.getByText('Requirements Met:');
        expect(requirementsMetText).toBeInTheDocument();
        const requirementsMetError = screen.getByText('No specific requirements');
        expect(requirementsMetError).toBeInTheDocument();
        // Check for comment label and input
        const commentLabel = screen.getByText('Comment:');
        expect(commentLabel).toBeInTheDocument();
        const commentInput = screen.getByPlaceholderText('Enter a comment');
        expect(commentInput).toBeInTheDocument();
        // Check for confirm button
        const confirmButton = screen.getByTestId('confirm-button');
        expect(confirmButton).toBeInTheDocument();
        expect(confirmButton).toBeDisabled();
        // Check for invisible dialog
        const dialog = screen.getByTestId('confirm-dialog');
        expect(dialog).not.toBeVisible();
    }),

    // Render one requirement
    it("Renders a requirement correctly", () => {
        // Render component
        render(<RateExchangeForm user="user1" exchange={EXCHANGE_ONE_REQUIREMENT}
            addRating={mockAddRating} />);
        // Check for requirements met text and requirement
        const requirementsMetText = screen.getByText('Requirements Met:');
        expect(requirementsMetText).toBeInTheDocument();
        const requirement = screen.getByText(REQUIREMENT_1.requirement);
        expect(requirement).toBeInTheDocument();
        const requirementCheckbox = screen.queryAllByTestId('requirement-checkbox');
        expect(requirementCheckbox).toHaveLength(1);
        expect(requirementCheckbox[0]).toBeChecked();
    })

    // Render multiple requirements
    it("Renders multiple requirements correctly", () => {
        // Render component
        render(<RateExchangeForm user="user1" exchange={EXCHANGE_MULTIPLE_REQUIREMENTS}
            addRating={mockAddRating} />);
        // Check for requirements
        EXCHANGE_MULTIPLE_REQUIREMENTS.requirements.forEach(requirement => {
            const requirementText = screen.getByText(requirement.requirement);
            expect(requirementText).toBeInTheDocument();
        });
        // Check for requirement checkboxes
        const checkboxes = screen.queryAllByTestId('requirement-checkbox');
        expect(checkboxes).toHaveLength(2);
        // Check checkboxes start checked
        checkboxes.forEach(checkbox => {
            expect(checkbox).toBeChecked();
        });
    }),

    // Deselect date checkboxes
    it("Successfully deselects date checkboxes", () => {
        const user = userEvent.setup();
        // Render component
        render(<RateExchangeForm user="user1" exchange={EXCHANGE_NO_REQUIREMENTS}
            addRating={mockAddRating} />);
        // Get lending date and return date checkboxes
        const lendingDateCheckbox = screen.getByTestId('lending-date-checkbox');
        const returnDateCheckbox = screen.getByTestId('return-date-checkbox');
        // Check both checkboxes are checked
        expect(lendingDateCheckbox).toBeChecked();
        expect(returnDateCheckbox).toBeChecked();
        // Click on both checkboxes and check they are unchecked
        user.click(lendingDateCheckbox);
        waitFor(() => {
            expect(lendingDateCheckbox).not.toBeChecked();
        });
        user.click(returnDateCheckbox);
        waitFor(() => {
            expect(returnDateCheckbox).not.toBeChecked();
        });
    }),

    // Deselect requirements checkboxes
    it("Successfully deselects requirement checkboxes", () => {
        const user = userEvent.setup();
        // Render component
        render(<RateExchangeForm user="user1" exchange={EXCHANGE_ONE_REQUIREMENT}
            addRating={mockAddRating} />);
        // Get requirement checkbox
        const requirementCheckbox = screen.getByTestId('requirement-checkbox');
        // Check checkbox is checked
        expect(requirementCheckbox).toBeChecked();
        // Click on checkbox and check it is unchecked
        user.click(requirementCheckbox);
        waitFor(() => {
            expect(requirementCheckbox).not.toBeChecked();
        });
    }),

    // Star rating Presence check
    it("Star rating presence check", () => {
        // Render component
        render(<RateExchangeForm user="user1" exchange={EXCHANGE_NO_REQUIREMENTS}
            addRating={mockAddRating} />);
        // Check for star rating input
        const errorMessage = screen.getByText("Star rating is required");
        expect(errorMessage).toBeInTheDocument();
    });

    // Input star rating
    it("Inputs a star rating correctly", () => {
        const user = userEvent.setup();
        // Render component
        render(<RateExchangeForm user="user1" exchange={EXCHANGE_NO_REQUIREMENTS}
            addRating={mockAddRating} />);
        // Check there are no filled stars
        const filledStars = screen.queryAllByTestId('filled-star');
        expect(filledStars).toHaveLength(0);
        // Click on 5th star
        const fifthStar = screen.queryAllByTestId('unfilled-star')[4];
        user.click(fifthStar);
        // Check all stars are filled
        waitFor(() => {
            const filledStars = screen.queryAllByTestId('filled-star');
            expect(filledStars).toHaveLength(5);
        });
    }),

    // Change star rating
    it("Changes star rating correctly", () => {
        const user = userEvent.setup();
        // Render component
        render(<RateExchangeForm user="user1" exchange={EXCHANGE_NO_REQUIREMENTS}
            addRating={mockAddRating} />);
        // Click on 5th star
        const fifthStar = screen.queryAllByTestId('unfilled-star')[4];
        user.click(fifthStar);
        waitFor(() => {
            const filledStars = screen.queryAllByTestId('filled-star');
            expect(filledStars).toHaveLength(5);
        });
        // Click on 2nd star
        const secondStar = screen.queryAllByTestId('filled-star')[1];
        user.click(secondStar);
        waitFor(() => {
            // Check correct number of stars filled/unfilled
            const filledStars = screen.queryAllByTestId('filled-star');
            expect(filledStars).toHaveLength(2);
            const unfilledStars = screen.queryAllByTestId('unfilled-star');
            expect(unfilledStars).toHaveLength(3);
        });
    })

    // Submission cancel
    it("Successfully cancels rating submission", () => {
        const user = userEvent.setup();
        // Render component
        render(<RateExchangeForm user="user1" exchange={EXCHANGE_NO_REQUIREMENTS}
            addRating={mockAddRating} />);
        // Add star rating
        const fifthStar = screen.queryAllByTestId('unfilled-star')[4];
        user.click(fifthStar);
        waitFor(() => {
            const filledStars = screen.queryAllByTestId('filled-star');
            expect(filledStars).toHaveLength(5);
        });
        // Click on confirm button
        const confirmButton = screen.getByTestId('confirm-button');
        user.click(confirmButton);
        const dialog = screen.getByTestId('confirm-dialog');
        const cancelButton = screen.getByTestId('cancel-button');
        waitFor(() => {
            // Check for visible dialog and cancel button
            expect(dialog).toBeVisible();
            expect(cancelButton).toBeVisible();
        });
        // Click on cancel button
        user.click(cancelButton);
        waitFor(() => {
            // Check for invisible dialog
            expect(dialog).not.toBeVisible();
            // Check request not sent
            expect(mockAddRating).not.toHaveBeenCalled();
        });
    }),

    // Rating submission
    it("Submits a rating correctly", () => {
        const user = userEvent.setup();
        // Render component
        render(<RateExchangeForm user="user1" exchange={EXCHANGE_MULTIPLE_REQUIREMENTS}
            addRating={mockAddRating} />);
        // Add star rating
        const fifthStar = screen.queryAllByTestId('unfilled-star')[4];
        user.click(fifthStar);
        waitFor(() => {
            const filledStars = screen.queryAllByTestId('filled-star');
            expect(filledStars).toHaveLength(5);
        });
        // Click on return date checkbox
        const returnDateCheckbox = screen.getByTestId('return-date-checkbox');
        user.click(returnDateCheckbox);
        waitFor(() => {
            expect(returnDateCheckbox).not.toBeChecked();
        });
        // Click on second requirement checkbox
        const secondRequirementCheckbox = screen.queryAllByTestId('requirement-checkbox')[1];
        user.click(secondRequirementCheckbox);
        waitFor(() => {
            expect(secondRequirementCheckbox).not.toBeChecked();
        });
        // Add comment
        const commentInput = screen.getByPlaceholderText('Enter a comment');
        user.type(commentInput, 'Test comment');
        waitFor(() => {
            expect(commentInput).toHaveValue('Test comment');
        });
        // Click on confirm button
        const confirmButton = screen.getByTestId('confirm-button');
        user.click(confirmButton);
        const confirmDialog = screen.getByTestId('confirm-dialog-button');
        waitFor(() => {
            // Check confirm button visible
            expect(confirmDialog).toBeVisible();
        });
        // Click on confirm button in dialog
        user.click(confirmDialog);
        waitFor(() => {
            // Check that request is sent
            expect(mockAddRating).toHaveBeenCalledWith("user1", 1, RATING);
        });
    })

})