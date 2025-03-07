'use client'

import { formatReadableDate } from "@/app/shared_components";
import { ExchangeType } from "@/app/types";
import React, { JSX, useEffect, useState } from "react";
import { getExchangeType } from "../../requests";

// Define VariableExchangeDetailsDispaly's Props
interface VariableExchangeDetailsDisplayProps {
    user: string,
    exchangeId: number,
    getExchange: getExchangeType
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
    const loading = <p>Loading...</p>

    // Define the state of the component to store the exchange object
    const [exchange, setExchange] = useState<ExchangeType>();
    const [requirements, setRequirements] = useState<JSX.Element[]>([loading]);

    // Set the exchange on mount
    useEffect(() => {
        getExchange(user, exchangeId)
            .then(res => {
                if (typeof res === 'string') {
                    console.error(res)
                } else {
                    setExchange(res)
                    const requirements = res.requirements.length !== 0 ?
                        res.requirements.map((requirement, index) => {
                            return <p key={index}>{requirement.requirement}</p>
                        })
                        : [<p>No specific requirements</p>];
                    setRequirements(requirements);
                }
            });
    }, []);


    return (
        <div id="VariableExchangeDetailsDisplay" data-testid="variable-exchange-details-display">
            <div>
                <h4>Lending Date:</h4>
                <p>{exchange === undefined ? loading : formatReadableDate(exchange.startDate)}</p>
            </div>
            <div>
                <h4>Return Date:</h4>
                <p>{exchange === undefined ? loading : formatReadableDate(exchange.endDate)}</p>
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