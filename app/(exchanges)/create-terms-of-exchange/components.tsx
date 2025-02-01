'use client';

import { DeleteButton } from "@/app/shared_components";
import { ExchangeType } from "@/app/types";
// Components that are shared across the app

// Imports
import React, { useEffect, useRef, useState } from "react";

// Define TermsInputForm's props
interface TermsInputFormProps {
    user: string,
    exchangeId: number,
    getExchange: (
        user: string,
        exchangeId: number
    ) => ExchangeType;
    changeStartDate: (
        user: string,
        exchangeId: number,
        newStartDate: string
    ) => ExchangeType;
    changeEndDate: (
        user: string,
        exchangeId: number,
        newEndDate: string
    ) => ExchangeType;
    addRequirement: (
        user: string,
        exchangeId: number,
        newRequirement: string
    ) => ExchangeType;
    deleteRequirement: (
        user: string,
        exchangeId: number,
        requirementId: number
    ) => ExchangeType;
    deleteExchange: (
        user: string,
        exchangeId: number
    ) => string;
    agreeToExchange: (
        user: string,
        exchangeId: number
    ) => ExchangeType;
}

/**
 * Displays an input form that a user can use to: Set the start/end dates, add/remove
 * requirements, delete/agree to the exchange. Any of the above actions will trigger a request
 * to the server to update the exchange, and the component will update to reflect the new state.
 * The user cannot agree to the exchange if the start/end dates are not set, or if they
 * do not meet the validation rules.
 * @param user Logged in user's username
 * @param exchangeId ID of the exchange
 * @param getExchange Function to get the exchange object from the server
 * @param changeStartDate Function to change the start date of the exchange
 * @param changeEndDate Function to change the end date of the exchange
 * @param addRequirement Function to add a requirement to the exchange
 * @param deleteRequirement Function to delete a requirement from the exchange
 * @param deleteExchange Function to delete the exchange
 * @param agreeToExchange Function to agree to the exchange
 * @retuns A react component
 */
