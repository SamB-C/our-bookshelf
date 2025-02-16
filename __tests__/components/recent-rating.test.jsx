/**
 * @jest-environment jsdom
 */

// Import component
import { RecentRating } from '@/app/(accounts)/account-page/components';

// Import testing functions
import '@testing-library/jest-dom';
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from '@testing-library/user-event';
import { describe } from "node:test";

// Test data
const NO_REQUIREMENTS = {
    starRating: 0,
    specificRequirements: [],
    comment: "This is a comment"
};
const NO_COMMENT = {
    starRating: 0,
    specificRequirements: [
        {
            requirement: "Requirement 1",
            met: true
        }
    ],
    comment: ""
};
const PASSED_REQUIREMENT = {
    starRating: 0,
    specificRequirements: [
        {
            requirement: "Requirement 1",
            met: true
        }
    ],
    comment: "This is a comment"
};
const FAILED_REQUIREMENT = {
    starRating: 0,
    specificRequirements: [
        {
            requirement: "Requirement 1",
            met: false
        }
    ],
    comment: "This is a comment"
};
const MULTIPLE_REQUIREMENTS = {
    starRating: 0,
    specificRequirements: [
        {
            requirement: "Requirement 1",
            met: true
        },
        {
            requirement: "Requirement 2",
            met: false
        }
    ],
    comment: "This is a comment"
};


// Test the RecentRating component
describe("RecentRating Component Tests", () => {
    // Compact view
    it("Renders the compact view correctly", () => {
        // Render the component
        render(<RecentRating recentRating={PASSED_REQUIREMENT} />);
        // Check if the rating header is rendered
        const ratingHeader = screen.getByText("Rating:");
        expect(ratingHeader).toBeInTheDocument();
        // Check if the star rating component is rendered
        const starRating = screen.getByTestId("star-rating");
        expect(starRating).toBeInTheDocument();
        // Check if the expand text is rendered
        const expandText = screen.getByText("Expand v");
        expect(expandText).toBeInTheDocument();
    }),

    // Expanded view
    it("Renders the expanded view correctly", () => {
        const user = userEvent.setup();
        // Render component
        render(<RecentRating recentRating={PASSED_REQUIREMENT} />);
        // Click the expand button
        const expandButton = screen.getByText("Expand v");
        user.click(expandButton);
        waitFor(() => {
            // Check if container of the expanded view is visible
            const expandedView = screen.getByTestId("expanded-view");
            expect(expandedView).toBeVisible();
            // Check that the text has changed to compact
            const compactText = screen.getByText("Compact ^");
            expect(compactText).toBeInTheDocument();
            // Check if the text expand is no longer visible
            const expandText = screen.queryByText("Expand v");
            expect(expandText).toBe(null);
        })
    }),

    // Recompacted view
    it("Recompacts the view correctly", () => {
        const user = userEvent.setup();
        // Render component
        render(<RecentRating recentRating={PASSED_REQUIREMENT} />);
        // Expand the component
        const expandButton = screen.getByText("Expand v");
        user.click(expandButton);
        waitFor(() => {
            const compactButton = screen.getByText("Compact ^");
            expect(compactButton).toBeInTheDocument();
            // Compact the component
            user.click(compactButton);
        });
        waitFor(() => {
            // Check if container of expanded view is no longer visible
            const expandedView = screen.getByTestId("expanded-view");
            expect(expandedView).not.toBeVisible();
            // Check that the text has changed to expand
            const expandText = screen.getByText("Expand v");
            expect(expandText).toBeInTheDocument();
            // Check the text compact no longer exists
            const compactText = screen.queryByText("Compact ^");
            expect(compactText).toBe(null);
        });
    }),

    // Passed Requirement
    it("Renders the correct content when a requirement is passed", () => {
        const user = userEvent.setup();
        // Render component
        render(<RecentRating recentRating={PASSED_REQUIREMENT} />);
        // Expand the component
        const expandButton = screen.getByText("Expand v");
        user.click(expandButton);
        waitFor(() => {
            // Check if expanded content is visible
            const expandedView = screen.getByTestId("expanded-view");
            expect(expandedView).toBeVisible();
            // Get Specific Requirements Header
            const requirementsHeader = screen.getByText("Specific Requirements");
            expect(requirementsHeader).toHaveRole('heading');
            // Get Met heading
            const metHeader = screen.getByText("Met");
            expect(metHeader).toHaveRole('heading');
            // Check if the requirement is rendered
            const requirement = screen.getByText("Requirement 1");
            expect(requirement).toBeInTheDocument();
            // Check if the check box is rendered
            const checkBox = screen.getByTestId("requirement-check");
            expect(checkBox).toBeInTheDocument();
            // Check if the comment header is rendered
            const commentHeader = screen.getByText("Comment");
            expect(commentHeader).toHaveRole('heading');
            // Check if the comment is rendered
            const comment = screen.getByText("This is a comment");
            expect(comment).toBeInTheDocument();
        });
    }),

    // No requirements
    it("Renders the correct content when there are no requirements", () => {
        const user = userEvent.setup();
        // Render component
        render(<RecentRating recentRating={NO_REQUIREMENTS} />);
        // Expand the component
        const expandButton = screen.getByText("Expand v");
        user.click(expandButton);
        waitFor(() => {
            // Get No Requirements Text
            const requirementsText = screen.getByText("No specific requirements");
            expect(requirementsText).toBeInTheDocument();
        })
    }),

    // No comment
    it("Renders the correct content when there is no comment", () => {
        const user = userEvent.setup();
        // Render component
        render(<RecentRating recentRating={NO_COMMENT} />);
        // Expand the component
        const expandButton = screen.getByText("Expand v");
        user.click(expandButton);
        waitFor(() => {
            // Get No Comment Text
            const commentText = screen.getByText("No comment made");
            expect(commentText).toBeInTheDocument();
        });
    }),

    // Failed Requirement
    it("Renders the correct content when a requirement is failed", () => {
        const user = userEvent.setup();
        // Render component
        render(<RecentRating recentRating={FAILED_REQUIREMENT} />);
        // Expand the component
        const expandButton = screen.getByText("Expand v");
        user.click(expandButton);
        waitFor(() => {
            // Check if the requirement is rendered
            const requirement = screen.getByText("Requirement 1");
            expect(requirement).toBeInTheDocument();
            // Check if the cross is rendered
            const cross = screen.getByTestId("requirement-cross");
            expect(cross).toBeInTheDocument();
        })
    }),

    // Multiple Requirements
    it("Renders the correct content when there are multiple requirements", () => {
        const user = userEvent.setup();
        // Render component
        render(<RecentRating recentRating={MULTIPLE_REQUIREMENTS} />);
        // Expand the component
        const expandButton = screen.getByText("Expand v");
        user.click(expandButton);
        waitFor(() => {
            // Check if the first requirement is rendered
            const requirement1 = screen.getByText("Requirement 1");
            expect(requirement1).toBeInTheDocument();
            // Check if the check is rendered
            const check = screen.getByTestId("requirement-check");
            expect(check).toBeInTheDocument();
            // Check if the second requirement is rendered
            const requirement2 = screen.getByText("Requirement 2");
            expect(requirement2).toBeInTheDocument();
            // Check if the cross is rendered
            const cross = screen.getByTestId("requirement-cross");
            expect(cross).toBeInTheDocument();
        });
    })
});