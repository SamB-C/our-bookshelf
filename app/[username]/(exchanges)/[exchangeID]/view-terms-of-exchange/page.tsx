import { Metadata } from "next";
import React from "react";
import { getExchange } from "../../requests";
import { VariableExchangeDetailsDisplay } from "./components";

// Define title and description of page
export const metadata: Metadata = {
    title: "View Terms of Exchange | Our Bookshelf",
    description: "View the details about a current exchange",
};


const PageComponent: React.FC<{user: string, exchangeID: number}> = ({ user, exchangeID }) => {
    return (
        <div>
            <h1>Terms of Exchange</h1>
            <VariableExchangeDetailsDisplay 
                user={user}
                exchangeId={exchangeID}
                getExchange={getExchange}
            />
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