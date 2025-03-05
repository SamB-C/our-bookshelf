'use server';
import CreateTransactions from "@/app/(transactions)/CreateTransactions";
import ReadTransactions from "@/app/(transactions)/ReadTransactions";
import { checkLogin } from "@/app/helpers";
import { BookType } from "@/app/types";
import DatabaseTypes from "@/src/types/entityTypes";
import { redirect } from "next/navigation";
import { IndividualRatingDisplayProps, RecentRatingObject } from "./components";
// Define requests for account page

/**
 * Gets the ratings that are about (in comparison to by) a user
 * given the user id.
 * @param userId The user to get ratings about.
 * @returns A list of ratings.
 */
const getRatingsAboutUser = async (userId: number) => {
    // Get complete exchanges
    const completeExchanges = await ReadTransactions.getExchangesT(userId, "Complete");
    if (completeExchanges.length === 0) {
        return []
    }

    const ratings: Array<DatabaseTypes["Ratings"]> = [];
    // Get rating about user for each exchange 
    for (let exchange of completeExchanges) {
        // Get all ratings (made for and about user)
        const allRatings = await ReadTransactions.getRatingsT(exchange.ExchangeID);
        // If no ratings, return null
        if (allRatings.length === 0) {
            continue
        }
        // Filter ratings to only be ratings about user
        const ratingsAboutUser = allRatings.filter(rating => {
            return rating.AccountID !== userId
        });
        // Continue to next exchange if no rating exists
        if (ratingsAboutUser.length === 0) {
            continue
        }
        ratings.push(ratingsAboutUser[0])
    }
    
    return ratings
}

// Define type for getCombinedRatings request
export type getCombinedRatingsType = (
    username: string
) => Promise<
    Array<IndividualRatingDisplayProps>
    | string
>

/**
 * Gets the combined ratings about a user for the CombinedRatingsDisplay
 * Component.
 * @param username User to get ratings about.
 * @returns Error message or a list of IndividualRatingDisplayProps objects
 */
export const getCombinedRatings: getCombinedRatingsType = async (
    username: string
) => {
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
    
    // Get all ratings about user
    const allRatings = await getRatingsAboutUser(userId)
    if (allRatings.length === 0) {
        return []
    }

    // Turn each rating into a Recent Rating object and sort
    // by whether user was lending or borrowing
    const recentRatingsLending = [];
    const recentRatingsBorrowing = [];
    for (let rating of allRatings) {
        // Get all requirements and whether they were met
        const requirementsMet = await ReadTransactions.getRequirementsMetT(rating.RatingID);
        // Convert to recent rating object
        const recentRating: RecentRatingObject = {
            starRating: rating.StarRating,
            specificRequirements: requirementsMet.map(requirementMet => {
                // Convert query result into correct form for recent rating object
                return {
                    requirement: requirementMet.SpecificRequirements.Requirement,
                    met: requirementMet.RequirementMet
                }
            }),
            comment: rating.Comment
        }
        // Sort by role
        if (rating.UserRole === "Lending") {
            // User making rating -> Lending
            // So this user was Borrowing
            recentRatingsBorrowing.push(recentRating)
        } else {
            // User making rating -> Borrowing
            // So this user was Lending
            recentRatingsLending.push(recentRating)
        }
    }

    // Calculate average star rating for both roles
    const lendingAvg = recentRatingsLending.reduce((acc, rating) => {
        return acc + rating.starRating
    }, 0) / recentRatingsLending.length;
    const borrowingAvg = recentRatingsBorrowing.reduce((acc, rating) => {
        return acc + rating.starRating
    }, 0) / recentRatingsBorrowing.length;
    
    // Return data in form required by CombinedRatings component
    const returnData: Array<IndividualRatingDisplayProps> = [
        {
            role: "Lending",
            ratings: {
                overallRating: lendingAvg,
                pastRatings: recentRatingsLending
            }
        },
        {
            role: "Borrowing",
            ratings: {
                overallRating: borrowingAvg,
                pastRatings: recentRatingsBorrowing
            }
        }
    ];

    return returnData
}

