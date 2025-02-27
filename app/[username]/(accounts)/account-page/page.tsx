import { Metadata } from "next";
import React from "react";
import { AccountDetailsLink, CombinedRatingsDisplay } from "./components";
import { getCombinedRatings } from "./requests";

// Define title and description of page
export const metadata: Metadata = {
    title: "Account Page | Our Bookshelf",
    description: "View your ratings made about you",
};

const PageComponent: React.FC<{user: string}> = ({ user }) => {
    return (
        <div>
            <h1>{user}</h1>
            <AccountDetailsLink />
            <CombinedRatingsDisplay getData={getCombinedRatings} user={user}/>
        </div>
    )
}

export default async function Page({
    params,
}: {
    params: Promise<{ username: string }>
}) {
    const username = (await params).username
    return (
      <PageComponent user={username}/>
    )
};