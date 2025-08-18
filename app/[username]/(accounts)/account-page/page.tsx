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

const userAccountPageDescription = `This is your account page. View your ratings below. To change your details
click the link in the top right.`
const myRatingsExplanation = `View all the ratings that have been made about you. These ratings are visible to all
other users and can be used to help decide whether or not you are trustworthy enough to borrow a book from them, or 
to borrow a book from.`;

/**
 * Page content when displaying account page for the logged in user
 */
const UserAccountPageComponent: React.FC<{user: string}> = ({ user }) => {
    return (
        <div className={styles.grid}>
            <p>{userAccountPageDescription}</p>
            <h1 className={styles.title}>{user}</h1>
            <div className={styles.link}>
                <AccountDetailsLink user={user}/>
            </div>
            <div className={styles.data}>
                <h1 className={styles.ratingsHeader}>Ratings</h1>
                <p>{myRatingsExplanation}</p>
                <CombinedRatingsDisplay getData={getCombinedRatings} user={user}/>
            </div>
        </div>
    )
}

const createExchangeDescription = `Below are all of the books that this user owns. To borrow a book 
from this list, click its corresponding "Create Exchange" button.`;
const ratingsExplanation = `View all the ratings that have been made about this user. Borrowing ratings are 
ratings made about a user after they borrowed a book, and lending ratings are those made about the user when
they lent a book.`;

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
                <p>This page dispalys information about {otherUser}.</p>
            </div>
            <div>
                <LocationDisplay userToGetLocation={otherUser} getLocation={getLocation}/>
            </div>
            <div>
                <h2>Books</h2>
                <p>{createExchangeDescription}</p>
                <AccountPageBooksDisplay 
                    user={user} 
                    otherUser={otherUser} 
                    createExchange={createExchange}
                    getBooks={getBooks}
                />
            </div>
            <div className={styles.data}>
                <h1 className={styles.ratingsHeader}>Ratings</h1>
                <p>{ratingsExplanation}</p>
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