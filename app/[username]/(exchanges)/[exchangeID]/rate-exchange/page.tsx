import { Metadata } from "next";
import React from "react";
import { getExchange } from "../../requests";
import { RateExchangeForm } from "./components";
import styles from './page.module.css';
import { addRating } from "./requests";

// Define title and description of page
export const metadata: Metadata = {
    title: "Rate Exchange | Our Bookshelf",
    description: "Rate how the exchange went",
};

const pageExplanation = `Fill in the form below to create a rating for the other user in this exchange. Your rating will
be anonymous, and will be visible on the account page of the user you are rating. Please be as accurate as possible as these
ratings may influence this user's future interactions on the website.`;

const PageComponent: React.FC<{user: string, exchangeID: number}> = async ({ user, exchangeID }) => {
    const exchange = await getExchange(user, exchangeID);
    if (typeof exchange === 'string') {
        console.error(exchange);
        return
    }
    return (
        <div className={styles.grid}>
            <h1>Rate Exchange</h1>
            <p className={styles.explanation}>{pageExplanation}</p>
            <div>
                <RateExchangeForm 
                    user={user}
                    exchange={exchange}
                    addRating={addRating}
                />
            </div>
        </div>
    )
}


export default async function Page({
    params,
}: {
    params: Promise<{ username: string, exchangeID: string }>
}) {
    // Get user and exchangeID
    const username = (await params).username;
    const exchangeID = (await params).exchangeID;

    return (
        <PageComponent user={username} exchangeID={Number(exchangeID)}/>
    )
};