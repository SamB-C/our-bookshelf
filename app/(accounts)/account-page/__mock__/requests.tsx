// Mock functions for Account page request

// Define test data
const PAST_RATING_OBJECT_1_RATING = {
    overallRating: 5,
    pastRatings: [
        {
            starRating: 5,
            specficRequirements: [
                {
                    requirement: "Requirement 1",
                    met: true
                }
            ],
            comment: 'No comment'
        }
    ]
};

/**
 * Mock function for getCombinedRatingHistory request.
 * @returns A past rating object for both borrowing and lending
 */
export const getCombinedRatingHistory = () => {
    return [
        {
            role: "Borrowing",
            ratings: PAST_RATING_OBJECT_1_RATING
        },
        {
            role: "Lending",
            ratings: PAST_RATING_OBJECT_1_RATING
        }
    ]
}

/**
 * Mock function for getLocation request.
 * @returns 'England'
 */
export const getLocation = () => {
    return 'England'
}