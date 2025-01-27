'use client';

import { Exchange } from "@/app/shared_components";
import { ExchangeType } from "@/app/types";
// Imports
import React, { useState } from "react";

// Define ExchangeList's Props
interface ExchangeListProps {
    exchanges: ExchangeType[];
    user: string;
    deleteExchange: (
        exchangeId: number,
        user: string
    ) => void;
};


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