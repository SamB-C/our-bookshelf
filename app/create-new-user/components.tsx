'use client'

// Create components for create new user page

// Imports
import { hashPassword } from "@/app/login/components";
import React, { useEffect, useState } from "react";
import { Message } from "../shared_components";
import styles from './CreateNewUser.module.css';

// Define types for CreateNewUser's props
type CreateNewUserProps = {
    submissionRequest: (
        username: string,
        email: string,
        location: string,
        hashedPassword: string,
        salt: string
    ) => Promise<string>;
};

/**
 * Component used to create a new account. Users must input a username, email, location and password,
 * confirm the password and agree to a disclaimer before the submit button becomes enabled. Validation
 * is performed to check for correct email format, and matching passwords. If the username already exists,
 * the user will be shown this error message on submission.
 * @param submissionRequest - Request function that will be called on submission of form
 * @returns React CreateNewUser Component
 */
export const CreateNewUser: React.FC<CreateNewUserProps> = ({ submissionRequest }) => {
    // Define State for all inputs, so the component is re-rendered on each change.
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [location, setLocation] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [disclaimerStatus, setDisclaimerStatus] = useState(false);

    // Define state for error messages
    // Only usernameErrorMessage and emailErrorMessage need to force a re-render on change
    // as they can be changed onSubmit, which otherwise would not trigger a re-render
    const [usernameErrorMessage, setUsernameErrorMessage] = useState('Username is required');
    const [emailErrorMessage, setEmailErrorMessage] = useState('Email is required');
    const [locationErrorMessage, setLocationErrorMessage] = useState('Location is required');
    const [passwordErrorMessage, setPasswordErrorMessage] = useState('Password is required');
    const [confirmPasswordErrorMessage, setConfirmPasswordErrorMessage] = useState('Confirm password is required');

    // Check if username is valid
    useEffect(() => {
        if (username === '') {
            // Username is empty
            setUsernameErrorMessage('Username is required');
        } else {
            // Username is not empty
            setUsernameErrorMessage('');
        }
    }, [username]);

    // Check if email is valid
    useEffect(() => {
        // Check for invalid email format
        const emailSplitAt = email.split('@');
        if (emailSplitAt.length === 2) {
            const emailSplitDot = emailSplitAt[1].split('.');
            if (emailSplitDot.length < 2) {
                // Email has no '.' after '@'
                setEmailErrorMessage('Invalid email');
            } else {
                // Email is valid
                setEmailErrorMessage('');
            }
        } else {
            // Email has no '@'
            setEmailErrorMessage('Invalid email');
        }
        if (email === '') {
            // Email is empty
            setEmailErrorMessage('Email is required');
        }
    }, [email]);

    // Check if location is valid
    useEffect(() => {
        if (location === '') {
            // Location is empty
            setLocationErrorMessage('Location is required');
        } else {
            // Location is valid
            setLocationErrorMessage('');
        }
    }, [location]);

    // Check if password is valid
    useEffect(() => {
        if (password === '') {
            // Password is empty
            setPasswordErrorMessage('Password is required');
        } else {
            // Password is valid
            setPasswordErrorMessage('');
        }
    }, [password]);

    // Check if confirm password is valid
    useEffect(() => {
        if (confirmPassword === '') {
            // Confirm password is empty
            setConfirmPasswordErrorMessage('Confirm Password is required');
        } else if (confirmPassword !== password) {
            // Confirm password does not match password
            setConfirmPasswordErrorMessage('Passwords do not match');
        } else {
            // Confirm password is valid
            setConfirmPasswordErrorMessage('');
        }
    }, [confirmPassword]);

    // Determine if submit button should be disabled - only happens when there are no error messages
    let submitDisabled = true;
    if (
        usernameErrorMessage === '' &&
        emailErrorMessage === '' &&
        locationErrorMessage === '' &&
        passwordErrorMessage === '' &&
        confirmPasswordErrorMessage === '' &&
        disclaimerStatus
    ) {
        submitDisabled = false;
    }

    // Handle submission of form
    const handleSubmit = async (event: React.PointerEvent<HTMLInputElement>) => {
        // Prevent the default form submission
        event.preventDefault();

        // Create salt (8 letters long)
        const salt = Math.random().toString(36).substring(2,2+8);

        // Hash password using salt
        const hashedPassword = await hashPassword(password, salt)

        // Get server response
        const response = await submissionRequest(username, email, location, hashedPassword, salt);
        if (response === 'Username already exists') {
            // Re-render component with new error message
            setUsernameErrorMessage('Username already exists');
        } else if (response === 'Invalid email') {
            // Re-render component with new error message
            // This case will only trigger if an event is sent manually with an invalid email
            setEmailErrorMessage('Invalid email');
        }
        // If neither of the above, then the user has successfully created an account
        // And server will have redirected user to login page

    };

    return (
        <div id="CreateNewUser" className={styles.container}>
            <h2>Username</h2>
            <p>Input a unique username. This will be your handle on the website, that other people will view.</p>
            <input type="text" id="username" placeholder="Enter Username" onChange={ e => setUsername(e.target.value) }/>
            <Message message={usernameErrorMessage} type='Negative'/>
            <h2>Email</h2>
            <p>Input your email address, so that we can contact you about any exchanges.</p>
            <input type="text" id="email" placeholder="Enter Email" onChange={ e => setEmail(e.target.value)}/>
            <Message message={emailErrorMessage} type="Negative"/>
            <h2>Location</h2>
            <p>Input your local town, so we can recommend users in your local area.</p>
            <input type="text" id="username" placeholder="Enter Location" onChange={ e => setLocation(e.target.value)}/>
            <Message message={locationErrorMessage} type="Negative"/>
            <h2>Password</h2>
            <p>Input a password. Make it secure but memorable, to keep your account safe.</p>
            <input type="password" id="username" placeholder="Enter Password" onChange={ e => setPassword(e.target.value)}/>
            <Message message={passwordErrorMessage} type="Negative"/>
            <h2>Confirm Password</h2>
            <p>Re-enter your password to confirm it is correct.</p>
            <input type="password" id="username" placeholder="Confirm Password" onChange={ e => setConfirmPassword(e.target.value)}/>
            <Message message={confirmPasswordErrorMessage} type="Negative"/>
            <span className={styles.disclaimer}>
                <input type="checkbox" id="terms" onClick={e => setDisclaimerStatus(!disclaimerStatus)}/>
                <p>I agree that <i>Our Bookshelf</i> is in no way responsible for any damages caused to books lent through their website.</p>
            </span>
            <input type="submit" disabled={submitDisabled} onPointerUp={handleSubmit}/>
        </div>
    );
}