/**
 * @jest-environment jsdom
 */

// Import component
import { Exchange } from "@/app/shared_components";

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe } from "node:test";

// Test data
const LOGGED_IN_USER = "user1";
const BOOK_OBJECT = {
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
}
const REQUIREMENT_3 = {
    id: 3,
    requirement: "requirement 3"
}
// Extra objects used to shorten the length of the test data deifitions
const BORROWING_USER_OBJECT = {
    lending: "user2",
    borrowing: LOGGED_IN_USER
};
const LENDING_USER_OBJECT = {
    lending: LOGGED_IN_USER,
    borrowing: "user2"
};
const BOTH_USERS_CONFIRMED = {
    lender: true,
    borrower: true
};
const TEST_EXCHANGE_CONSTANTS = {
    exchangeId: 1,
    book: BOOK_OBJECT,
    startDate: '00/00/0000',
    endDate: '00/00/0000',
};
// Actual test data that will be used as props
const PENDING_EXCHANGE_BORROWING = {
    ...TEST_EXCHANGE_CONSTANTS,
    state: "pending",
    users: BORROWING_USER_OBJECT,
    confirmed: {
        lender: false,
        borrower: false
    },
    requirements: [REQUIREMENT_1]
};
const PENDING_EXCHANGE_LENDING = {
    ...TEST_EXCHANGE_CONSTANTS,
    state: "pending",
    users: LENDING_USER_OBJECT,
    confirmed: {
        lender: false,
        borrower: false
    },
    requirements: [REQUIREMENT_1]
};
const CURRENT_EXCHANGE_BORROWING = {
    ...TEST_EXCHANGE_CONSTANTS,
    state: "current",
    users: BORROWING_USER_OBJECT,
    confirmed: BOTH_USERS_CONFIRMED,
    requirements: [REQUIREMENT_1]
};
const CURRENT_EXCHANGE_LENDING = {
    ...TEST_EXCHANGE_CONSTANTS,
    state: "current",
    users: LENDING_USER_OBJECT,
    confirmed: BOTH_USERS_CONFIRMED,
    requirements: [REQUIREMENT_1]
};
const COMPLETE_EXCHANGE_BORROWING = {
    ...TEST_EXCHANGE_CONSTANTS,
    state: "complete",
    users: BORROWING_USER_OBJECT,
    confirmed: BOTH_USERS_CONFIRMED,
    requirements: [REQUIREMENT_1]
};
const COMPLETE_EXCHANGE_LENDING = {
    ...TEST_EXCHANGE_CONSTANTS,
    state: "complete",
    users: LENDING_USER_OBJECT,
    confirmed: BOTH_USERS_CONFIRMED,
    requirements: [REQUIREMENT_1]
};
const CURRENT_EXCHANGE_NO_REQUIREMENTS = {
    ...TEST_EXCHANGE_CONSTANTS,
    state: "current",
    users: BORROWING_USER_OBJECT,
    confirmed: BOTH_USERS_CONFIRMED,
    requirements: []
};
const CURRENT_EXCHANGE_THREE_REQUIREMENTS = {
    ...TEST_EXCHANGE_CONSTANTS,
    state: "current",
    users: BORROWING_USER_OBJECT,
    confirmed: BOTH_USERS_CONFIRMED,
    requirements: [REQUIREMENT_1, REQUIREMENT_2, REQUIREMENT_3]
};

// Mock the delete exchange and delete content functions
const deleteExchange = jest.fn();
const deleteContent = jest.fn();

// The tests will be very repetitive as they test different combinations
// Below functions test certain aspects of the component
/**
 * Tests if banner with given class name is rendered
 * @param {"yellow-banner" | "purple-banner"} bannerClass Class name of the 
 * banner to test for
 * @returns void
 */
const testBanner = bannerClass => {
    const banner = screen.getByTestId("banner");
    expect(banner).toBeInTheDocument();
    expect(banner).toHaveClass(bannerClass);
}

/**
 * Tests that the leading text of "Borrowing From", "Lending To",
 * "Borrowed From" or "Lent To" is rendered
 * @param {"Borrowing From" | "Lending To" |
 * "Borrowed From" | "Lent To"} text Text to test for
 * @returns void
 */
const testLeadingText = text => {
    // Split text into "Borrowing" or "Lending" and "From" or "To"
    const leadingTextSplit = text.split(" ");
    // Check if "Borrowing" or "Lending" is rendered
    const borrowingOrLendingText = screen.getByText(leadingTextSplit[0]);
    expect(borrowingOrLendingText).toBeInTheDocument();
    // Check if "From" or "To" is rendered
    const fromOrToText = screen.getByText(leadingTextSplit[1]);
    expect(fromOrToText).toBeInTheDocument();
}

/**
 * Tests the the username link is rendered with text "user2"
 * @returns void
 */
const testUsernameLink = () => {
    const usernameLink = screen.getByTestId("username-link");
    expect(usernameLink).toBeInTheDocument();
    expect(usernameLink).toHaveTextContent("user2");
}

/**
 * Tests that the title "Title" is rendered
 * @returns void
 */
const testTitle = () => {
    const title = screen.getByText("Title");
    expect(title).toBeInTheDocument();
}

/**
 * Tests that the delete button is rendered
 */
const testDeleteButton = () => {
    const deleteButton = screen.getByTestId("delete-button");
    expect(deleteButton).toBeInTheDocument();
}

/**
 * Tests if a list of requirements are rendered
 * @param {Array<{id: number, requirement: string}>} requirements Requirements to 
 * test for
 * @returns void
 */
