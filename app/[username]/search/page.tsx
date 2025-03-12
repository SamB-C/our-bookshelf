import { Metadata } from "next";
import React from "react";
import { Search } from "./components";
import { getSearchResults } from "./requests";

// Define title and description of page
export const metadata: Metadata = {
    title: "Search | Our Bookshelf",
    description: "Search for a book.",
};

const explanation = `Use this page to search for a book to borrow. To get search results
add a title to the search bar, and add tags to filter by, then click search. Results with 
the same location as you appear first.`

const PageComponent: React.FC<{user: string}> = ({ user }) => {
    return (
        <div>
            <h1>Search for Book</h1>
            <p>{explanation}</p>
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