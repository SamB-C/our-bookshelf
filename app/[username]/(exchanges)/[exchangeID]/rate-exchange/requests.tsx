'use server';

import { RatingType } from "@/app/(exchanges)/rate-exchange/components";
import CreateTransactions from "@/app/(transactions)/CreateTransactions";
import ReadTransactions from "@/app/(transactions)/ReadTransactions";
import { checkLogin } from "@/app/helpers";

type addRatingType = (
    user: string,
    exchangeId: number,
    rating: RatingType
) => Promise<string | void>

/**
 * Adds a rating to an exchange.
 * @param user ID of user making rating.
 * @param exchangeId ID of exchange being rated.
 * @param rating Content of rating.
 * @returns An error message or void.
 */
export const addRating: addRatingType = async (
    user,
    exchangeId,
    rating
) => {
    // Confirm user is correct type
    if (typeof user !== 'string') {
        // Type of user is incorrect
        console.error(`Invalid type ${typeof user}. Should be string.`);
        return 'Inavlid username'
    }

    // Confirm exchangeId is correct type
    if (typeof exchangeId !== 'number') {
        // Type of exchangeId is incorrect
        console.error(`Invalid type ${typeof exchangeId}. Should be string.`);
        return 'Inavlid exchangeId'
    }

    // Get userId
    const userId = await ReadTransactions.getUserIdT(user);
    // Return error if user doesn't exist
    if (typeof userId === 'string') {
        return userId
    }

    checkLogin(userId);

    // Get user's role
    const exchange = await ReadTransactions.getExchangeT(exchangeId);
    if (exchange === null) {
        return "Exchange doesn't exist";
    }
    const role = exchange.BorrowerID === userId ? "Borrowing" : "Lending";

    // Make rating
    await CreateTransactions.createRatingT(
        exchangeId,
        userId,
        role,
        rating
    );

    // Redirect user to home page.
}