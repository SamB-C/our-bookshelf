'use client'

import { ExchangeType } from "@/app/types";
import React, { JSX, useEffect, useState } from "react";

// Define VariableExchangeDetailsDispaly's Props
interface VariableExchangeDetailsDisplayProps {
    user: string,
    exchangeId: number,
    getExchange: (exchangeId: number, user: string) => ExchangeType;
};

/**
 * Displays the details of the exchange agreed upon in the TermsInputForm component: start date,
 * end date and specific requirements.
 * @param user - username of logged in user
 * @param exchangeId - id of the exchange to render
 * @param getExchange - function to get the exchange object from the server
 * @returns A react component
 */
export const VariableExchangeDetailsDisplay: React.FC<VariableExchangeDetailsDisplayProps> = ({
    user,
    exchangeId,
    getExchange
}) => {
    // Define the state of the component to store the exchange object
    const [exchange, setExchange] = useState<ExchangeType>();
    const [requirements, setRequirements] = useState<JSX.Element[]>([<p>Loading...</p>]);

    // Set the exchange on mount
    useEffect(() => {
        const returnedExchange = getExchange(exchangeId, user);
        setExchange(returnedExchange);
        const requirements = returnedExchange.requirements.length !== 0 ?
            returnedExchange.requirements.map((requirement, index) => {
                return <p key={index}>{requirement.requirement}</p>
            })
            : [<p>No specific requirements</p>];
        setRequirements(requirements);
    }, []);


    return (
        <div id="VariableExchangeDetailsDisplay" data-testid="variable-exchange-details-display">
            <div>
                <h4>Lending Date:</h4>
                <p>{exchange?.startDate}</p>
            </div>
            <div>
                <h4>Return Date:</h4>
                <p>{exchange?.endDate}</p>
            </div>
            <div>
                <h4>Specific Requirements:</h4>
                <div>
                    {requirements}
                </div>
            </div>
        </div>
    )
}