'use server';

import CreateTransactions from "@/app/(transactions)/CreateTransactions";
import DeleteTransactions from "@/app/(transactions)/DeleteTransactions";
import ReadTransactions from "@/app/(transactions)/ReadTransactions";
import UpdateTransactions from "@/app/(transactions)/UpdateTransactions";
import { checkLogin, convertToExchangeType } from "@/app/helpers";
import { ExchangeType } from "@/app/types";
import { redirect } from "next/navigation";
import { getExchange } from "../../requests";

// Define requests to set the terms of the exchange.

export type changeStartDateType = (
    user: string,
    exchangeId: number,
    newStartDate: string
) => Promise<ExchangeType | string>;

/**
 * Updates the start date to a new value, if the start date is after the current
 * date. Resets both user agreements to false.
 * @param user username of user updating exchange.
 * @param exchangeId Id of exchange to update date for.
 * @param newStartDate Date to change start date to.
 * @returns Updated exchange or error message.
 */
export const changeStartDate: changeStartDateType = async (
    user,
    exchangeId,
    newStartDate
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

    // Confirm newStartDate is correct type
    if (typeof newStartDate !== 'string') {
        // Type of newStartDate is incorrect
        console.error(`Invalid type ${typeof newStartDate}. Should be string.`);
        return 'Inavlid new start date';
    }

    // Get userId
    const userId = await ReadTransactions.getUserIdT(user);
    // Return error if user doesn't exist
    if (typeof userId === 'string') {
        return userId
    }

    checkLogin(userId);

    // Check if date is after current date
    const currentDate = new Date();
    const startDate = new Date(newStartDate);
    if (startDate < currentDate) {
        return 'Start Date must be after current date';
    }

    // Update date
    const updatedExchangeRecord = await UpdateTransactions.updateDateT(exchangeId, {
        LendingDate: newStartDate
    });

    // Convert to exchange type
    const updatedExchange = await convertToExchangeType([updatedExchangeRecord]);

    return updatedExchange[0];
}


export type changeEndDateType = (
    user: string,
    exchangeId: number,
    newEndDate: string
) => Promise<ExchangeType | string>;

/**
 * Updates the end date to a new value. Resets both user agreements to false.
 * @param user username of user updating exchange.
 * @param exchangeId Id of exchange to update date for.
 * @param newEndDate Date to change start date to.
 * @returns Updated Exchange or error message
 */
export const changeEndDate: changeEndDateType = async (
    user,
    exchangeId,
    newEndDate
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

    // Confirm newEndDate is correct type
    if (typeof newEndDate !== 'string') {
        // Type of newEndDate is incorrect
        console.error(`Invalid type ${typeof newEndDate}. Should be string.`);
        return 'Inavlid new start date';
    }

    // Get userId
    const userId = await ReadTransactions.getUserIdT(user);
    // Return error if user doesn't exist
    if (typeof userId === 'string') {
        return userId
    }

    checkLogin(userId);

    // Update date
    const updatedExchangeRecord = await UpdateTransactions.updateDateT(exchangeId, {
        ReturnDate: newEndDate
    });

    // Convert to exchange type
    const updatedExchange = await convertToExchangeType([updatedExchangeRecord]);

    return updatedExchange[0];
}

export type addRequirementType = (
    user: string,
    exchangeId: number,
    requirement: string
) => Promise<ExchangeType | string>;

/**
 * Creates a new requirement and adds it to the exchange.
 * @param user ID of user adding requirement.
 * @param exchangeId ID of exchange to add requirement to.
 * @param requirement The requirement to add.
 * @returns The updated exchange or an error message.
 */
export const addRequirement: addRequirementType = async (
    user,
    exchangeId,
    requirement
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

    // Confirm requirement is correct type
    if (typeof requirement !== 'string') {
        // Type of requirement is incorrect
        console.error(`Invalid type ${typeof requirement}. Should be string.`);
        return 'Inavlid new start date';
    }

    // Get userId
    const userId = await ReadTransactions.getUserIdT(user);
    // Return error if user doesn't exist
    if (typeof userId === 'string') {
        return userId
    }

    checkLogin(userId);

    // Create the requirement
    CreateTransactions.createRequirementOnExchangeT(exchangeId, requirement);

    // Return the updated exchange
    return await getExchange(user, exchangeId);
}

