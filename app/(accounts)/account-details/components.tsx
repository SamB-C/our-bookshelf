import { useState } from "react";

// Define the type for ChangeUsername's Props
interface ChangeUsernameProps {
    user: string;
    changeUsername: (oldUsername: string, newUsername: string) => string;
};

/**
 * Displays a form for a user to change their username. If the username already exists, a message will be displayed.
 * The submit button is not active until the field is not empty.
 * @param user The current username
 * @param changeUsername Request function to change the username 
 * @returns A React Component that displays a form to change the username
 */
export const ChangeUsername: React.FC<ChangeUsernameProps> = ({ user, changeUsername }) => {
    // Define the state for the error/success message and the new username
    const [message, setMessage] = useState<string>('');
    const [newUsername, setNewUsername] = useState<string>('');

    /**
     * Handles the submit button click event. The new username is set and the response message is displayed.
     * @param e The event object
     */
    const handleSubmit = (e: React.PointerEvent<HTMLButtonElement>) => {
        // Prevent the default form submission of refreshing page
        e.preventDefault();
        // Change the username and set the message
        changeUsername(user, newUsername);
        setMessage('Username changed successfully.');
    };

    return (
        <div id="ChangeUsername" data-testid="change-username">
            <h4>Change Username:</h4>
            <input type="text" placeholder="New username" onChange={e => setNewUsername(e.target.value)}/>
            <p id="message">{message}</p>
            <button type="submit" data-testid="submit-button" disabled={newUsername ? false : true} onPointerUp={handleSubmit}>Submit</button>
        </div>
    )
};


// Define the type for ChangeEmail's Props
interface ChangeEmailProps {
    user: string;
    changeEmail: (username: string, newEmail: string) => string;
};

/**
 * Displays a form for a user to change their email. The submit button is not active until the field is not empty.
 * The submit button will be inactive until the email is in the correct format.
 * @param user The current username
 * @param changeEmail Request function to change the email 
 * @returns A React Component that displays a form to change the email
 */
export const ChangeEmail: React.FC<ChangeEmailProps> = ({ user, changeEmail }) => {
    // Define the state for the error/success message and the new email and whether the email is in the correct format
    const [message, setMessage] = useState<string>('');
    const [newEmail, setNewEmail] = useState<string>('');
    const [emailValid, setEmailValid] = useState<boolean>(false);

    /**
     * Handles the submit button click event. The new email is set and the response message is displayed.
     * @param e The event object
     */
    const handleSubmit = (e: React.PointerEvent<HTMLButtonElement>) => {
        // Prevent the default form submission of refreshing page
        e.preventDefault();
        // Change the email and set the message
        changeEmail(user, newEmail);
        setMessage('Email successfully changed.');
    };

    /**
     * Handles a change in the email input field. If the email is not in the correct format, a message will be displayed.
     * @param e The event object
     */
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Update email in state
        setNewEmail(e.target.value);
        // Check if email is in the correct format
        const emailSplit = e.target.value.split('@');
        if (emailSplit.length === 2 && emailSplit[1].includes('.')) {
            // Email valid -> remove error message and set email valid in state
            setMessage('');
            setEmailValid(true);
        } else {
            // Email invalid -> set error message and set email invalid in state
            setMessage('You have entered an invalid email.');
            setEmailValid(false);
        }
    }

    return (
        <div id="ChangeEmail" data-testid="change-email">
            <h4>Change Email:</h4>
            <input type="text" placeholder="New email" onChange={handleInputChange}/>
            <p id="changeEmailMessage">{message}</p>
            <button type="submit" data-testid="submit-button-change-email" disabled={!emailValid} onPointerUp={handleSubmit}>Submit</button>
        </div>
    )
};


// Define the type for ChangeLocation's Props
interface ChangeLocationProps {
    user: string;
    changeLocation: (username: string, newLocation: string) => string;
};

/**
 * Displays a form for a user to change their location.
 * The submit button is not active until the field is not empty.
 * @param user The current username
 * @param changeLocation Request function to change the location 
 * @returns A React Component that displays a form to change the location
 */
export const ChangeLocation: React.FC<ChangeLocationProps> = ({ user, changeLocation }) => {
    // Define the state for the error/success message and the new location
    const [message, setMessage] = useState<string>('');
    const [newLocation, setNewLocation] = useState<string>('');

    /**
     * Handles the submit button click event. The new location is set and the response message is displayed.
     * @param e The event object
     */
    const handleSubmit = (e: React.PointerEvent<HTMLButtonElement>) => {
        // Prevent the default form submission of refreshing page
        e.preventDefault();
        // Change the location and set the message
        changeLocation(user, newLocation);
        setMessage('Location changed successfully.');
    };

    /**
     * Handles a change in the location input field.
     * @param e The event object
     */
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Update location in state
        setNewLocation(e.target.value);
        // Remove error message
        setMessage('');
    };

    return (
        <div id="ChangeLocation" data-testid="change-location">
            <h4>Change Location:</h4>
            <input type="text" placeholder="New location" onChange={handleInputChange}/>
            <p id="message">{message}</p>
            <button type="submit" data-testid="submit-button-change-location" disabled={newLocation ? false : true} onPointerUp={handleSubmit}>Submit</button>
        </div>
    )
};