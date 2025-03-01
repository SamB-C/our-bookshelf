import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import React from "react";
import { AccountDetailsLink, AccountPageBooksDisplay, CombinedRatingsDisplay, CurrentExchangeLink, LocationDisplay } from "./components";
import styles from './page.module.css';
import { createExchange, getBooks, getCombinedRatings, getLocation } from "./requests";

// Define title and description of page
export const metadata: Metadata = {
    title: "Account Page | Our Bookshelf",
    description: "View the details about a user",
};

/**
 * Page content when displaying account page for the logged in user
 */
const UserAccountPageComponent: React.FC<{user: string}> = ({ user }) => {
    return (
        <div className={styles.grid}>
            <h1 className={styles.title}>{user}</h1>
            <div className={styles.link}>
                <AccountDetailsLink user={user}/>
            </div>
            <div className={styles.data}>
                <CombinedRatingsDisplay getData={getCombinedRatings} user={user}/>
            </div>
        </div>
    )
}

/**
 * Page content when displaying account page for the a user
 * other than the logged in user.
 */
const OtherUserAccountPageComponent: React.FC<{
    user: string,
    otherUser: string
}> = ({ user, otherUser }) => {
    return (
        <div>
            <div className={styles.grid2}>
            <h1>{otherUser}</h1>
                <div className={styles.link2}>
                    <CurrentExchangeLink user={user} otherUser={otherUser} />
                </div>
            </div>
            <div>
                <LocationDisplay userToGetLocation={otherUser} getLocation={getLocation}/>
            </div>
            <div>
                <h2>Books:</h2>
                <AccountPageBooksDisplay 
                    user={user} 
                    otherUser={otherUser} 
                    createExchange={createExchange}
                    getBooks={getBooks}
                />
            </div>
            <div>
                <CombinedRatingsDisplay getData={getCombinedRatings} user={otherUser}/>
            </div>
        </div>
    )
}

export default async function Page({
    params,
}: {
    params: Promise<{ username: string }>
}) {
    // Get cookie
    const cookie = (await cookies()).get('username')
    // If cookie undefined, no user is logged in
    if (cookie === undefined) {
        redirect('/');
    }
    // Get other user
    const otherUser = (await params).username

    // If cookie matches URL user, display account page for logged in user.
    if (cookie.value === otherUser) {
        return (
          <UserAccountPageComponent user={cookie.value}/>
        )
    }

    // Cookie doesn't match URL user, so display account page of other user.
    return (
        <OtherUserAccountPageComponent 
            user={cookie.value}
            otherUser={otherUser}
        />
    )
};