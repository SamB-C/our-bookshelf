'use server';


import ReadTransactions from "@/app/(transactions)/ReadTransactions";
import { ExchangeType } from '@/app/types';
import { redirect } from 'next/navigation';


/**
 * Determines if the user's last log in was within the last hour.
 * If yes, returns that user is logged in, else redirects user to 
 * login page.
 * @param userId ID of user to check.
 * @returns True (or else redirects user)
 */
export const checkLogin = async (userId: number) => {
    // Get time of last login and current time
    const { LastLogin } = await ReadTransactions.getLastLoginT(userId)
    const currentTime = new Date();
    // Find difference in times in hours (rounded down)
    const timeDelta = Math.floor(
        (currentTime.getTime() - LastLogin.getTime())
        / (1000 * 3600)
    );
    // Return whether user is logged in
    if (timeDelta < process.env.SESSION_TIME_LIMIT) {
        return true
    } else {
        redirect('/login')
    }
}

export interface ExchangeRecord {
    Status: string;
    ExchangeID: number;
    BookID: number;
    LenderID: number;
    BorrowerID: number;
    AgreedByLender: boolean;
    AgreedByBorrower: boolean;
    LendingDate: Date;
    ReturnDate: Date;
}

type convertToExchangeTypeType = (
    exchanges: Array<ExchangeRecord>
) => Promise<Array<ExchangeType>>

/**
 * Converts a list of exchanges as records to a list of exchanges
 * in the ExchangeType
 * @param exchanges List of exchanges to convert.
 * @returns A promise of a list of converted exchanges.
 */
export const convertToExchangeType: convertToExchangeTypeType = async (exchanges) => {
    const converted: Array<ExchangeType> = [];
    for (let exchange of exchanges) {
        // Get required information to form exchange object
        const state = exchange.Status.toLowerCase();
        const book = (await ReadTransactions.getBooksFromIdsT([exchange.BookID]))[0];
        const lender = await ReadTransactions.getUsernameT(exchange.LenderID);
        const borrower = await ReadTransactions.getUsernameT(exchange.BorrowerID);
        const requirements = await ReadTransactions.getRequirementsT(exchange.ExchangeID);
        const formattedRequirements = requirements.map(requirement => {
            return {
                id: requirement.RequirementID,
                requirement: requirement.Requirement
            }
        });
        // Add to converted list
        converted.push({
            state: state,
            exchangeId: exchange.ExchangeID,
            book: book,
            users: {
                lending: lender,
                borrowing: borrower
            },
            confirmed: {
                lender: exchange.AgreedByLender,
                borrower: exchange.AgreedByBorrower
            },
            requirements: formattedRequirements,
            startDate: exchange.LendingDate.toISOString(),
            endDate: exchange.ReturnDate.toISOString()
        });
    }
    return converted;
}

export const checkEmail = (email: string) => {
    if (!email.match(/^[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,}$/)) {
        return 'Invalid email';
    } else {
        return true
    }
}