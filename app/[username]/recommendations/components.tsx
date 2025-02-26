'use client';

import { BookList } from "@/app/shared_components";
import { BookType } from "@/app/types";
import React from "react";


// Define RecommedationsList's props
interface RecommendationsListProps {
    user: string,
    getRecommendations: (user: string) => Array<{
        group: string,
        books: Array<BookType>
    }>
};


/**
 * Displays a list of recommendations based on the groups from the user's library.
 * @param user Username of logged in user
 * @param getRecommendations Function that returns a list of recommendations based on the user's library
 * @returns A react component
 */
export const RecommendationsList: React.FC<RecommendationsListProps> = ({ user, getRecommendations }) => {
    const recommendations = getRecommendations(user);
    const content = recommendations.map((recommendation, index) => {
        return (
            <div key={index}>
                <h3>Based Off <i>{recommendation.group}</i></h3>
                <BookList books={recommendation.books} />
            </div>
        )
    });
    
    return (
        <div id="RecommendationsList" data-testid="recommendations-list">
            <h1>Recommendations</h1>
            {content}
        </div>
    )
};