const testRequirements = requirements => {
    requirements.forEach(requirement => {
        const requirementItem = screen.getByText(requirement.requirement);
        expect(requirementItem).toBeInTheDocument();
    });
}

/**
 * Tests that end date is rendered as "00/00/0000"
 * And that text "End Date" is rendered
 * @returns void
 */
const testDate = () => {
    const endDate = screen.getByText("00/00/0000");
    expect(endDate).toBeInTheDocument();
    const endDateText = screen.getByText("End Date");
    expect(endDateText).toBeInTheDocument();
}

/**
 * Tests that the text "Rating Incomplete" is rendered
 * @returns void
 */
const testRatingIncompleteText = () => {
    const ratingIncompleteText = screen.getByText("Rating Incomplete");
    expect(ratingIncompleteText).toBeInTheDocument();
}

// Test the Exchange component
describe("Exchange Component Tests", () => {
    // Render pending exchange borrowing
    it("Can render a pending exchange from borrower perspective", () => {
        // Render component
        render(<Exchange exchange={PENDING_EXCHANGE_BORROWING} user={LOGGED_IN_USER}
            deleteContent={deleteContent} deleteExchange={deleteExchange}/>);
        // Check yellow banner renders
        testBanner("yellow-banner");
        // Check if "Borrowing From" is displayed
        testLeadingText("Borrowing From");
        // Check if UsernameLink component is rendered
        testUsernameLink();
        // Check if "Title" is displayed
        testTitle();
        // Check if delete button rendered
        testDeleteButton();
    }),

    // Render pending exchange lending
    it("Can render a pending exchange from lending perspective", () => {
        // Render component
        render(<Exchange exchange={PENDING_EXCHANGE_LENDING} user={LOGGED_IN_USER}
            deleteContent={deleteContent} deleteExchange={deleteExchange}/>);
        // Perform checks
        testBanner("purple-banner");
        testLeadingText("Lending To");
        testUsernameLink();
        testTitle();
        testDeleteButton();
    }),

    // Delete pending exchange
    it("Deletes a pending exchange correctly", () => {
        const user = userEvent.setup();
        // Render component
        render(<Exchange exchange={PENDING_EXCHANGE_BORROWING} user={LOGGED_IN_USER}
            deleteContent={deleteContent} deleteExchange={deleteExchange}/>);
        // Click delete button
        const deletionButton = screen.getByTestId("deletion-button");
        const confirmButton = screen.getByTestId("confirm-button");
        user.click(deletionButton);
        waitFor(() => {
            // Wait for confirmation button to appear
            expect(confirmButton).toBeVisible();
        });
        // Click confirm button
        user.click(confirmButton);
        waitFor(() => {
            // Check if deleteExchange function was called
            expect(deleteExchange).toHaveBeenCalled();
            // Check if deleteContent function was called
            expect(deleteContent).toHaveBeenCalled();
        });
    });

    // Render current exchange borrowing
    it("Can render a current exchange from borrower perspective", () => {
        // Render component
        render(<Exchange exchange={CURRENT_EXCHANGE_BORROWING} user={LOGGED_IN_USER}
            deleteContent={() => {}} deleteExchange={() => {}}/>);
        // Perform checks
        testBanner("yellow-banner");
        testLeadingText("Borrowing From");
        testUsernameLink();
        testTitle();
        testRequirements([REQUIREMENT_1]);
        testDate();
    }),

    // Render current exchange lending
    it("Can render a current exchange from lending perspective", () => {
        // Render component
        render(<Exchange exchange={CURRENT_EXCHANGE_LENDING} user={LOGGED_IN_USER}
            deleteContent={() => {}} deleteExchange={() => {}}/>);
        // Perform checks
        testBanner("purple-banner");
        testLeadingText("Lending To");
        testUsernameLink();
        testTitle();
        testRequirements([REQUIREMENT_1]);
        testDate();
    }),

    // Render current exchange no requirements
    it("Renders correct error message if no requirements given", () => {
        // Render component
        render(<Exchange exchange={CURRENT_EXCHANGE_NO_REQUIREMENTS} user={LOGGED_IN_USER}
            deleteContent={() => {}} deleteExchange={() => {}}/>);
        // Check for error text
        const errorText = screen.getByText("No Specific Requirements");
        expect(errorText).toBeInTheDocument();
    }),

    // Render current exchange three requirements
    it("Renders correct error message if no requirements given", () => {
        // Render component
        render(<Exchange exchange={CURRENT_EXCHANGE_THREE_REQUIREMENTS} user={LOGGED_IN_USER}
            deleteContent={() => {}} deleteExchange={() => {}}/>);
        // Check for the three requirements
        testRequirements([REQUIREMENT_1, REQUIREMENT_2, REQUIREMENT_3]);
    }),

    // Render complete exchange borrowing
    it("Can render a complete exchange from borrower perspective", () => {
        // Render component
        render(<Exchange exchange={COMPLETE_EXCHANGE_BORROWING} user={LOGGED_IN_USER}
            deleteContent={() => {}} deleteExchange={() => {}}/>);
        // Perform checks
        testBanner("yellow-banner");
        testTitle();
        testLeadingText("Borrowed From");
        testUsernameLink();
        testRatingIncompleteText();
    }),

    // Render complete exchange lending
    it("Can render a complete exchange from lending perspective", () => {
        // Render component
        render(<Exchange exchange={COMPLETE_EXCHANGE_LENDING} user={LOGGED_IN_USER}
            deleteContent={() => {}} deleteExchange={() => {}}/>);
        // Perform checks
        testBanner("purple-banner");
        testTitle();
        testLeadingText("Lent To");
        testUsernameLink();
        testRatingIncompleteText();
    })
})