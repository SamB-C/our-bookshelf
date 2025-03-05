'use server';

import ReadTransactions from "@/app/(transactions)/ReadTransactions";
import { checkLogin } from "@/app/helpers";
import { BookType } from "@/app/types";

// Define the search algorithm

export type getSearchResultsType = (
    username: string,
    title: string,
    tags: Array<string>
) => Promise<Array<BookType> | string>

/**
 * Gets the 
 * @param username 
 * @param title 
 * @param tags 
 * @returns 
 */
export const getSearchResults: getSearchResultsType = async (username, title, tags) => {
    // Confirm title is correct type
    if (typeof title !== 'string') {
        // Type of title is incorrect
        console.error(`Invalid type ${typeof title}. Should be string.`);
        return 'Inavlid title'
    }

    // Confirm tags are correct type
    for (let tag of tags) {
        if (typeof tag !== 'string') {
            // Type of title is incorrect
            console.error(`Invalid type ${typeof tag}. Should be string.`);
            return 'Inavlid tag'
        }
    }

    //Confirm tags is correct type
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

    checkLogin(userId);

    // Get books with matching title
    const booksWithTitle = await ReadTransactions.getBooksWithTitleT(title)
    if (booksWithTitle.length === 0) {
        return []
    }
    const books = await ReadTransactions.getBooksFromIdsT(booksWithTitle)

    // Remove books without correct tags
    const booksCorrectTags = books.filter(book => {
        let fullMatch = true;
        tags.forEach(tag => {
            if (!book.tags.includes(tag)) {
                fullMatch = false;
            }
        });
        return fullMatch
    })

    // Order by location
    const matchingLocation: Array<BookType> = [];
    const otherLocation: Array<BookType> = [];
    const userLocation = (await ReadTransactions.getUserLocationT(userId)).Location;
    booksCorrectTags.forEach(book => {
        if (book.location === userLocation) {
            matchingLocation.push(book);
        } else {
            otherLocation.push(book);
        }
    });

    // Add the two lists and return
    return matchingLocation.concat(otherLocation);
}

