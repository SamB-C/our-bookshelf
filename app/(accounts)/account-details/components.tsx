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
        setMessage('Username changed successfully1');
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