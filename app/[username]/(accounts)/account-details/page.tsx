import { Metadata } from "next";
import React from "react";
import { ChangeEmail, ChangeLocation, ChangePassword, ChangeUsername } from "./components";
import styles from './page.module.css';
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
        <div className={styles.grid}>
            <h1 className={styles.header}>
                {user} Account Details
            </h1>
            <div className={styles.changeUsername}>
                <ChangeUsername user={user} changeUsername={changeUsername}/>
            </div>
            <div className={styles.changeEmail}>
                <ChangeEmail user={user} changeEmail={changeEmail}/>
            </div>
            <div className={styles.changeLocation}>
                <ChangeLocation user={user} changeLocation={changeLocation}/>
            </div>
            <div className={styles.changePassword}>
                <ChangePassword user={user} changePassword={changePassword}/>
            </div>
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