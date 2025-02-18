'use server';

import ReadTransactions from "@/app/(transactions)/ReadTransactions";
import { checkLogin, convertToExchangeType } from "@/app/helpers";
import { ExchangeType } from "@/app/types";

// Define the requests shared between exchange pages

type getExchangeType = (
    username: string,
    otherUser: string,
    exchangeId: number
) => Promise<ExchangeType | string>

/**
 * Gets an exchange as an exchange type.
 * @param username First user in exchange's username.
 * @param otherUser Second user in exchange's username.
 * @param exchangeId ID of exchange.
 * @returns A promise of an exchange type or an error message.
 */
export const getExchange: getExchangeType = async (username, otherUser, exchangeId) => {
    //Confirm username is correct type
    if (typeof username !== 'string') {
        // Type of username is incorrect
        console.error(`Invalid type ${typeof username}. Should be string.`);
        return 'Inavlid username'
    }

    //Confirm otherUser username is correct type
    if (typeof otherUser !== 'string') {
        // Type of username is incorrect
        console.error(`Invalid type ${typeof otherUser}. Should be string.`);
        return 'Inavlid second username'
    }

    //Confirm exchangeId username is correct type
    if (typeof exchangeId !== 'number') {
        // Type of username is incorrect
        console.error(`Invalid type ${typeof exchangeId}. Should be number.`);
        return 'Inavlid exchange ID';
    }

    // Get user id
    const userId = await ReadTransactions.getUserIdT(username);
    if (typeof userId === 'string') {
        // userId contains error message
        return userId
    }

    // Get other user id
    const otherUserId = await ReadTransactions.getUserIdT(otherUser);
    if (typeof otherUserId === 'string') {
        // userId contains error message
        return otherUserId
    }

    // Check if user is logged in
    checkLogin(userId)

    const exchange = await ReadTransactions.getExchangeT(userId, otherUserId, exchangeId);
    if (exchange === null) {
        return "Exchange doesn't exist";
    }

    const convertedExchange = (await convertToExchangeType([exchange]))[0];

    return convertedExchange;
}