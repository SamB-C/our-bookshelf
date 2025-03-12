import { Metadata } from "next";
import React from "react";
import { getExchange } from "../../requests";
import { VariableExchangeDetailsDisplay } from "./components";
import styles from './page.module.css';

// Define title and description of page
export const metadata: Metadata = {
    title: "View Terms of Exchange | Our Bookshelf",
    description: "View the details about a current exchange",
};

const pageExplanation = `This page shows the agreed upon details of the exchange. Once the Return Date has passed, the exchange
will become complete, and both users will rate the other user's adherence to these terms.`;

const PageComponent: React.FC<{user: string, exchangeID: number}> = ({ user, exchangeID }) => {
    return (
        <div className={styles.grid}>
            <h1>Terms of Exchange</h1>
            <p className={styles.explanation}>{pageExplanation}</p>
            <div className={styles.details}>
                <VariableExchangeDetailsDisplay 
                    user={user}
                    exchangeId={exchangeID}
                    getExchange={getExchange}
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