export const TermsInputForm: React.FC<TermsInputFormProps> = ({
    user,
    exchangeId,
    getExchange,
    changeStartDate,
    changeEndDate,
    addRequirement,
    deleteRequirement,
    deleteExchange,
    agreeToExchange
}) => {
    // Set the state for the exchange
    const [exchange, setExchange] = useState<ExchangeType>();
    const [requirementInput, setRequirementInput] = useState<string>("");
    const [startDateError, setStartDateError] = useState<string>("");
    const [endDateError, setEndDateError] = useState<string>("");

    // Create reference to agree dialog
    const agreeDialog = useRef<HTMLDialogElement>(null);
    
    // Create lender and borrower checkboxes
    const lenderCheck = <input type="checkbox" 
                            checked={exchange?.confirmed.lender} 
                            data-testid="lender-check"
                            disabled/>
    const borrowerCheck = <input type="checkbox" 
                            checked={exchange?.confirmed.borrower} 
                            data-testid="borrower-check"
                            disabled/>

    // Get the exchange on mount
    useEffect(() => {
        const exchangeResponse = getExchange(user, exchangeId);
        setExchange(exchangeResponse);
        setStartDateError(validateStartDate(exchangeResponse.startDate));
        setEndDateError(validateEndDate(exchangeResponse.endDate, exchangeResponse.startDate));
    }, []);

    // Define warning message to avoid long line
    const warningMessage = `Warning: Are you sure you wish to delete this requirement? 
    This action cannot be undone.`
    // Define the jsx for the list of requirements and their delete buttons
    const requirements = exchange?.requirements.map((requirement, index) => {
        return (
            <div key={index}>
                <p>{requirement.requirement}</p>
                <DeleteButton 
                    warningMessage={warningMessage}
                    deleteContent={() => {}}
                    deleteRequest={() => {
                        setExchange(deleteRequirement(user, exchangeId, requirement.id))}
                    }
                />
            </div>
        )
    })

    /**
     * Handles user clicking on confirm agree button in dialog. 
     * Sends request to agree to exchange.
     * Updates state with response, and closes dialog.
     */
    const agreeToExchangeHandler = () => {
        setExchange(agreeToExchange(user, exchangeId));
        agreeDialog.current?.close();
    }

    /**
     * Validate if the start date is after the current date.
     * @param startDate Date to check
     * @returns Error message
     */
    const validateStartDate = (startDate: string) => {
        const currentDate = new Date();
        const startDateDate = new Date(startDate);
        if (startDateDate < currentDate) {
            return "Start date must be after today's date"
        }
        return ""
    };

    /**
     * Checks if start date input is valid. If it is, requests a change to start date,
     * updates exchange in state, and removes any error message. If not, sets error 
     * message.
     * @param e Event object
     * @returns void
     */
    const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const startDateError = validateStartDate(e.target.value);
        if (startDateError === "") {
            setStartDateError("");
            setExchange(changeStartDate(user, exchangeId, e.target.value));
        } else {
            setStartDateError(startDateError);
        }
    };

    /**
     * Validate if start date before end date and returns the appropriate error message.
     * @param endDate The end date to check
     * @returns The error message
     */
    const validateEndDate = (endDate: string, startDateStr = exchange?.startDate) => {
        // Check if start date exists
        if (startDateStr) {
            // Check if start date before end date
            const startDate = new Date(startDateStr);
            const endDateDate = new Date(endDate);
            if (endDateDate < startDate) {
                return "End date must be after start date";
            }
        }
        // No error
        return ""

    }

    /**
     * Checks if the end date is valid. If it is, requests a change to the end date,
     * updates the exchange in state, and removes any error message. If not, sets the
     * error message in state.
     * @param e The event object
     * @returns void
     */
    const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const endDateError = validateEndDate(e.target.value);
        if (endDateError === "") {
            setEndDateError("");
            setExchange(changeEndDate(user, exchangeId, e.target.value));
        } else {
            setEndDateError(endDateError);
        }
    };

    /*
    // Get current date
    const currentDate = new Date();
    // Store whether start and end dates exist
    const datesExist = [false, false]
    if (exchange?.startDate) {
        // Start date exists - check if it is valid
        const startDate = new Date(exchange.startDate);
        datesExist[0] = true;
        if (startDate < currentDate && !startDateError) {
            // Start date not valid and error message not set - set error messgage
            setStartDateError("Start date must be in the future");
        } else if (startDateError) {
            // Start date has become valid - remove error message
            setStartDateError("");
        }
        if (exchange?.startDate) {
            // End date exists - check if it is valid
            const endDate = new Date(exchange.endDate);
            datesExist[1] = true;
            if (endDate < startDate && !endDateError) {
                // End date not valid and error message not set - set error message
                setEndDateError("End date must be in the future");
            } else if (endDateError) {
                // End date has become valid - remove error message
                setEndDateError("");
            }
        }
    }
    */

    // Define warning message here to avoid long line
    const deleteExchangeWarning = `Warning: Are you sure you wish to delete this exchange?
    This action cannot be undone.`

    // Disable agree button if no start or end date, or if either start or end 
    // date is not valid.
    const agreeDisabled = !Boolean(exchange?.startDate)
                            || !Boolean(exchange?.endDate)
                            || startDateError !== "" 
                            || endDateError !== "";

    return (
        <div id="TermsInputForm" data-testid="terms-input-form">
            <div>
                <div>
                    <label htmlFor="start-date">Start Date</label>
                    <input
                        type="date"
                        id="start-date"
                        data-testid="start-date"
                        name="start-date"
                        value={exchange?.startDate}
                        onChange={handleStartDateChange}
                    />
                    <p>{startDateError}</p>
                </div>
                <div>
                    <label htmlFor="end-date">End Date</label>
                    <input
                        type="date"
                        id="end-date"
                        data-testid="end-date"
                        name="end-date"
                        value={exchange?.endDate}
                        onChange={handleEndDateChange}
                    />
                    <p>{endDateError}</p>
                </div>
                <div>
                    <h4>Confirmed:</h4>
                    <span>
                        <p>Lender</p>
                        {lenderCheck}
                    </span>
                    <span>
                        <p>Borrower</p>
                        {borrowerCheck}
                    </span>
                </div>
                <div>
                    <h4>Specific Requirements:</h4>
                    <div>
                        {requirements}
                    </div>
                    <input type="text" placeholder="Add a requirement" value={requirementInput}
                        onChange={e => setRequirementInput(e.target.value)}
                        disabled={requirementInput === ""}/>
                    <button data-testid="add-requirement-button" onClick={e => {
                        setExchange(addRequirement(user, exchangeId, requirementInput))}}
                        disabled={requirementInput === ""}>
                        Add
                    </button>
                </div>
            </div>
            <DeleteButton 
                warningMessage={deleteExchangeWarning}
                deleteContent={() => {}}
                deleteRequest={() => deleteExchange(user, exchangeId)}
            />
            <div>
                <button data-testid="agree-button" onClick={() => agreeDialog.current?.showModal()}
                    disabled={agreeDisabled}>
                    Agree
                </button>
                <dialog data-testid="agree-dialog" ref={agreeDialog}>
                    <p>Are you sure you wish to agree to these terms? Once both users have agreed,
                        the exchange will be finalised.</p>
                    <button data-testid="cancel-agree-button" 
                        onClick={() => agreeDialog.current?.close()}>Cancel</button>
                    <button data-testid="confirm-agree-button" 
                        onClick={agreeToExchangeHandler}>Confirm</button>
                </dialog>
            </div>
        </div>
    )
}