'use server'

import { NewUserData } from "@/app/(accounts)/account-details/requests";
import { prisma } from "@/src/lib/prisma";

// Define queries that update entries in the database

/**
 * Updates a user's username. If the username is already taken, instead
 * returns an error.
 * @param userId ID of user to change username of.
 * @param newUsername Username to change to.
 * @returns Error message or updated record.
 */
const updateUsernameT = async (userId: number, newUsername: string) => {
    const result = await prisma.$transaction(async (prs) => {
        // Check if username exists
        const usernameExists = await prs.users.findFirst({
            where: {
                Username: newUsername
            }
        });
        if (usernameExists !== null) {
            return 'Username already exists';
        }

        // Update username
        const newUserRecord = await prs.users.update({
            where: {
                UserID: userId
            },
            data: {
                Username: newUsername
            }
        });
        return newUserRecord
    })
    return result;
}

/**
 * Updates the last login of the given user.
 * @param userId ID of user to update last login for.
 * @param newLastLogin Value to update last login to.
 * @returns The updated record.
 */
const updateLastLoginT = async (userId: number, newLastLogin: string) => {
    const newRecord = await prisma.users.update({
        data: {
            LastLogin: newLastLogin
        },
        where: {
            UserID: userId
        }
    });
    return newRecord;
}

/**
 * Updates either the email, location or password of a user.
 * @param userId ID of user to update.
 * @param newData Object of data to update.
 * @returns Updated user.
 */
const updateUserDetailsT = async (userId: number, newData: NewUserData) => {
    const newUserDetails = await prisma.users.update({
        data: newData,
        where: {
            UserID: userId
        }
    });
    return newUserDetails
}

/**
 * Updates the start date or the return date for an exchange.
 * Sets both user agreements to false.
 * @param exchangeId Id of exchange to change start/end date of.
 * @param newDateData Data containing which date to change and the 
 * date to change it to.
 */
const updateDateT = async (
    exchangeId: number,
    newDateData: {LendingDate: string} | {ReturnDate: string}
) => {
    return await prisma.exchanges.update({
        data: {
            ...newDateData,
            AgreedByBorrower: false,
            AgreedByLender: false
        },
        where: {
            ExchangeID: exchangeId
        }
    })
}

/**
 * Updates a list of exchanges from current to complete.
 * @param userId Id of user to update exchanges for.
 * @param exchangeIds Ids of exchanges to update.
 */
const updateExchangesToCompleteT = async (
    userId: number,
    exchangeIds: Array<number>
) => {
    await prisma.exchanges.updateMany({
        where: {
            OR: [
                {
                    LenderID: userId
                },
                {
                    BorrowerID: userId
                }
            ],
            ExchangeID: {in: exchangeIds}
        },
        data: {
            Status: "Complete"
        }
    })
}

/**
 * Sets a user agreed to an exchange. If both users have agreed,
 * sets the status to "Current".
 * @param exchangeId ID of exchange to agree to.
 * @param newData Data to change.
 * @returns The updated exchange record.
 */
const agreeToExchangeT = async (
    exchangeId: number,
    newData: {AgreedByLender: boolean} | {AgreedByBorrower: boolean}
        | {AgreedByLender: boolean, Status: 'Current'}
        | {AgreedByBorrower: boolean, Status: 'Current'}
) => {
    const newExchange = await prisma.exchanges.update({
        data: newData,
        where: {
            ExchangeID: exchangeId
        }
    });
    return newExchange
}

const UpdateTransactions = {
    updateUsernameT,
    updateLastLoginT,
    updateUserDetailsT,
    updateDateT,
    updateExchangesToCompleteT,
    agreeToExchangeT
};

export default UpdateTransactions;