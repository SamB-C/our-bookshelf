/**
 * @jest-environment jsdom
 */

// Import component
import { VariableExchangeDetailsDisplay } from '@/app/(exchanges)/view-terms-of-exchange/components';

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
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
const REQUIREMENT_3 = {
    id: 3,
    requirement: 'requirement 3'
};
const EXAMPLE_USERS = {
    lending: 'user2',
    borrowing: 'user1'
};
const EXCHANGE_NO_REQUIREMENTS = {
    state: 'current',
    exchangeId: 1,
    book: EXAMPLE_BOOK,
    users: EXAMPLE_USERS,
    confirmed: {
        lender: true,
        borrower: true
    },
    requirements: [],
    startDate: '3000-01-01',
    endDate: '3000-01-02'
};
const EXCHANGE_ONE_REQUIREMENT = {
    ...EXCHANGE_NO_REQUIREMENTS,
    requirements: [REQUIREMENT_1]
};
const EXCHANGE_MULTIPLE_REQUIREMENTS = {
    ...EXCHANGE_NO_REQUIREMENTS,
    requirements: [
        REQUIREMENT_1,
        REQUIREMENT_2,
        REQUIREMENT_3
    ]
};
// Mock getExchange function
const mockGetExchange = jest.fn();

// Test the TermsInputForm component
describe("TermsInputForm Component Tests", () => {
    // Correct render
    it("Renders the correct content", () => {
        // Set mock function to return one requirements
        mockGetExchange.mockReturnValueOnce(EXCHANGE_ONE_REQUIREMENT);
        // Render component
        render(<VariableExchangeDetailsDisplay
                user={'user1'}
                exchangeId={1}
                getExchange={mockGetExchange}/>);
        // Check for start date
        const startDateText = screen.getByText('Lending Date:');
        expect(startDateText).toBeInTheDocument();
        const startDate = screen.getByText(EXCHANGE_ONE_REQUIREMENT.startDate);
        expect(startDate).toBeInTheDocument();
        // Check for end date
        const endDateText = screen.getByText('Return Date:');
        expect(endDateText).toBeInTheDocument();
        const endDate = screen.getByText(EXCHANGE_ONE_REQUIREMENT.endDate);
        expect(endDate).toBeInTheDocument();
        // Check for specific requirement
        const requirementText = screen.getByText("Specific Requirements:");
        expect(requirementText).toBeInTheDocument();
        const requirement = screen.getByText(REQUIREMENT_1.requirement);
        expect(requirement).toBeInTheDocument();
    }),

    // Render no requirements
    it("Renders error message when no requirements", () => {
        // Set mock function to return no requirements
        mockGetExchange.mockReturnValueOnce(EXCHANGE_NO_REQUIREMENTS);
        // Render component
        render(<VariableExchangeDetailsDisplay
            user={'user1'}
            exchangeId={1}
            getExchange={mockGetExchange}/>);
        // Check for error message
        const errorMessage = screen.getByText("No specific requirements");
        expect(errorMessage).toBeInTheDocument();
    }),

    // Render multiple requirements
    it("Renders multiple requirements", () => {
        // Set mock function to return multiple requirements
        mockGetExchange.mockReturnValueOnce(EXCHANGE_MULTIPLE_REQUIREMENTS);
        // Render component
        render(<VariableExchangeDetailsDisplay
            user={'user1'}
            exchangeId={1}
            getExchange={mockGetExchange}/>);
        // Check for multiple requirements
        EXCHANGE_MULTIPLE_REQUIREMENTS.requirements.forEach(requirement => {
            const requirementText = screen.getByText(requirement.requirement);
            expect(requirementText).toBeInTheDocument();
        });
    })
});