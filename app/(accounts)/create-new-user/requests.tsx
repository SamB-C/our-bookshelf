'use server';

// Define requests for the create new user page

import CreateTransactions from "@/app/(transactions)/CreateTransactions";
import { checkEmail } from "@/app/helpers";
import { redirect } from "next/navigation";

/**
 * Creates a new user in the database.
 * @param username Username of new user
 * @param email Email of new user
 * @param location Location of new user
 * @param hashedPassword Password of new user
 * @param salt Salt for new user
 * @returns Success or error message
 */
export const createNewUserAttempt = async (
    username: string,
    email: string,
    location: string,
    hashedPassword: string,
    salt: string
) => {

    // Perform validation on email address
    const validEmail = checkEmail(email);
    if (validEmail !== true) {
        return validEmail;
    }

    // Create user
    const creationSuccess = await CreateTransactions.createNewUserT(
        username,
        email,
        location,
        hashedPassword,
        salt
    )

    // Check if creation successful
    if (creationSuccess !== true) {
        // Username already taken, return error msg
        return creationSuccess
    }

    // Redirect to login page
    redirect('/login');
};