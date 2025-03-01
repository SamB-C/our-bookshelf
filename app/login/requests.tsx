'use server'
// Define the requests for the login page
import ReadTransactions from '@/app/(transactions)/ReadTransactions';
import UpdateTransactions from '@/app/(transactions)/UpdateTransactions';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export type loginAttemptType = (
    username: string,
    password: string
) => Promise<string>;

/**
 * Compares the hashed password with the hashed password stored in the database.
 * If successful, the user is redirected to the home page.
 * @param username - The username of the user to attempt to log in
 * @param password - The hashed password being used to attempt to log in
 * @returns - That userame or password is indirect.
 */
export const loginAttempt: loginAttemptType = async (username, password) => {
    if (typeof username !== 'string') {
        // Type of username is incorrect
        console.error(`Invalid type ${typeof username}. Should be string.`);
        return 'Invalid username';
    } else if (typeof password !== 'string') {
        // Type of password is incorrect
        console.error(`Invalid type ${typeof password}. Should be string.`);
        return 'Invalid password';
    }

    // Get user id
    const userId = await ReadTransactions.getUserIdT(username);
    if (typeof userId === 'string') {
        // userId contains error message
        return userId
    }

    // Get the user's hashed password.
    const hashedPassword = await ReadTransactions.getUserPasswordT(userId);

    // Check if password is incorrect
    if (hashedPassword !== password) {
        return 'Incorrect username or password';
    }

    // Password correct - update time of last login
    const newLastLogin = (new Date()).toISOString();
    await UpdateTransactions.updateLastLoginT(userId, newLastLogin);

    // Add username to cookies
    (await cookies()).set({
        name: 'username',
        value: username,
        // Set max age of cookie to match session time limit
        maxAge: process.env.SESSION_TIME_LIMIT * 3600,
        // Ensure the cookie can only be used on this site
        sameSite: 'strict'
    });

    redirect(`/${username}/current-exchanges`);
};


export type getUserSaltT = (
    username: string
) => Promise<string>

/**
 * Gets the salt of a user. If username is of invalid type, or username doesn't exist,
 * appropriate error message is thrown.
 * @param username - Username of user to get salt for.
 * @returns Salt | "Username doesn't exist" | "Inavlid username".
 */
export const getUserSalt: getUserSaltT = async (username) => {
    if (typeof username !== 'string') {
        // Type of username is incorrect
        console.error(`Invalid type ${typeof username}. Should be string.`);
        return 'Inavlid username'
    } else {
        // Perform transaction to get salt
        return await ReadTransactions.getUserSaltT(username);
    }
};
