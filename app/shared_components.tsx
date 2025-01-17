'use client';

// Components that are shared across the app

// Imports
import Link from "next/link";
import React, { useRef } from "react";

// Types
import { BookType } from "./types";

/**
 * Component displaying the logo of the app.
 * Clicking on the logo will redirect the user to the home page.
 * @returns Logo component
 */
export const Logo: React.FC = () => {
    return (
        <div id="Logo">
            <Link href="/">
                <img src="/logo-color.svg" alt="Logo" />
            </Link>
        </div>
    )
}

/**
 * Component displaying the navigation options to a user. The user can navigate to: Home page,
 * Library, Recommendations, Search, and Account Page.
 * @returns Navbar component
 */
export const Navbar: React.FC = () => {
    return (
        <div id="Navbar">
            <Logo />
            <Link href="/">My Transactions</Link>
            <Link href="/my-library">My Library</Link>
            <Link href="/recommendations">Recommendations</Link>
            <Link href="/search">Search</Link>
            <Link href="/account-page">Profile</Link>
        </div>
    )
};

/**
 * Displays a username and links to their account page.
 * @param user Username of user to link to 
 * @returns A React Component
 */
export const UsernameLink: React.FC<{user:string}> = ({ user }) => {
    return (
        <Link href="/account-page">{user}</Link>
    )
};

/**
 * Displays a book with title, author, location, and tags. If the tags are empty, it will display "No tags".
 * @param book 
 * @returns A React Component
 */
export const Book: React.FC<{book: BookType}> = ({ book }) => {
    // Define tags content
    let tags;
    if (book.tags.length > 0) {
        // If there are tags, create a list of tags
        tags = book.tags.map((tag, index) => {
            return <p key={index}>{tag}</p>
        })
    }

    return (
        <div id="Book" data-testid="book">
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <p>{book.location}</p>
            <p>Tags:</p>
            <span id="tags">
                {book.tags.length > 0 ? tags : <p>No tags</p>}
            </span>
        </div>
    )
}

// Define DeleteButton's props
interface DeleteButtonProps {
    deleteRequest: Function,
    deleteContent: Function,
    warningMessage: string
}

/**
 * Displays a delete buttton. When button clicked, a modal dialog will appear with a warning message. User can select cancel
 * to cancel the deletion, or confirm. On confirm, the deleteRequest function will be called, and the deleteContent function
 * will be called. The modal dialog will close.
 * @param param0 
 * @returns 
 */
export const DeleteButton: React.FC<DeleteButtonProps> = ({ deleteRequest, deleteContent, warningMessage}) => {
    // Create reference used to get the dialog element
    const ref = useRef<HTMLDialogElement>(null);

    /**
     * Shows the modal dialog when the deletion button is clicked.
     */
    const handleDeletionClick = () => {
        ref.current?.showModal();
    };

    /**
     * Closes the modal dialog when the cancel button is clicked.
     */
    const handleCancelClick = () => {
        ref.current?.close();
    };

    /**
     * Sends a deletion request to the server, fires the deleteContent function, and closes the modal dialog.
     */
    const handleConfirmClick = () => {
        deleteRequest();
        deleteContent();
        ref.current?.close();
    };

    return (
        <div className="DeleteButton" data-testid="delete-button">
            <button data-testid="deletion-button" onClick={handleDeletionClick}>Delete</button>
            <dialog ref={ref}>
                <p>{warningMessage}</p>
                <button onClick={handleCancelClick} data-testid="cancel-button">Cancel</button>
                <button onClick={handleConfirmClick} data-testid="confirm-button">Confirm</button>
            </dialog>
        </div>
    )
};