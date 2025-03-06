'use client';

import { ExchangeType } from "@/app/types";
// Imports
import { UsernameLink } from "@/app/shared_components";
import React, { useEffect, useState } from "react";
import { getExchangeType } from "./requests";

// Define FixedExchangeDetailsDispaly's Props
interface FixedExchangeDetailsDisplayProps {
    user: string;
    exchangeId: number;
    getExchange: getExchangeType;
};

// Exchange to display while loading
const LOADING_EXCHANGE: ExchangeType = {
    state: 'Pending',
    exchangeId: 0,
    book: {
        bookID: 0,
        title: 'Loading...',
        author: '',
        tags: ['...', '...', '...'],
        location: '',
        user: ''
    },
    users: {
        lending: '',
        borrowing: ''
    },
    confirmed: {
        lender: false,
        borrower: false
    },
    requirements: [],
    startDate: '',
    endDate: ''
    
}

/**
 * Dispalys the following details of an exchange: Title of book, who is lending the book, who is
 * borrowing the book, and the tags of the book.
 * @param user - username of logged in user
 * @param otherUser - username of the other user in the exchange
 * @param exchangeId - id of the exchange to render
 * @param getExchange - function to get the exchange to render
 * @returns A react component
 */
export const FixedExchangeDetailsDisplay: React.FC<FixedExchangeDetailsDisplayProps> = ({
    user,
    exchangeId,
    getExchange
}) => {
    // Define state for the exchange
    const [exchange, setExchange] = useState<ExchangeType>(LOADING_EXCHANGE);

    // Fetch the exchange when the component mounts
    useEffect(() => {
        getExchange(user, exchangeId)
            .then(res => {
                if (typeof res === 'string') {
                    console.error(res);
                } else {
                    setExchange(res);
                }
            })
    }, []);

    // Generate the tags to render
    const tags = exchange.book.tags.length > 0 ? exchange.book.tags.map((tag, index) => {
        return <p key={index}>{tag}</p>;
    }) : <p></p>;

    return (
        <div id="FixedExchangeDetailsDisplay" data-testid="fixed-exchange-details-display">
            <h2>{exchange.book.title}</h2>
            <h4>Lent to:</h4>
            <div>
                <div data-testid="banner" className="yellow-banner"></div>
                <h3><UsernameLink user={exchange.users.borrowing} /></h3>
            </div>
            <h4>From:</h4>
            <div>
                <div data-testid="banner" className="purple-banner"></div>
                <h3><UsernameLink user={exchange.users.lending} /></h3>
            </div>
            <div>
                {tags}
            </div>
        </div>
    )
};