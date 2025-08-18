'use client';

// Imports
import Link from "next/link";
import React, { JSX, useEffect, useState } from "react";
import accountPageBooksDisplayStyles from './AccountPageBooksDisplay.module.css';
import combinedRatingsDisplayStyles from './CombinedRatingsDisplay.module.css';
import createExchangeLinkStyles from './CreateExchangeLink.module.css';
import individualRatingsDisplayStyles from './IndividualRatingsDisplay.module.css';
import overallRatingStyles from './OverallRating.module.css';
import recentRatingStyles from './RecentRating.module.css';
import starRatingStyles from './StarRating.module.css';

/**
 * Component containing a link to the account details page
 * @returns A React Component with the link to the account details page
 */
export const AccountDetailsLink: React.FC<{user: string}> = ({user}) => {
    const router = useRouter();
    
    return (
        <button 
            id="AccountDetailsLink" 
            onClick={() => router.push(`/${user}/account-details`)}
        >
            Alter Account Information
        </button>
    );
}

// Define types for StarRating's props
interface StarRatingProps {
    stars: number;
    errorFunction?: () => void;
}

/**
 * Displays a star rating out of 5 stars. If an invalid number of stars are given, an error message will be displayed to the console.
 * @param stars The number of stars to display as yellow
 * @returns A React Component that displays a star rating with the given number of stars
 */
export const StarRating: React.FC<StarRatingProps> = ({
    stars, 
    errorFunction = console.error 
}) => {
    /**
     * A helper function to create an array of JSX elements with the correct number of stars checked.
     * @returns An array of JSX elements representing the star rating
     */
    const createStarElements = () => {
        const starElements: Array<JSX.Element> = [];
        // Iterate through the total number of stars
        for (let i = 1; i < 6; i++) {
            if (i <= parseFloat(stars.toFixed(0))) {
                // Star should be yellow
                starElements.push(<span key={i} data-testid="star" className={`fa fa-star checked ${starRatingStyles.checked}`}></span>);
            } else {
                // Star should be empty
                starElements.push(<span key={i} data-testid="star" className={`fa fa-star ${starRatingStyles.unchecked}`}></span>);
            }
        }
        return starElements;
    };

    // Output error message to the console if the number of stars is invalid
    if (stars < 0 || stars > 5) {
        errorFunction("Invalid number of stars. Must be between 0 and 5.");
    };

    return (
        <div data-testid="star-rating" id="StarRating">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"></link>
            {createStarElements()}
        </div>
    );
}


// Define types for RecentRating's props
export interface RecentRatingObject {
    starRating: number,
    specificRequirements: Array<{
        requirement: string,
        met: boolean
    }>,
    comment: string
}
interface RecentRatingProps {
    recentRating: RecentRatingObject
};

/**
 * Displays a rating made by a user about another user. The compacted view displays the star rating and the expand button.
 * The expanded view also displays the specific requirements, whether they were met, and the comment.
 * @param recentRating - The recent rating object to display
 * @returns A React Component that displays details about a rating made of a user
 */
export const RecentRating: React.FC<RecentRatingProps> = ({ recentRating }) => {
    // Set the state for the component
    const [expanded, setExpanded] = React.useState(false);
    
    /**
     * Function to handle expanding or compacting the recent rating component.
     * Achieves this by toggling the expanded state and changing the text of the expand/compact button.
     * @returns void
     */
    const handleExpandOrCompact = (e: React.MouseEvent<HTMLParagraphElement>) => {
        // Toggle the expanded state
        setExpanded(!expanded);
        // Change the text of the expand/compact button
        const button = e.currentTarget;
        if (button) {
            button.textContent = expanded ? "Expand v" : "Compact ^";
        }
    }

    /**
     * Function to create the specific requirements section of the expanded recent rating component.
     * @returns An array of JSX elements representing the specific requirements and whether or not they were met
     */
    const createSpecificRequirements = () => {
        // Check if there are no specific requirements
        if (!recentRating.specificRequirements) {
            return <p>No specific requirements</p>;
        }
        // Return the specfic requirements and the checks or crosses
        return recentRating.specificRequirements.map((requirement, index) => {
            // Create a check or cross element based on whether the requirement was met
            let checkOrCross: JSX.Element | undefined;
            if (requirement.met) {
                //checkOrCross = <span className="fa fa-solid fa-square-check" style={{color: "#e4fce1"}}></span>;
                const classes = [recentRatingStyles.met, recentRatingStyles.metTrue].join(' ')
                checkOrCross = <span className={classes}>&#9745;</span>
            } else {
                //checkOrCross = <span className="fa fa-solid fa-square-xmark" style={{color: "#f45b69"}}></span>
                const classes = [recentRatingStyles.met, recentRatingStyles.metFalse].join(' ')
                checkOrCross = <span className={classes}>&#9746;</span>
            }
            // Return the requirement and the check or cross
            return (
                <div key={index} className={recentRatingStyles.requirement}>
                    <p>{requirement.requirement}</p>
                    {checkOrCross}
                </div>
            );
        });
    };

    // Define how styles change when compacted vs expanded
    const compactedSectionClasses = ['Compact', recentRatingStyles.compacted_section];
    expanded ? 
        compactedSectionClasses.push(recentRatingStyles.expand)
        : compactedSectionClasses.push(recentRatingStyles.compact);
    
    const expandedSectionClasses = ['Expanded', recentRatingStyles.expanded]
    expanded ? expandedSectionClasses.push(recentRatingStyles.show_expanded): null;

    return (
        <div data-testid="recent-rating" id="RecentRating">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"></link>
            <div className={compactedSectionClasses.join(' ')}>
                <div className={recentRatingStyles.rating}>
                    <h2>Rating:</h2>
                    <StarRating stars={recentRating.starRating} />
                </div>
                <p 
                    className={recentRatingStyles.compact_expand} 
                    onPointerUp={(e) => handleExpandOrCompact(e)} 
                    id="Expand-Compact-Button"
                >
                    Expand v
                </p>
            </div>
            <div 
                className={expandedSectionClasses.join(' ')}
                data-testid="expanded-view" 
            >
                <div className={recentRatingStyles.headers}>
                    <h2>Specific Requirements</h2>
                    <h2 className={recentRatingStyles.metHeader}>Met</h2>
                </div>
                {createSpecificRequirements()}
                <h2>Comment</h2>
                <p>{recentRating.comment ? recentRating.comment : 'No comment made'}</p>
            </div>
        </div>
    )
}


