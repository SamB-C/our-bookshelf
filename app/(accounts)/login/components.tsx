'use client';

// Create components for login page

// Imports
import { getUserSaltT, loginAttemptType } from "@/app/(accounts)/login/requests";
import Link from "next/link";
import React, { useState } from "react";

// Define types for Login's props
type LoginProps = {
    submissionRequest: loginAttemptType, 
    getSaltRequest: getUserSaltT
};

/**
 * Hash a password (with salt prepended) with SHA-256 and return the result.
 * @param password Password to hash
 * @param salt Salt to prepend
 * @returns Hashed password
 */
export const hashPassword = async (password: string, salt: string) => {
    // Hash password
    const hashedPasswordBytes = await crypto.subtle.digest(
        'SHA-256', 
        new TextEncoder().encode(salt + password)
    );

    // Convert to hex
    const hexes = []
    const view = new DataView(hashedPasswordBytes);
    for (let i = 0; i < view.byteLength; i += 4) {
        hexes.push(('00000000' + view.getUint32(i).toString(16)).slice(-8))
    }
    return hexes.join('');
}


/**
 * Component user uses to login to the website. Component provides input fields for username and password.
 * Upon submission, the component will call the submissionRequest function to submit the login information.
 * If the login is successful, they will be redirected to the home page, otherwise an error message will be displayed.
 * Component contains a link to the create new user page.
 * @param submissionRequest - Request function that will be called when the user submits the login form
 * @param getSaltRequest - Request function that will be called when the user submits the login form to get the salt for the 
 * user in order to hash the pasword
 * @returns React Login Component
 */
export const Login: React.FC<LoginProps> = ({ submissionRequest, getSaltRequest })  => {
    // Set state for username, password, and error message
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [errorMessage, setErrorMessage] = useState<string>("");

    /**
     * Handles a change to the username input field by updating the username state
     * @param event The change event triggering the function
     */
    const handleUsernameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setUsername(event.target.value);
    };

    /**
     * Handles a change to the password input field by updating the password state
     * @param event The change event triggering the function
     */
    const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(event.target.value);
    };

    /**
     * Handles a submission of the login form by calling the submissionRequest function, and displaying an error message
     * if needed
     * @param event The onmouseup event triggering the function
     */
    const handleSubmit = async (event: React.MouseEvent<HTMLButtonElement>) => {
        // Prevent the default form submission
        event.preventDefault();

        // Get user's salt
        const salt = await getSaltRequest(username);
        
        // Hash password
        const hashedPassword = await hashPassword(password, salt)

        // Make login request
        const loginAttemptResult = await submissionRequest(username, hashedPassword);
        // If login is successful, server will redirect user to home page
        // If not, component renders error message
        if (loginAttemptResult !== "Login Successful") {
            setErrorMessage(loginAttemptResult);
        }
    }

    // Render the login component
    return (
        <div id="Login">
            <h2>Username</h2>
            <input type="text" name="Username" placeholder="Enter Username" onChange={handleUsernameChange}/>
            <h2>Password</h2>
            <input style={{display: "block"}} type="password" name="Password" placeholder="Enter Password" onChange={handlePasswordChange}/>
            <button type="submit" id="submit_login"  disabled={!(username && password)} onMouseUp={handleSubmit}>Log in</button>
            <p>{errorMessage}</p>
            <Link href="/create-new-user">Create New User</Link>
        </div>
    );
};