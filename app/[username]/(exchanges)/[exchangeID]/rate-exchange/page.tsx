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


const PageComponent: React.FC<{user: string, exchangeID: number}> = async ({ user, exchangeID }) => {
    const exchange = await getExchange(user, exchangeID);
    if (typeof exchange === 'string') {
        console.error(exchange);
        return
    }
    return (
        <div className={styles.grid}>
            <h1>Rate Exchange</h1>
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