// Define types for OverallRating's props
interface OverallRatingProps {
    overallRating: number
};

/**
 * Displays the header 'Overall Rating' followed by a star rating component.
 * @param overallRating The number of stars for the overall rating
 * @returns A React Component that displays the overall rating of a user
 */
export const OverallRating: React.FC<OverallRatingProps> = ({ overallRating }) => {
    return (
        <div 
            data-testid="overall-rating" 
            id="OverallRating"
            className={overallRatingStyles.container}
        >
            <h2>Overall Rating:</h2>
            <StarRating stars={overallRating} />
        </div>
    )
};

// Define types for RecentRating's props
export interface IndividualRatingDisplayProps {
    role: "Borrowing" | "Lending",
    ratings: {
        overallRating: number,
        pastRatings: Array<RecentRatingObject>
    }
};

/**
 * Displays a user's overall rating and recent ratings for a given role.
 * @param role The role of the user (borrowing or lending)
 * @param ratings The ratings of the user for that role 
 * @returns A React Component displaying the overall rating and recent ratings of a user for that role
 */
export const IndividualRatingsDisplay: React.FC<IndividualRatingDisplayProps> = ({ role, ratings }) => {
    const headerClasses = [individualRatingsDisplayStyles.header];
    role === 'Borrowing' ? 
        headerClasses.push(individualRatingsDisplayStyles.headerBorrowing)
        : headerClasses.push(individualRatingsDisplayStyles.headerLending);
    const header = <h1 className={headerClasses.join(' ')}>{role}</h1>

    // Check if there are no past ratings
    if (ratings.pastRatings.length === 0) {
        // Return a simpler component with the role and a message saying there are no past ratings
        return (
            <div data-testid="individual-ratings-display" id="IndividualRatingsDisplay">
                {header}
                <p>No past ratings</p>
            </div>
        )
    }

    // Return the component with the role, overall rating, and recent ratings
    return (
        <div data-testid="individual-ratings-display" id="IndividualRatingsDisplay">
            {header}
            <OverallRating overallRating={ratings.overallRating} />
            {ratings.pastRatings.map((rating, index) => {
                return <RecentRating key={index} recentRating={rating} />
            })}
        </div>
    )
};


// Define types for CombinedRatingsDisplay's props
interface CombinedRatingsDisplayProps {
    user: string;
    getData: getCombinedRatingsType;
};


/**
 * Helper function to generate the default state for an individual rating display, while we wait for the data to load.
 * @param role The role of the ratings to generate the default state for
 * @returns An empty IndividualRatingDisplayProps
 */
const getDefaultIndividualState = (role: "Borrowing" | "Lending") => {
    return {
        role: role,
        ratings: {
            overallRating: 0,
            pastRatings: []
        }
    }
}

/**
 * Displays an IndividualRatingsDisplay for both borrowing and lending roles.
 * @param getData The function to get the data to render the ratings
 * @returns A React Component displaying two IndividualRatingsDisplay components.
 */
