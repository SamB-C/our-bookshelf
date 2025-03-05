import { Metadata } from "next";
import React from "react";
import { Search } from "./components";
import { getSearchResults } from "./requests";

// Define title and description of page
export const metadata: Metadata = {
    title: "Search | Our Bookshelf",
    description: "Search for a book.",
};


const PageComponent: React.FC<{user: string}> = ({ user }) => {
    return (
        <div>
            <Search 
                user={user}
                getSearchResults={getSearchResults}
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