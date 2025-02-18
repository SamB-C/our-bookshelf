'use server'
// Define the requests for the login page
import ReadTransactions from '@/app/(transactions)/ReadTransactions';

/**
 * Empty
 * @param username - The username of the user to attempt to log in
 * @param password - The hashed password being used to attempt to log in
 * @returns - null
 */
export const loginAttempt = async (username: string, password: string) => {
    return null
};


/**
 * Gets the salt of a user. If username is of invalid type, or username doesn't exist,
 * appropriate error message is thrown.
 * @param username - Username of user to get salt for.
 * @returns Salt | "Username doesn't exist" | "Inavlid username".
 */
export const getUserSalt = async (username: string) => {
    if (typeof username !== 'string') {
        // Type of username is incorrect
        console.error(`Invalid type ${typeof username}. Should be string.`);
        return 'Inavlid username'
    } else {
        // Perform transaction to get salt
        return await ReadTransactions.getUserSaltT(username);
    }
};
