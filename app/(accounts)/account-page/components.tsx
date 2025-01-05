'use client';

// Components that are shared across the app

// Imports
import Link from "next/link";
import React, { JSX } from "react";

/**
 * Component containing a link to the account details page
 * @returns A React Component with the link to the account details page
 */
export const AccountDetailsLink: React.FC = () => {
    return (
        <div id="AccountDetailsLink">
            <Link href="/account-details">Alter Account Information</Link>
        </div>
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
                starElements.push(<span data-testid="star" className="fa fa-star checked"></span>);
            } else {
                // Star should be empty
                starElements.push(<span data-testid="star" className="fa fa-star"></span>);
            }
        }
        return starElements;
    };

    // Output error message to the console if the number of stars is invalid
    if (stars < 0 || stars > 5) {
        errorFunction("Invalid number of stars. Must be between 0 and 5.");
    };

    return (
        <div id="StarRating">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"></link>
            {createStarElements()}
        </div>
    );
}