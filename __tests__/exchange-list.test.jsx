/**
 * @jest-environment jsdom
 */

// Import component
import { ExchangeList } from "@/app/(exchanges)/current-exchanges/components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import { describe } from "node:test";

// Test data
const USER = 'user1';
const EXCHANGE = {
    state: "pending",
    exchangeId: 1,
    book: {
        bookId: 1,
        title: "Title",
        author: "Author",
        tags: [],
        location: "Location"
    },
    users: {
        lending: 'user2',
        borrowing: USER
    },
    confirmed: {
        lender: false,
        borrower: false
    },
    requirements: [],
    startDate: '00/00/0000',
    endDate: '00/00/0000',
}
const NO_EXCHANGE = [];
const ONE_EXCHANGE = [EXCHANGE];
const THREE_EXCHANGES = [EXCHANGE, EXCHANGE, EXCHANGE];


// Test the ExchangeList component
describe("ExchangeList Component Tests", () => {
    // Render no exchange
    it("Renders error message for no exchanges", () => {
        // Render component
        render(<ExchangeList exchanges={NO_EXCHANGE} user={USER} deleteExchange={() => {}}/>);
        // Check if error message is rendered
        const errorMessage = screen.getByText("No exchanges to display");
        expect(errorMessage).toBeInTheDocument();
    }),

    // Render one exchange
    it("Renders one exchange correctly", () => {
        // Render component
        render(<ExchangeList exchanges={ONE_EXCHANGE} user={USER} deleteExchange={() => {}}/>);
        // Check if exchange is rendered
        const exchange = screen.getByTestId("exchange");
        expect(exchange).toBeInTheDocument();
    }),

    // Render three exchanges
    it("Renders multiple exchanges correctly", () => {
        // Render component
        render(<ExchangeList exchanges={THREE_EXCHANGES} user={USER} deleteExchange={() => {}}/>);
        // Check if exchanges are rendered
        const exchanges = screen.getAllByTestId("exchange");
        expect(exchanges).toHaveLength(3);
    })
})