export type agreeToExchangeType = (
    user: string,
    exchangeId: number
) => Promise<ExchangeType | string>

/**
 * Allows a user to agree to an exchange. If they are the second user to 
 * agree to the exchange, the exchage becomes current and the user is redirected
 * to the view exchange page for that exchange.
 * @param user ID of user agreeing to exchange.
 * @param exchangeId ID of exchange to agree to.
 * @returns Updated exchange object or an error message.
 */
export const agreeToExchange: agreeToExchangeType = async (user, exchangeId) => {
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

    // Determine if user is lender or borrower
    const exchange = await ReadTransactions.getExchangeT(exchangeId);
    if (exchange === null) {
        return "Exchange doesn't exist";
    }

    const role = exchange.LenderID === userId ? { AgreedByLender: true } : { AgreedByBorrower: true };

    // Check if both users agreed
    const mockUpdated = {...exchange, ...role};
    if (mockUpdated.AgreedByLender && mockUpdated.AgreedByBorrower) {
        // Also set role to current
        await UpdateTransactions.agreeToExchangeT(exchangeId, {
            ...role,
            Status: "Current"
        })
        // Redirect user to view exchange page.
        redirect(`/${user}/${exchangeId}/view-terms-of-exchange`);
    }

    // Update agreement but not status
    const updatedExchange = await UpdateTransactions.agreeToExchangeT(exchangeId, role);

    // Return updated exchange
    return (await convertToExchangeType([updatedExchange]))[0];
}


export type deleteSpecificRequirementType = (
    user: string,
    exchangeId: number,
    requirementId: number
) => Promise<string | ExchangeType>

export const deleteRequirement: deleteSpecificRequirementType = async (
    user,
    exchangeId,
    requirementId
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
        console.error(`Invalid type ${typeof exchangeId}. Should be number.`);
        return 'Inavlid exchangeId'
    }

    // Confirm requirementId is correct type
    if (typeof requirementId !== 'number') {
        // Type of requirementId is incorrect
        console.error(`Invalid type ${typeof requirementId}. Should be number.`);
        return 'Inavlid requirementId'
    }

    // Get userId
    const userId = await ReadTransactions.getUserIdT(user);
    // Return error if user doesn't exist
    if (typeof userId === 'string') {
        return userId
    }

    checkLogin(userId);

    // Only delete requirement if exchange is pending
    const exchange = await ReadTransactions.getExchangeT(exchangeId);
    if (exchange === null) {
        return "Exchange doens't exist"
    }
    if (exchange.Status !== "Pending") {
        return "Invalid exchangeId, exchange must be pending"
    }

    // Only delete requirement if user is involved in exchange
    if (!(exchange.LenderID === userId
        || exchange.BorrowerID === userId)) {
            return "Cannot delete requirement, user not involved in exchange"
        }
    
    // Only delete requirement if requirement is linked to exchange
    const requirements = (await convertToExchangeType([exchange]))[0].requirements
    const requirementExists = requirements
        .filter(requirement => requirement.id === requirementId)
        .length !== 0;
    if (!requirementExists) {
        return "Requirement doesn't belong to exchange";
    }

    // Delete requirement from exchange
    DeleteTransactions.deleteRequirementT(requirementId);


    // Return the updated exchange
    return await getExchange(user, exchangeId);
}


export type deletePendingExchangeType = (
    user: string,
    exchangeId: number
) => Promise<string>

/**
 * Deletes a pending exchange that the user is involved in.
 * @param user Username of user deleting an exchagne.
 * @param exchangeId ID of exchange to delete.
 * @returns Error/Success message.
 */
export const deletePendingExchange: deletePendingExchangeType = async (
    user,
    exchangeId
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

    // Delete exchange
    await DeleteTransactions.deleteExchangeT(exchangeId, userId);
    return 'Deleted successfully'
}