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


const pageDescription = `Use the form below to agree on the terms upon which this exchange will be carried out.`;
const inputsDescription = `The Start Date is the date that the lender will send the book to the borrower, and the End Date
is the date that the book will be returned to the original user. Specific requirements can be used to specify exact details
for an exchange. This may include, but is not limited to, how the book should be transferred between borrower and lender, and
how the borrower should treat the book.`;
const ratingsWarning = `If any of these terms are not met, they can be reported when you rate the exchange upon completion.`;
const agreementExplanation = `The section titled "Confirmed" indicates which users have agreed to the current terms. As soon as 
both users have agreed, the exchange will become current. If any terms are changed, any user agreements become void, which is 
immediately reflected in said section.`

const PageComponent: React.FC<{user: string, exchangeID: number}> = ({ user, exchangeID }) => {
    return (
        <div className={styles.grid}>
            <h1>Create Terms of Exchange</h1>
            <div className={styles.explanation}>
                <p>{pageDescription}</p>
                <p>{inputsDescription}</p>
                <p>{ratingsWarning}</p>
                <p>{agreementExplanation}</p>
            </div>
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