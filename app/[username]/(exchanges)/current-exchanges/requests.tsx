'use server';

import ReadTransactions from "@/app/(transactions)/ReadTransactions";
import UpdateTransactions from "@/app/(transactions)/UpdateTransactions";
import { ExchangeRecord, checkLogin, convertToExchangeType } from "@/app/helpers";
import { revalidatePath } from "next/cache";
import { ExchangesType } from "./components";

// Define the request to get pending, current and complete exchanges

type filterByOtherUserType = (
    exchanges: Array<ExchangeRecord>,
    otherUserId: number
) => Array<ExchangeRecord>

/**
 * Filters out exchanges that don't include the specified user.
 * @param exchanges The exchanges to filter.
 * @param otherUserId The userId to filter by.
 * @returns Exchanges that include the specified user.
 */
const filterByOtherUser: filterByOtherUserType = (exchanges, otherUserId) => {
    return exchanges.filter(exchange => {
        if (exchange.LenderID === otherUserId 
            || exchange.BorrowerID === otherUserId) {
                // Includes both users so don't filter out
                return true
        }
        return false
    })
}

/**
 * Updates all a user's current exchanges to complete if their end date is before the current date.
 * @param userId Id of user to udpate.
 */
const udpateCurrentExchanges = async (userId: number) => {
    // Get current exchanges
    const currentExchanges = await ReadTransactions.getExchangesT(userId, "Current");
    // Find exchange ID of exchanges that should be complete
    const currentTime = (new Date()).getTime()
    const completedExchanges = currentExchanges
        .filter(exchange => {
            return exchange.ReturnDate.getTime() < currentTime
        })
        .map(exchange => exchange.ExchangeID);
    // Update these exchanges to be complete
    await UpdateTransactions.updateExchangesToCompleteT(userId, completedExchanges)
}


export type getExchangesType = (
    username: string,
    otherUser: string | null
) => Promise<ExchangesType | string>

/**
 * Gets the pending, current, and complete exchanges for a user. If a second
 * user is supplied, then only returns the exchanges between the two users.
 * Exchanges that already have a rating are not returned.
 * @param username User requesting the exchanges.
 * @param otherUser Optional user. If added, all returned exchanges are between
 * this user and the other user.
 * @returns A promise of a list of exchanges for each state.
 */
export const getExchanges: getExchangesType = async (username, otherUser) => {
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

    // Check if user is logged in
    checkLogin(userId)

    // Update current exchanges that are now complete
    await udpateCurrentExchanges(userId);

    const pendingExchanges = await ReadTransactions.getExchangesT(userId, "Pending");
    const currentExchanges = await ReadTransactions.getExchangesT(userId, "Current");
    const completeExchanges = await ReadTransactions.getExchangesT(userId, "Complete");

    // Filter out exchanges where user has already made rating
    const completeExchangesNoRatingByUser: Array<ExchangeRecord> = [];
    for (let exchange of completeExchanges) {

        // Get ratings for that exchange
        const ratingsForExchange = await ReadTransactions.getRatingsT(exchange.ExchangeID);
        if (ratingsForExchange.length === 0) {
            completeExchangesNoRatingByUser.push(exchange);
            continue;
        }
        
        // Determine if user has made rating for this exchange already
        let userHasMadeRating = false;
        ratingsForExchange.forEach(rating => {
            if (rating.AccountID === userId) {
                userHasMadeRating = true
            }
        });

        if (!userHasMadeRating) {
            completeExchangesNoRatingByUser.push(exchange);
        }
    }

    if (otherUser === null) {
        revalidatePath(`/${username}/current-exchanges`, 'page')
        // Exchanges only need to be related to the one user, so can return
        return {
            "pending": await convertToExchangeType(pendingExchanges),
            "current": await convertToExchangeType(currentExchanges),
            "complete": await convertToExchangeType(completeExchangesNoRatingByUser)
        }
    }

    // Exchanges must be related to other user also.
    if (typeof otherUser !== 'string') {
        // Type of username is incorrect
        console.error(`Invalid type ${typeof otherUser}. Should be string.`);
        return 'Inavlid username'
    }

    // Get other user id
    const otherUserId = await ReadTransactions.getUserIdT(otherUser);
    if (typeof otherUserId === 'string') {
        // otherUserId contains error message
        return otherUserId
    }

    const sharedPendingExchanges = filterByOtherUser(pendingExchanges, otherUserId);
    const sharedCurrentExchanges = filterByOtherUser(currentExchanges, otherUserId);
    const sharedCompleteExchanges = filterByOtherUser(completeExchangesNoRatingByUser, otherUserId)

    return {
        'pending': await convertToExchangeType(sharedPendingExchanges),
        'current': await convertToExchangeType(sharedCurrentExchanges),
        'complete': await convertToExchangeType(sharedCompleteExchanges)
    }
}