/**
 * @jest-environment jsdom
 */

// Import component
import { FixedExchangeDetailsDisplay } from "@/app/(exchanges)/shared_components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Test data
const LOGGED_IN_USER = "user1";
const OTHER_USER = "user2";
const createExchangeObject = (tags) => {
    return {
        state: 'pending',
        exchangeId: tags.length,
        book: {
            bookId: 1,
            title: 'Title',
            author: 'Author',
            tags: tags,
            location: 'Location'
        },
        users: {
            lending: OTHER_USER,
            borrowing: LOGGED_IN_USER
        },
        confirmed: {
            lender: false,
            borrower: false
        },
        requirements: [],
        startDate: '00/00/0000',
        endDate: '00/00/0000'
    }
};
const PENDING_EXCHANGE_NO_TAGS = createExchangeObject([]);
const PENDING_EXCHANGE_ONE_TAG = createExchangeObject(['tag1']);
const PENDING_EXCHANGE_MULTIPLE_TAGS = createExchangeObject(['tag1', 'tag2', 'tag3']);
// Set up mock request function
const mockGetExchange = jest.fn((user, otherUser, exchangeId) => {
    switch (exchangeId) {
        case 0:
            return PENDING_EXCHANGE_NO_TAGS;
        case 1:
            return PENDING_EXCHANGE_ONE_TAG;
        case 3:
            return PENDING_EXCHANGE_MULTIPLE_TAGS;
    }
})

// Helper function to test for headings
const testHeading = (headingText) => {
    const heading = screen.getByText(headingText);
    expect(heading).toHaveRole("heading");
}

// Test the FixedExchangeDetailsDisplay component
describe("FixedExchangeDetailsDisplay Component Tests", () => {
    // Render no tags
    it("Renders correctly", () => {
        // Render component
        render(<FixedExchangeDetailsDisplay user={LOGGED_IN_USER} otherUser={OTHER_USER} 
            exchangeId={0} getExchange={mockGetExchange} />);
        // Check if headings are rendered
        testHeading("Title");
        testHeading("Lent to:")
        testHeading("From:");
        const user = screen.getByText(LOGGED_IN_USER);
        expect(user).toBeInTheDocument();
        const otherUser = screen.getByText(OTHER_USER);
        expect(otherUser).toBeInTheDocument();
        // Check if banners rendered
        const banners = screen.getAllByTestId("banner");
        expect(banners).toHaveLength(2);
        expect(banners[0]).toHaveClass("yellow-banner");
        expect(banners[1]).toHaveClass("purple-banner");
        // Test that two UsernameLink components are rendered
        const usernameLinks = screen.getAllByTestId("username-link");
        expect(usernameLinks).toHaveLength(2);
        // Check that no tags are rendered
        const tags = screen.queryAllByText(/tag/);
        expect(tags).toHaveLength(0);
    }),

    // Render one tag
    it("Renders correctly with one tag", () => {
        // Render component
        render(<FixedExchangeDetailsDisplay user={LOGGED_IN_USER} otherUser={OTHER_USER} 
            exchangeId={1} getExchange={mockGetExchange} />);
        // Check if a tag is rendered
        const tags = screen.getAllByText(/tag/);
        expect(tags).toHaveLength(1);
    }),

    // Render multiple tags
    it("Renders correctly with multiple tags", () => {
        // Render component
        render(<FixedExchangeDetailsDisplay user={LOGGED_IN_USER} otherUser={OTHER_USER} 
            exchangeId={3} getExchange={mockGetExchange} />);
        // Check if multiple tags are rendered
        const tags = screen.getAllByText(/tag/);
        expect(tags).toHaveLength(3);
    });
})