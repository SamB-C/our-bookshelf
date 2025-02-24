'use server';
// Define requests to change user's details

import ReadTransactions from "@/app/(transactions)/ReadTransactions";
import UpdateTransactions from "@/app/(transactions)/UpdateTransactions";
import { checkEmail, checkLogin } from "@/app/helpers";

/**
 * Changes a user's username. If username already taken, returns an error.
 * @param oldUsername Username to change from.
 * @param newUsername Username to change to.
 * @returns Error message or updated record.
 */
export const changeUsername = async (oldUsername: string, newUsername: string) => {
    //Confirm oldUsername is correct type
    if (typeof oldUsername !== 'string') {
        // Type of oldUsername is incorrect
        console.error(`Invalid type ${typeof oldUsername}. Should be string.`);
        return 'Inavlid username'
    }
    //Confirm newUsername is correct type
    if (typeof newUsername !== 'string') {
        // Type of newUsername is incorrect
        console.error(`Invalid type ${typeof newUsername}. Should be string.`);
        return 'Inavlid username'
    }
    
    // Get user id
    const userId = await ReadTransactions.getUserIdT(oldUsername);
    if (typeof userId === 'string') {
        // userId contains error message
        return userId
    }

    checkLogin(userId);

    // Update username
    return await UpdateTransactions.updateUsernameT(userId, newUsername)
}


export type NewUserData = { Email : string }
    | { Location: string }
    | { 
        HashedPassword: string,
        Salt: string
    }

/**
 * Checks that username is valid and updates user with data passed in.
 * @param username Username of user to update data for.
 * @param newData Data to update.
 * @returns An error message or the updated record.
 */
const updateUser = async (username: string, newData: NewUserData) => {
    //Confirm username is correct type
    if (typeof username !== 'string') {
        // Type of username is incorrect
        console.error(`Invalid type ${typeof username}. Should be string.`);
        return 'Inavlid username'
    }

    // Get user id
    const userId = await ReadTransactions.getUserIdT(username);
    if (typeof userId === 'string') {
        // userId contains error message
        return userId
    }

    return await UpdateTransactions.updateUserDetailsT(userId, newData)
}

/**
 * Updates the user's email address. If email is not valid, returns an
 * error. If the username isn't valid, returns an error.
 * @param username Username of user to update email of.
 * @param email Email to update to.
 * @returns An error message or the updated record.
 */
export const changeEmail = async (username: string, email: string) => {
    // Confirm email is correct type
    if (typeof email !== 'string') {
        // Type of email is incorrect
        console.error(`Invalid type ${typeof email}. Should be string.`);
        return 'Inavlid username'
    }

    // Validate email
    const validEmail = checkEmail(email);
    if (validEmail !== true) {
        return validEmail;
    }

    return await updateUser(username, {Email: email})
}

/**
 * Updates the user's location. If the username isn't valid, 
 * returns an error.
 * @param username Username of user to update location of.
 * @param location Location to update to.
 * @returns An error message or the updated record.
 */
export const changeLocation = async (username: string, location: string) => {
    // Confirm location is correct type
    if (typeof location !== 'string') {
        // Type of location is incorrect
        console.error(`Invalid type ${typeof location}. Should be string.`);
        return 'Inavlid username'
    }

    // Update location
    return await updateUser(username, {Location: location})
}

/**
 * Change a user's password and salt if the old password is correct. If not, 
 * returns an error.
 * @param username Username of user to update password of.
 * @param oldHashedPassword Password used for verification.
 * @param newHashedPassword Password to change to.
 * @param salt Salt to change to.
 * @returns The updated record or an error message.
 */
export const changePassword = async (
    username: string,
    oldHashedPassword: string,
    newHashedPassword: string,
    salt: string
) => {
    // Confirm oldHashedPassword is correct type
    if (typeof oldHashedPassword !== 'string') {
        // Type of oldHashedPassword is incorrect
        console.error(`Invalid type ${typeof oldHashedPassword}. Should be string.`);
        return 'Inavlid username'
    }
    
    // Confirm newHashedPassword is correct type
    if (typeof newHashedPassword !== 'string') {
        // Type of newHashedPassword is incorrect
        console.error(`Invalid type ${typeof newHashedPassword}. Should be string.`);
        return 'Inavlid username'
    }

    // Confirm salt is correct type
    if (typeof salt !== 'string') {
        // Type of salt is incorrect
        console.error(`Invalid type ${typeof salt}. Should be string.`);
        return 'Inavlid salt'
    }

    //Confirm username is correct type
    if (typeof username !== 'string') {
        // Type of username is incorrect
        console.error(`Invalid type ${typeof username}. Should be string.`);
        return 'Inavlid username'
    }

    // Get user id
    const userId = await ReadTransactions.getUserIdT(username);
    if (typeof userId === 'string') {
        // userId contains error message
        return userId
    }

    // Check old password is correct
    const password = await ReadTransactions.getUserPasswordT(userId);
    if (oldHashedPassword !== password) {
        return 'Incorrect password';
    }

    // Update password
    return await updateUser(username, {
        HashedPassword: newHashedPassword,
        Salt: salt
    });
}