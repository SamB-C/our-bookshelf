'use client';

import { hashPassword } from "@/app/login/components";
import { getUserSalt } from "@/app/login/requests";
import { Message } from "@/app/shared_components";
import { useState } from "react";
import styles from './changeDetail.module.css';
import { changeEmailType, changeLocationType, changePasswordType, changeUsernameType } from "./requests";

// Define the type for ChangeUsername's Props
interface ChangeUsernameProps {
    user: string;
    changeUsername: changeUsernameType;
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

    const messageType = message === 'Username changed successfully.' ? "Positive" : "Negative";

    return (
        <div id="ChangeUsername" data-testid="change-username" className={styles.container}>
            <h3>Change Username:</h3>
            <input type="text" placeholder="New username" onChange={e => setNewUsername(e.target.value)}/>
            <Message message={message} type={messageType} />
            <p id="message">{message}</p>
            <button type="submit" data-testid="submit-button" disabled={newUsername ? false : true} onPointerUp={handleSubmit}>Submit</button>
        </div>
    )
};


// Define the type for ChangeEmail's Props
interface ChangeEmailProps {
    user: string;
    changeEmail: changeEmailType;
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

    const messageType = message === 'Email successfully changed.' ? "Positive" : "Negative";

    return (
        <div id="ChangeEmail" data-testid="change-email" className={styles.container}>
            <h3>Change Email:</h3>
            <input type="text" placeholder="New email" onChange={handleInputChange}/>
            <Message message={message} type={messageType} />
            <button type="submit" data-testid="submit-button-change-email" disabled={!emailValid} onPointerUp={handleSubmit}>Submit</button>
        </div>
    )
};


// Define the type for ChangeLocation's Props
interface ChangeLocationProps {
    user: string;
    changeLocation: changeLocationType;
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

    const messageType = message === 'Location changed successfully.' ? "Positive" : "Negative";

    return (
        <div id="ChangeLocation" data-testid="change-location" className={styles.container}>
            <h3>Change Location:</h3>
            <input type="text" placeholder="New location" onChange={handleInputChange}/>
            <Message message={message} type={messageType} />
            <button type="submit" data-testid="submit-button-change-location" disabled={newLocation ? false : true} onPointerUp={handleSubmit}>Submit</button>
        </div>
    )
};


// Define the type for ChangePassword's Props
interface ChangePasswordProps {
    user: string;
    changePassword: changePasswordType;
};

/**
 * Displays a form for a user to change their password. The submit button remains inactive until
 * all fields are filled and the new password matches the confirm password. If the confirm 
 * and new password don't match, a message will be displayed. If the old password is incorrect, a 
 * message will be displayed on submission. If the server changes the password successfully, this message
 * is passed back and displayed.
 * @param user The current user's username
 * @param changePassword Request function to change the password 
 * @returns A React Component with the functionality described above
 */
export const ChangePassword: React.FC<ChangePasswordProps> = ({ user, changePassword }) => {
    // Set state for error/success message
    const [message, setMessage] = useState<string>('');
    // Set state for old password, new password, and confirm password input fields
    const [oldPassword, setOldPassword] = useState<string>('');
    const [newPassword, setNewPassword] = useState<string>('');
    const [confirmPassword, setConfirmPassword] = useState<string>('');

    // Check if new password and confirm password match
    if (newPassword !== confirmPassword) {
        // Condition to prevent infinite render loop
        if (message !== 'Passwords do not match.') {
            // Set message if passwords do not match
            setMessage('Passwords do not match.');
        }
    } else if (message !== 'Success' && message !== 'Incorrect password') {
        // Condition to prevent infinite render loop
        if (message !== '') {
            // Clear message as passwords match
            setMessage('');
        }
    }

    // Check if all fields are filled and new password and confirm password match
    // to enable the submit button
    let disabled = true;
    if (oldPassword && newPassword && confirmPassword && newPassword === confirmPassword) {
        disabled = false;
    }

    /**
     * Helper function to handle the submit button click event. Details are passed to the server
     * and the server's response is displayed.
     * @param e The event object
     */
    const handleSubmit = async (e: React.PointerEvent<HTMLButtonElement>) => {
        // Prevent the default form submission of refreshing page
        e.preventDefault();

        // Get user's salt
        const salt = await getUserSalt(user);
        // Hash old password
        const oldhHashedPassword = await hashPassword(oldPassword, salt);
        
        // Create new salt
        const newSalt = Math.random().toString(36).substring(2,2+8)
        // Hash new password
        const newHashedPassword = await hashPassword(newPassword, newSalt);

        // Change the password and set the message
        const res = await changePassword(user, oldhHashedPassword, newHashedPassword, newSalt)
        setMessage(res)
    };

    const messageType = message === 'Success' ? "Positive" : "Negative";

    return (
        <div id="ChangePassword" data-testid="change-password" className={styles.container}>
            <h3>Change Password</h3>
            <p>Old Password:</p>
            <input type="password" placeholder="Old password" onChange={e => setOldPassword(e.target.value)}/>
            <p>New Password:</p>
            <input type="password" placeholder="New password" onChange={e => setNewPassword(e.target.value)}/>
            <p>Confirm New Password:</p>
            <input type="password" placeholder="Confirm new password" onChange={e => setConfirmPassword(e.target.value)}/>
            <Message message={message} type={messageType} />
            <button type="submit" data-testid="submit-button-change-password" disabled={disabled} onClick={handleSubmit}>Submit</button>
        </div>
    )
};