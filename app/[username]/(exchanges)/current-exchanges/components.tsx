'use client';

import { Exchange } from "@/app/shared_components";
import { ExchangeType } from "@/app/types";
// Imports
import { deletePendingExchangeType } from "@/app/[username]/(exchanges)/[exchangeID]/create-terms-of-exchange/requests";
import { getExchangesType } from "@/app/[username]/(exchanges)/current-exchanges/requests";
import { redirect } from "next/navigation";
import React, { useEffect, useState } from "react";

// Define text
const pendingText = `Pending exchanges are exchanges whose terms have not yet been finalised.
Click on one of these exchanges to alter the terms for that exchange.`;
const currentText = `Current exchanges are exchanges where both users have agreed on the terms.
Click on one of these exchanges to view the agreed upon terms of the exchange.`
const completeText = `Complete exchanges are exchanges that have finished, but where you haven't
yet made a rating. Click on one of these exchanges to rate the exchange.`

// Define ExchangeList's Props
interface ExchangeListProps {
    exchanges: ExchangeType[];
    user: string;
    deleteExchange: deletePendingExchangeType;
};

/**
 * Displays a list of exchanges. If there are no exchanges to display, displays the text
 * "No exchanges to display".
 * @param user - username of logged in user
 * @param exchanges - list of exchanges to display
 * @param deleteExchange - function to delete an exchange 
 * @returns A react component
 */
export const ExchangeList: React.FC<ExchangeListProps> = ({
    user,
    exchanges,
    deleteExchange
}) => {
    // Define the state of the component
    const [exchangeList, setExchangeList] = useState<Array<ExchangeType>>(exchanges);

    useEffect(() => {
        setExchangeList(exchanges);
    }, [exchanges])

    // Define the content to render
    //      If there are exchanges to display, map over them and render them
    //      Otherwise, display the error message
    const content = exchangeList.length > 0 ? exchangeList.map((exchangeToRender, index) => {
        // Define the delete functions
        const deleteContentFunction = () => {
            // Remove the exchange from state
            const remainingExchanges = exchangeList.filter(exchange => {
                return exchange.exchangeId !== exchangeToRender.exchangeId;
            });
            setExchangeList(remainingExchanges);
        };
        const deleteExchangeFunction = () => {
            // Call the deleteExchange function with these arguments
            deleteExchange(user, exchangeToRender.exchangeId);
        };
        return (
        <div key={index}>
            <Exchange user={user} exchange={exchangeToRender}
                        deleteContent={deleteContentFunction}
                        deleteRequest={deleteExchangeFunction} />
        </div>
        )
    }) : <p>No exchanges to display</p>;

    return (
        <div id="ExchangeList" data-testid="exchange-list">
            {content}
        </div>
    )
}


// Define Exchanges' props
interface ExchangesProps {
    user: string;
    otherUser: string | null;
    getExchanges: getExchangesType;
    deleteExchange: deletePendingExchangeType;
}

export interface ExchangesType {
    'pending': ExchangeType[];
    'current': ExchangeType[];
    'complete': ExchangeType[];
}

/**
 * Displays a list of exchanges that are in each of the three states: pending, current and complete.
 * @param user - username of logged in user
 * @param otherUser - username of optional second user. If this user is provided, only exchanges between
 * user and otherUser are displayed.
 * @param getExchanges - function to get all the exchanges to render
 * @param deleteExchange - function to delete an exchange
 * @returns A react component
 */
export const Exchanges: React.FC<ExchangesProps> = ({ user, otherUser, getExchanges, deleteExchange }) => {
    const [exchanges, setExchanges] = useState<ExchangesType>({"pending": [], "current": [], "complete": []});

    // On mount, get the exchanges
    useEffect(() => {
        getExchanges(user, otherUser)
            .then(res => {
                if (typeof res === 'string') {
                    redirect('/asdfas')
                } else {
                    setExchanges(res)
                }
            })
    }, []);
    
    return (
        <div id="Exchanges" data-testid="exchanges">
            <h2>Pending</h2>
            <p>{pendingText}</p>
            <ExchangeList user={user} exchanges={exchanges.pending} deleteExchange={deleteExchange} />
            <h2>Current</h2>
            <p>{currentText}</p>
            <ExchangeList user={user} exchanges={exchanges.current} deleteExchange={deleteExchange} />
            <h2>Complete</h2>
            <p>{completeText}</p>
            <ExchangeList user={user} exchanges={exchanges.complete} deleteExchange={deleteExchange} />
        </div>
    )
};