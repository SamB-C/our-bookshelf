'use client';

import { DeleteButton } from "@/app/shared_components";
import { ExchangeType } from "@/app/types";
// Components that are shared across the app

// Imports
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { getExchangeType } from "../../requests";
import tifStyles from './TermsInputForm.module.css';
import { addRequirementType, agreeToExchangeType, changeEndDateType, changeStartDateType, deletePendingExchangeType, deleteSpecificRequirementType } from "./requests";


/**
 * Converts from ISOS format to format required in date input
 * @param date Date to convert
 * @returns Date in format YYYY-MM-DD
 */
const convertToDateInputFormat = (date: string) => {
    return date.split("T")[0]
}

// Define TermsInputForm's props
interface TermsInputFormProps {
    user: string,
    exchangeId: number,
    getExchange: getExchangeType,
    changeStartDate: changeStartDateType,
    changeEndDate: changeEndDateType,
    addRequirement: addRequirementType,
    deleteRequirement: deleteSpecificRequirementType,
    deleteExchange: deletePendingExchangeType,
    agreeToExchange: agreeToExchangeType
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
        getExchange(user, exchangeId)
            .then(res => {
                if (typeof res === 'string') {
                    console.error(res);
                } else {
                    setExchange(res);
                    setStartDateError(validateStartDate(res.startDate));
                    setEndDateError(validateEndDate(res.endDate, res.startDate));
                }
            });
    }, []);

    // Define warning message to avoid long line
    const warningMessage = `Warning: Are you sure you wish to delete this requirement? 
    This action cannot be undone.`
    // Define the jsx for the list of requirements and their delete buttons
    const requirements = exchange?.requirements.map((requirement, index) => {
        return (
            <div key={index} className={tifStyles.requirement}>
                <p>{requirement.requirement}</p>
                <DeleteButton 
                    warningMessage={warningMessage}
                    deleteContent={() => {}}
                    deleteRequest={() => {
                        deleteRequirement(user, exchangeId, requirement.id)
                            .then(res => {
                                if (typeof res === 'string') {
                                    console.error(res);
                                } else {
                                    setExchange(res)
                                }
                            });
                        }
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
        agreeToExchange(user, exchangeId)
            .then(res => {
                if (typeof res === 'string') {
                    console.error(res);
                } else {
                    setExchange(res);
                }
                agreeDialog.current?.close();
            });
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
            const newDate = e.target.value + 'T00:00:00.000Z';
            changeStartDate(user, exchangeId, newDate)
                .then(res => {
                    if (typeof res === 'string') {
                        console.error(res);
                    } else {
                        setExchange(res);
                    }
                })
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
            const newDate = e.target.value + 'T00:00:00.000Z';
            changeEndDate(user, exchangeId, newDate)
                .then(res => {
                    if (typeof res === 'string') {
                        console.error(res);
                    } else {
                        setExchange(res);
                    }
                })
        } else {
            setEndDateError(endDateError);
        }
    };

    const router = useRouter();
    /**
     * Function called when exchange is deleted. Calls request to delete
     * exchange, and routes the user to their home page.
     */
    const deleteExchangeHandler = () => {
        deleteExchange(user, exchangeId)
            .then(() => router.push(`/${user}/current-exchanges`))
    }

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
        <div 
            id="TermsInputForm" 
            data-testid="terms-input-form"
            className={tifStyles.grid}
        >
            <div className={tifStyles.inputsGrid}>
                <div className={tifStyles.startDate + ' ' + tifStyles.date}>
                    <label htmlFor="start-date">Start Date</label>
                    <input
                        type="date"
                        id="start-date"
                        data-testid="start-date"
                        name="start-date"
                        value={exchange === undefined ? "0000-00-00" : convertToDateInputFormat(exchange.startDate)}
                        onChange={handleStartDateChange}
                    />
                    <p>{startDateError}</p>
                </div>
                <div className={tifStyles.endDate + ' ' + tifStyles.date}>
                    <label htmlFor="end-date">End Date</label>
                    <input
                        type="date"
                        id="end-date"
                        data-testid="end-date"
                        name="end-date"
                        value={exchange === undefined ? "0000-00-00" : convertToDateInputFormat(exchange.startDate)}
                        onChange={handleEndDateChange}
                    />
                    <p>{endDateError}</p>
                </div>
                <div className={tifStyles.confirmed}>
                    <h4>Confirmed:</h4>
                    <span>
                        <p>Lender</p>
                        {lenderCheck}
                        <p>Borrower</p>
                        {borrowerCheck}
                    </span>
                </div>
                <div className={tifStyles.requirements}>
                    <h4>Specific Requirements:</h4>
                    <div>
                        {requirements}
                    </div>
                    <div className={tifStyles.addRequirement}>
                        <input type="text" placeholder="Add a requirement" value={requirementInput}
                            onChange={e => setRequirementInput(e.target.value)}
                        />
                        <button data-testid="add-requirement-button" onClick={e => {
                                addRequirement(user, exchangeId, requirementInput)
                                    .then(res => {
                                        if (typeof res === 'string') {
                                            console.error(res);
                                        } else {
                                            setExchange(res)
                                        }
                                    })
                            }
                        }
                            disabled={requirementInput === ""}>
                            Add
                        </button>
                    </div>
                </div>
            </div>
            <div className={tifStyles.delete}>
                <DeleteButton 
                    warningMessage={deleteExchangeWarning}
                    deleteContent={() => {}}
                    deleteRequest={deleteExchangeHandler}
                />
            </div>
            <div className={tifStyles.agree}>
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