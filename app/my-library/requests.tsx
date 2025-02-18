'use server';

import { getBooks } from "@/app/(accounts)/account-page/requests";
import ReadTransactions from "@/app/(transactions)/ReadTransactions";
import { checkLogin } from "@/app/helpers";
import { GroupsType } from "@/app/my-library/components";
import { BookType } from "@/app/types";

// Define requests made by my library component

// Type for getGroupsObjects
type getGroupsObjectsType = (
    userId: number
) => Promise<GroupsType>;

/**
 * Forms a GroupsType object for a given user. Must be called with
 * a valid userId.
 * @param userId Id of user to get groups of.
 * @returns A promise of a list of GroupsType objects.
 */
export const getGroupsObjects: getGroupsObjectsType = async (userId: number) => {
    // Get data about groups
    const groupsData = await ReadTransactions.getGroupsT(userId);
    // Convert to GroupsType object
    return groupsData.map(group => {
        return {
            groupId: group.GroupID,
            name: group.Name,
            books: group.BooksInGroup.map(bookInGroup => {
                return bookInGroup.BookID;
            })
        }
    });
}

// Type for getGroups request
type getGroupsType = (
    username: string
) => Promise<string | {
    groups: GroupsType,
    books: Array<BookType>
}>

/**
 * Gets all books and all groups for a user and returns them. Private ->
 * If user not logged in, they are redirected to login page.
 * @param username Username of user to get groups and books for.
 * @returns A list of groups, and a list of books.
 */
export const getGroups: getGroupsType = async (username) => {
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

    // Check if logged in
    checkLogin(userId);

    // Get the groups data
    const groups = await getGroupsObjects(userId);

    // Get the books data
    const books = await getBooks(username);
    if (typeof books === 'string') {
        // Should never be called as username is 
        // definately valid.
        return books;
    }

    // Return data
    return {
        groups: groups,
        books: books
    }
}