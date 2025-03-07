'use client'

import { formatReadableDate } from "@/app/shared_components";
import { ExchangeType } from "@/app/types";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import starStyles from '../../../(accounts)/account-page/StarRating.module.css';
import refStyles from './RateExchangeForm.module.css';
import { addRatingType } from "./requests";

// Define RequirementMet type
interface RequirementMet {
    requirementId: number,
    met: boolean
};

// Define type for Rating object
export interface RatingType {
    overallRating: number,
    startDateMet: boolean,
    endDateMet: boolean,
    requirementsMet: Array<RequirementMet>,
    comment: string
};


// Define type for RateExchangeForm's props
interface RateExchangeFormProps {
    user: string,
    exchange: ExchangeType,
    addRating: addRatingType
};

/**
 * Displays a form for a user to rate an exchange. Form includes a star rating out of 5,
 * checkboxes for if the book was lent and returned on time, checkboxes for if each requirement
 * was met, and a text area for a comment. User can submit the rating by clicking a button, and
 * confiming the submission in a dialog. If the star rating is 0, the form cannot be submitted, 
 * and the user is prompted to select a rating. All checkboxes start checked. On submission, the
 * rating is sent to the server.
 * @param user - logged in user's username
 * @param exchange - exchange object for exchange to be rated
 * @param addRating - request function to send rating to server 
 * @returns A react component
 */
export const RateExchangeForm: React.FC<RateExchangeFormProps> = ({
    user,
    exchange,
    addRating
}) => {
    // Set state for all the inputs
    const [starRating, setStarRating] = useState<number>(0);
    const [startDateMet, setStartDateMet] = useState<boolean>(true);
    const [endDateMet, setEndDateMet] = useState<boolean>(true);
    const [requirementsMet, setRequirementsMet] = useState<Array<RequirementMet>>(
        exchange.requirements.map(requirement => {
            return {
                requirementId: requirement.id,
                met: true
            }
        })
    );
    const [comment, setComment] = useState<string>("");

    // Create a ref for the dialog element
    const dialogRef = useRef<HTMLDialogElement>(null);

    // Create set of elements that form star rating input
    const starRatingInput = [1, 2, 3, 4, 5].map(value => {
        // Determine test id and class depending on if star is filled
        const starTestId = value <= starRating ? "filled-star" : "unfilled-star";
        const starClass = value <= starRating ? `fa fa-star checked ${starStyles.checked}` : `fa fa-star ${starStyles.unchecked}`;
        // Return the star with event handler to set rating
        return (
            <span key={value} data-testid={starTestId} 
                className={starClass}
                onClick={(e) => setStarRating(value)} />
        );
    });

    // Create list of requirement text and checkboxes
    const requirements = exchange.requirements.length !== 0 ? 
        exchange.requirements.map((requirement, index) => {
        // Define event hendler to update requirementsMet state if checkbox is clicked
        const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
            const newRequirementsMet = requirementsMet.map((requirementMet) => {
                // If requirement is one being changed, update met value, otherwise return unchanged
                return requirementMet.requirementId !== requirement.id ?
                    requirementMet
                    : {
                        requirementId: requirementMet.requirementId,
                        met: !requirementMet.met
                    };
            });
            setRequirementsMet(newRequirementsMet);
        };
        // Return input and text for each requirement
        return (
            <span key={index} className={refStyles.requirementMet}>
                <input type="checkbox"
                    data-testid="requirement-checkbox"
                    checked={requirementsMet[index].met}
                    onChange={onChangeHandler}
                />
                <p>{requirement.requirement}</p>
            </span>
        )
    }) 
    : <p>No specific requirements</p>;

    const router = useRouter();
    // Define event handler to submit rating
    const submitRating = () => {
        const rating: RatingType = {
            overallRating: starRating,
            startDateMet: startDateMet,
            endDateMet: endDateMet,
            requirementsMet: requirementsMet,
            comment: comment
        };
        addRating(user, exchange.exchangeId, rating)
            .then(res => {
                dialogRef.current?.close();
                router.push(`/${user}/current-exchanges`);
            });
    }

    return (
        <div 
            id="RateExchangeForm" 
            data-testid="rate-exchange-form"
            className={refStyles.grid}
        >
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"></link>
            <div className={refStyles.inputsGrid}>
                <div className={refStyles.overallRating}>
                    <h4>Overall Rating:</h4>
                    <div>
                        {starRatingInput}
                    </div>
                </div>
                <div className={refStyles.startDate + ' ' + refStyles.date}>
                    <input type="checkbox"
                        data-testid="lending-date-checkbox"
                        checked={startDateMet}
                        onChange={e => setStartDateMet(!startDateMet)}
                    />
                    <p>Book lent on {formatReadableDate(exchange.startDate)}</p>
                </div>
                <div className={refStyles.endDate + ' ' + refStyles.date}>
                    <input type="checkbox"
                        data-testid="return-date-checkbox"
                        checked={endDateMet}
                        onChange={e => setEndDateMet(!endDateMet)}
                    />
                    <p>Book returned on {formatReadableDate(exchange.endDate)}</p>
                </div>
                <div className={refStyles.requirementsMet}>
                    <h4>Requirements Met:</h4>
                    {requirements}
                </div>
                <div className={refStyles.comment}>
                    <h4>Comment:</h4>
                    <textarea
                        placeholder="Enter a comment"
                        onChange={e => setComment(e.target.value)}
                    />
                </div>
            </div>
            <button
                data-testid="confirm-button"
                onClick={() => dialogRef.current?.showModal()}
                disabled={starRating === 0 ? true : false}
                className={refStyles.confirm}
            >
                    Confirm Rating
            </button>
            <p className={refStyles.error}>{starRating === 0 ? "Error: Overall rating is required" : null}</p>
            <dialog data-testid="confirm-dialog" ref={dialogRef}>
                <p>Are you sure you would like to submit this rating?</p>
                <button data-testid="cancel-button"
                    onClick={e => dialogRef.current?.close()} >
                    No
                </button>
                <button data-testid="confirm-dialog-button"
                    onClick={e => submitRating()}>
                    Yes
                </button>
            </dialog>
        </div>
    )
}