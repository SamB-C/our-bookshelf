'use client';

import { BookList } from "@/app/shared_components";
import React, { useEffect, useState } from "react";
import { Recommendations, getRecommendationType } from "./requests";

// Define text to explain recommendations
const explaination = `This page shows recommendations based off of the groups in your
library. Recommendations are displayed for each group, and are based off of other user's
groups that share the most books with that group.`

// Define RecommedationsList's props
interface RecommendationsListProps {
    user: string,
    getRecommendations: getRecommendationType;
};


/**
 * Displays a list of recommendations based on the groups from the user's library.
 * @param user Username of logged in user
 * @param getRecommendations Function that returns a list of recommendations based on the user's library
 * @returns A react component
 */
export const RecommendationsList: React.FC<RecommendationsListProps> = ({ user, getRecommendations }) => {

    const [recommendations, setRecommendations] = useState<Recommendations>([]);

    useEffect(() => {
        getRecommendations(user)
            .then((res) => {
                if (typeof res === 'string') {
                    console.error(res);
                } else {
                    setRecommendations(res);
                }
            });
    }, []);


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
            <p>{explaination}</p>
            {content}
        </div>
    )
};
