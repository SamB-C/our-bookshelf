import { Metadata } from "next";
import React from "react";
import { RecommendationsList } from "./components";
import { getRecommendations } from "./requests";

// Define title and description of page
export const metadata: Metadata = {
    title: "Recommendations | Our Bookshelf",
    description: "Recommends your next book to read.",
};


/**
 * Page content when displaying account page for the logged in user
 */
const PageComponent: React.FC<{user: string}> = ({ user }) => {
    return (
        <div>
            <RecommendationsList 
                user={user}
                getRecommendations={getRecommendations}
            />
        </div>
    )
}


export default async function Page({
    params,
}: {
    params: Promise<{ username: string }>
}) {
    // Get user
    const username = (await params).username

    return (
        <PageComponent user={username}/>
    )
};