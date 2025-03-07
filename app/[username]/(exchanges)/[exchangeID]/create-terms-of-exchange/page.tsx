import { Metadata } from "next";
import React from "react";
import { getExchange } from "../../requests";
import { TermsInputForm } from "./components";
import styles from './page.module.css';
import { addRequirement, agreeToExchange, changeEndDate, changeStartDate, deletePendingExchange, deleteRequirement } from "./requests";

// Define title and description of page
export const metadata: Metadata = {
    title: "Create Terms of Exchange | Our Bookshelf",
    description: "Agree on the details about how this exchange should work.",
};


const PageComponent: React.FC<{user: string, exchangeID: number}> = ({ user, exchangeID }) => {
    return (
        <div className={styles.grid}>
            <h1>Create Terms of Exchange</h1>
            <TermsInputForm 
                user={user}
                exchangeId={exchangeID}
                getExchange={getExchange}
                changeStartDate={changeStartDate}
                changeEndDate={changeEndDate}
                addRequirement={addRequirement}
                deleteRequirement={deleteRequirement}
                deleteExchange={deletePendingExchange}
                agreeToExchange={agreeToExchange}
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