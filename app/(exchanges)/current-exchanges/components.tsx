'use client';

import { Exchange } from "@/app/shared_components";
import { ExchangeType } from "@/app/types";
// Imports
import React, { useEffect, useState } from "react";

// Define ExchangeList's Props
interface ExchangeListProps {
    exchanges: ExchangeType[];
    user: string;
    deleteExchange: (
        exchangeId: number,
        user: string
    ) => void;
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
    const [exchangeList, setExchangeList] = useState(exchanges);

    // Define the content to render
    //      If there are exchanges to display, map over them and render them
    //      Otherwise, display the error message
    const content = exchangeList.length > 0 ? exchangeList.map((exchangeToRender, index) => {
        // Define the delete functions
        const deleteContentFunction = () => {
            // Remove the exchange from state
            setExchangeList(exchangeList.filter(exchange => {
                return exchange.exchangeId !== exchangeToRender.exchangeId;
            }));
        };
        const deleteExchangeFunction = () => {
            // Call the deleteExchange function with these arguments
            deleteExchange(exchangeToRender.exchangeId, user);
        };
        return (<Exchange user={user} exchange={exchangeToRender}
                    deleteContent={deleteContentFunction}
                    deleteRequest={deleteExchangeFunction} />)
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
    getExchanges: (user: string) => ExchangesType;
    deleteExchange: (exchangeId: number, user: string) => void;
}

export interface ExchangesType {
    'pending': ExchangeType[];
    'current': ExchangeType[];
    'complete': ExchangeType[];
}

/**
 * Displays a list of exchanges that are in each of the three states: pending, current and complete.
 * @param user - username of logged in user
 * @param getExchanges - function to get all the exchanges to render
 * @param deleteExchange - function to delete an exchange
 * @returns A react component
 */
export const Exchanges: React.FC<ExchangesProps> = ({ user, getExchanges, deleteExchange }) => {
    const [exchanges, setExchanges] = useState<ExchangesType>({"pending": [], "current": [], "complete": []});

    // On mount, get the exchanges
    useEffect(() => {
        setExchanges(getExchanges(user));
    }, []);
    
    return (
        <div id="Exchanges" data-testid="exchanges">
            <h2>Pending</h2>
            <ExchangeList user={user} exchanges={exchanges.pending} deleteExchange={deleteExchange} />
            <h2>Current</h2>
            <ExchangeList user={user} exchanges={exchanges.current} deleteExchange={deleteExchange} />
            <h2>Complete</h2>
            <ExchangeList user={user} exchanges={exchanges.complete} deleteExchange={deleteExchange} />
        </div>
    )
};