import { Metadata } from "next";
import React from "react";
import { ChangeEmail, ChangeLocation, ChangePassword, ChangeUsername } from "./components";
import { changeEmail, changeLocation, changePassword, changeUsername } from "./requests";

// Define title and description of page
export const metadata: Metadata = {
    title: "Change Account Details | Our Bookshelf",
    description: "Change your details",
};

/**
 * Page content when displaying account page for the logged in user
 */
const PageComponent: React.FC<{user: string}> = ({ user }) => {
    return (
        <div>
            <h1>
                {user} Account Details
            </h1>
            <ChangeUsername user={user} changeUsername={changeUsername}/>
            <ChangeEmail user={user} changeEmail={changeEmail}/>
            <ChangeLocation user={user} changeLocation={changeLocation}/>
            <ChangePassword user={user} changePassword={changePassword}/>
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