export const CombinedRatingsDisplay: React.FC<CombinedRatingsDisplayProps> = ({ user, getData }) => {
    // Set the state for the lending and rating components
    const [lendingRatings, setLendingRatings] = React.useState<IndividualRatingDisplayProps>(getDefaultIndividualState("Lending"));
    const [borrowingRatings, setBorrowingRatings] = React.useState<IndividualRatingDisplayProps>(getDefaultIndividualState("Borrowing"));

    const setData = () => {
        getData(user)
            .then(data => {
                if (typeof data === 'string') {
                    console.error(data);
                } else {
                    data.forEach(individualData => {
                        if (individualData.role === "Lending") {
                            setLendingRatings(individualData);
                        } else {
                            setBorrowingRatings(individualData);
                        }
                    });
                }
            })
    }

    useEffect(() => {
        setData();
    }, [])

    return (
        <div 
            data-testid="combined-ratings-dispaly" 
            id="CombinedRatingsDisplay"
            className={combinedRatingsDisplayStyles.grid}
        >

            <IndividualRatingsDisplay role="Borrowing" ratings={borrowingRatings.ratings} />
            <IndividualRatingsDisplay role="Lending" ratings={lendingRatings.ratings} />
        </div>
    )
};


// Define types for CurrentExchangeLink's props
interface CurrentExchangeLinkProps {
    user: string,
    otherUser: string
};

/**
 * Displays a react component with a link to the current exchange page between user and otherUser.
 * @param user Logged in user
 * @param otherUser The other user to view the shared exchange with
 * @returns A react component with a link to the current exchange page
 */
export const CurrentExchangeLink: React.FC<CurrentExchangeLinkProps> = ({ user, otherUser }) => {
    const router = useRouter();
    
    return (
        <button 
            data-testid="current-exchange-link"
            id="CurrentExchangeLink"
            onClick={() => router.push(`/${otherUser}/current-exchanges`)}
        >
            Current Exchanges with {otherUser}
        </button>
    )
}

// Define types for LocationDisplay's props
interface LocationDisplayProps {
    userToGetLocation: string
    getLocation: getLocationType;
};

/**
 * Displays the location of a user.
 * @param userToGetLocation The user to view the location of
 * @param getLocation The function to get the location of the user
 * @returns A react component displaying the location of a user
 */
export const LocationDisplay: React.FC<LocationDisplayProps> = ({ userToGetLocation, getLocation }) => {
    // Get the location to dispaly
    const [location, setLocation] = useState<string>("Loading...")
    useEffect(() => {
        getLocation(userToGetLocation)
            .then(res => {
                setLocation(res);
            })
    }, [])

    return (
        <div id="LocationDisplay" data-testid="location-display">
            <h2>Location</h2>
            <h4>This user lives in {location}</h4>
        </div>
    )
};


// Define types for CreateExchangeLink's props
interface CreateExchangeLinkProps {
    user: string,
    otherUser: string,
    bookId: number,
    createExchange: (
        user: string,
        otherUser: string,
        bookId: number
    ) => void;
};

/**
 * Component that creates a new exchange
 * @param param0 
 * @returns 
 */
export const CreateExchangeLink: React.FC<CreateExchangeLinkProps> = ({
    user,
    otherUser,
    bookId,
    createExchange
}) => {
    return (
        <div 
            id="CreateExchangeLink" 
            data-testid="create-exchange-link"
            className={createExchangeLinkStyles.center}
        >
            <button onClick={e => createExchange(user, otherUser, bookId)}>
                Create Exchange
            </button>
        </div>
    )
};

// Imports required for AccountPageBooksDisplay
import { Book } from "@/app/shared_components";
import { BookType } from "@/app/types";
import { useRouter } from "next/navigation";
import { createExchangeType, getBooksType, getCombinedRatingsType, getLocationType } from "./requests";

// Define AccountPageBooksDisplay's props
interface AccountPageBooksDisplayProps {
    user: string,
    otherUser: string,
    getBooks: getBooksType,
    createExchange: createExchangeType
};

/**
 * Displays a list of books and their corresponding create exchange links. If there are no books, then the text
 * "No books to display" will be shown.
 * @param user The logged in user
 * @param otherUser The other user to view the books of
 * @param getBooks The function to get the books of the other user
 * @returns A react component displaying the books of the other user, and links to create exchanges on them
 */
export const AccountPageBooksDisplay: React.FC<AccountPageBooksDisplayProps> = ({ user, otherUser, getBooks, createExchange }) => {
    // Define state
    const [books, setBooks] = useState<Array<BookType>>([]);
    
    // Get the books to display
    useEffect(() => {
        getBooks(otherUser)
        .then(res => {
            if (typeof res === 'string') {
                console.error(res);
            } else {
                setBooks(res);
            }
        });
    }, [])

    // Content to display if there are no books.
    let noBooksText = <p>No books to display</p>

    /**
     * Helper function to generate the list of Book and CreateExchangeLink components to display.
     * @returns 
     */
    const generateMainContent = () => {
        return books.map(book => {
            return (
                <div 
                    key={`AccountPageBook${book.bookID}`} 
                    className={`AccountPageBook ${accountPageBooksDisplayStyles.grid}`}
                >
                    <Book book={book} background={false} clickable={false}/>
                    <CreateExchangeLink user={user} otherUser={otherUser} bookId={book.bookID} createExchange={createExchange}/>
                </div>
            )
        });
    }

    return (
        <div 
            id="AccountPageBooksDisplay" 
            data-testid="account-page-books-display"
        >
            {books.length > 0 ? generateMainContent() : noBooksText}
        </div>
    )
};