// Type for getLocation request function
export type getLocationType = (
    user: string
) => Promise<string>;

/**
 * Gets the location of an existing user.
 * @param user Username of user to get location of.
 * @returns Location or error message.
 */
export const getLocation: getLocationType = async (user: string) => {
    // Find id of user (to catch error if user doesn't exist)
    const userId = await ReadTransactions.getUserIdT(user);
    if (typeof userId === 'string') {
        return userId
    }
    // Get location of user
    const location = await ReadTransactions.getUserLocationT(userId);
    return location.Location
}

// Type for getBooks request function
export type getBooksType = (
    user: string
) => Promise<Array<BookType> | string>;

/**
 * Gets all the books that a user owns and returns them in
 * the Book Type format.
 * @param user User to get books of.
 * @returns A list of book objects or an error message.
 */
export const getBooks: getBooksType = async (user) => {
    // Find id of user (to catch error if user doesn't exist)
    const userId = await ReadTransactions.getUserIdT(user);
    if (typeof userId === 'string') {
        return userId
    }
    // Find books for this user
    const groupOfBooks = await ReadTransactions.getBooksT(userId);
    // Convert into a list of book obects
    const bookObjects = groupOfBooks[0].BooksInGroup.map(book => {
        // For each book
        return {
            // Get Books entity details from book.Books
            bookID: book.Books.BookID,
            title: book.Books.Title,
            author: book.Books.Author,
            /* List of tags in book.Books.TagsInBook is in format 
            {
                Tags: { Tag: string }
            }[]
            Convert into list of strings. 
            */
            tags: book.Books.TagsInBook.map(tag => tag.Tags.Tag),
            // Get User details from groupOfBooks[0].Users
            location: groupOfBooks[0].Users.Location,
            user: groupOfBooks[0].Users.Username
        };
    });
    // Return list of books
    return bookObjects;
}


export type createExchangeType = (
    user: string,
    otherUser: string,
    bookId: number
) => Promise<string | void>;

/**
 * Creates an exchange for the given book, and redirects the
 * user to that page. If user not logged in, request fails.
 * @param user Username of logged in user (borrower).
 * @param otherUser Username of user who owns the book (lender).
 * @param bookId Book the exchange is about.
 * @returns void
 */
export const createExchange: createExchangeType = async (user, otherUser, bookId) => {
    // Confirm user is correct type
    if (typeof user !== 'string') {
        // Type of user is incorrect
        console.error(`Invalid type ${typeof user}. Should be string.`);
        return 'Inavlid username'
    }

    //Confirm otherUser is correct type
    if (typeof otherUser !== 'string') {
        // Type of otherUser is incorrect
        console.error(`Invalid type ${typeof otherUser}. Should be string.`);
        return 'Inavlid username'
    }

    //Confirm bookId is correct type
    if (typeof bookId !== 'number') {
        // Type of bookId is incorrect
        console.error(`Invalid type ${typeof bookId}. Should be string.`);
        return 'Inavlid bookId'
    }

    // Get userId of both users
    const userId = await ReadTransactions.getUserIdT(user);
    const otherUserId = await ReadTransactions.getUserIdT(otherUser);
    // Return error message if either user doens't exist
    if (typeof userId === 'string') {
        return userId
    } else if (typeof otherUserId === 'string') {
        return otherUserId
    }

    checkLogin(userId);

    // Check if book exists
    const book = await ReadTransactions.getBooksFromIdsT([bookId]);
    if (book.length === 0) {
        // Book doesn't exist
        return "Book doesn't exist"
    }

    const userBooks = await getBooks(otherUser);
    if (typeof userBooks === 'string') {
        return userBooks
    }
    const userOwnsBook = userBooks.filter(book => {
        return book.bookID === bookId
    }).length !== 0;
    if (!userOwnsBook) {
        return `User ${otherUser} doesn't own book with ID ${bookId}`
    }


    const newExchange = await CreateTransactions.createNewExchangeT(
        userId,
        otherUserId,
        bookId
    )

    // Redirect user to create new exchange page using exchange id.
    redirect(`/${user}/${newExchange.ExchangeID}/create-terms-of-exchange`);
}