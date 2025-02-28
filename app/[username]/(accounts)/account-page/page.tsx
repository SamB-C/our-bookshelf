import { Metadata } from "next";
import React from "react";
import { AccountDetailsLink, CombinedRatingsDisplay } from "./components";
import styles from './page.module.css';
import { getCombinedRatings } from "./requests";

// Define title and description of page
export const metadata: Metadata = {
    title: "Account Page | Our Bookshelf",
    description: "View your ratings made about you",
};

const PageComponent: React.FC<{user: string}> = ({ user }) => {
    return (
        <div className={styles.grid}>
            <h1 className={styles.title}>{user}</h1>
            <div className={styles.link}>
                <AccountDetailsLink />
            </div>
            <div className={styles.data}>
                <CombinedRatingsDisplay getData={getCombinedRatings} user={user}/>
            </div>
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