'use server';

import CreateTransactions from "@/app/(transactions)/CreateTransactions";
import DeleteTransactions from "@/app/(transactions)/DeleteTransactions";
import ReadTransactions from "@/app/(transactions)/ReadTransactions";
import { getBooks } from "@/app/[username]/(accounts)/account-page/requests";
import { GroupsType, selectedOptionsType } from "@/app/[username]/my-library/components";
import { checkLogin } from "@/app/helpers";
import { BookType } from "@/app/types";

// Define requests made by my library component

// Type for getGroupsObjects
export type getGroupsObjectsType = (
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
export type getGroupsType = (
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


export type manageBookType = (
    selectedOptions: selectedOptionsType,
    bookID: number,
    user: string
) => Promise<string | Array<string> | void>;

/**
 * Updates which groups a book is in.
 * @param selectedOptions Object showing which groups a book
 * should be in.
 * @param bookID ID of book to set groups for.
 * @param user ID of user who owns the book.
 * @returns Error message or void.
 */
export const manageBook: manageBookType = async (
    selectedOptions,
    bookID,
    user
) => {
    // Confirm user is correct type
    if (typeof user !== 'string') {
        // Type of user is incorrect
        console.error(`Invalid type ${typeof user}. Should be string.`);
        return 'Inavlid username'
    }

    // Confirm bookID is correct type
    if (typeof bookID !== 'number') {
        // Type of bookID is incorrect
        console.error(`Invalid type ${typeof bookID}. Should be number.`);
        return 'Inavlid bookID'
    }

    // Get userId
    const userId = await ReadTransactions.getUserIdT(user);
    // Return error if user doesn't exist
    if (typeof userId === 'string') {
        return userId
    }

    checkLogin(userId);

    // Get ids of all groups user owns
    const userGroups = (await ReadTransactions.getGroupsT(userId));

    // Determine which groups the book is in
    const groups: Array<number> = [];
    const errors: Array<string> = [];
    Object.keys(selectedOptions).forEach(groupName => {
        // Find id of group
        const groupData = userGroups.filter(group => group.Name === groupName)
        if (groupData.length === 0) {
            errors.push(`Group ${groupName} doesn't exist`)
        }

        // Determine if group needs to be added or removed
        if (selectedOptions[groupName] === true) {
            groups.push(groupData[0].GroupID);
        }
    });

    // By default add back on My Books group.
    const myBooksGroupId = await ReadTransactions.getMyBooksGroupIdT(userId);
    if (myBooksGroupId === undefined) {
        return "User has no group called My Books"
    }
    groups.push(myBooksGroupId);
    console.log(groups);

    // Check for errors
    if (errors.length !== 0) {
        return errors
    }

    // Remove book from all groups then add books to all groups
    await DeleteTransactions.deleteBookFromGroupsT(
        userId,
        bookID,
        userGroups.map(group => group.GroupID)
    );
    await CreateTransactions.addBookToGroupT(
        bookID,
        groups
    )
}


export type createGroupType = (
    username: string,
    groupName: string
) => Promise<string | void>

/**
 * Creates a group for a user.
 * @param username Username of user to create group for.
 * @param groupName Name of group to create.
 * @returns Success or error message.
 */
export const createGroup: createGroupType = async (
    username,
    groupName
) => {
    // Confirm username is correct type
    if (typeof username !== 'string') {
        // Type of username is incorrect
        console.error(`Invalid type ${typeof username}. Should be string.`);
        return 'Inavlid username'
    }

    // Confirm groupName is correct type
    if (typeof groupName !== 'string') {
        // Type of groupName is incorrect
        console.error(`Invalid type ${typeof groupName}. Should be string.`);
        return 'Inavlid group name'
    }

    // Get userId
    const userId = await ReadTransactions.getUserIdT(username);
    // Return error if user doesn't exist
    if (typeof userId === 'string') {
        return userId
    }

    checkLogin(userId);

    // Prevent duplicate group names for a user
    const myGroups = (await ReadTransactions.getGroupsT(userId))
        .map(group => group.Name);

    if (myGroups.includes(groupName)) {
        return "Group with this name already exists."
    }

    await CreateTransactions.createGroupT(userId, groupName);

    return 'Created Successfully'
}


export type addBookType = (
    username: string,
    title: string,
    author: string,
    tags: Array<string>
) => Promise<string>

/**
 * Creates a new book for a user. Adds that book to their
 * "My Books" group.
 * @param username Username of user creating book.
 * @param title Title of book to create.
 * @param author Author of book to create.
 * @param tags Tags to be added to book.
 * @returns An error or success message.
 */
export const addBook: addBookType = async (
    username,
    title,
    author,
    tags
) => {
    // Confirm username is correct type
    if (typeof username !== 'string') {
        // Type of username is incorrect
        console.error(`Invalid type ${typeof username}. Should be string.`);
        return 'Inavlid username'
    }

    // Confirm title is correct type
    if (typeof title !== 'string') {
        // Type of title is incorrect
        console.error(`Invalid type ${typeof title}. Should be string.`);
        return 'Inavlid title'
    }

    // Confirm author is correct type
    if (typeof author !== 'string') {
        // Type of author is incorrect
        console.error(`Invalid type ${typeof author}. Should be string.`);
        return 'Inavlid author'
    }

    // Get userId
    const userId = await ReadTransactions.getUserIdT(username);
    // Return error if user doesn't exist
    if (typeof userId === 'string') {
        return userId
    }

    checkLogin(userId);

    // Create book
    CreateTransactions.createBookT(
        userId,
        title,
        author,
        tags
    );

    return 'Created Successfully';
}


export type deleteBookType = (
    bookID: number,
    user: string
) => Promise<string | void>

/**
 * Deletes a book.
 * @param bookID ID of book to delete.
 * @param user Username of user deleting book.
 * @returns An error message or void.
 */
export const deleteBook: deleteBookType = async (
    bookID, 
    user
) => {
    // Confirm user is correct type
    if (typeof user !== 'string') {
        // Type of user is incorrect
        console.error(`Invalid type ${typeof user}. Should be string.`);
        return 'Inavlid username'
    }

    // Confirm bookID is correct type
    if (typeof bookID !== 'number') {
        // Type of bookID is incorrect
        console.error(`Invalid type ${typeof bookID}. Should be number.`);
        return 'Inavlid bookID';
    }

    // Get userId
    const userId = await ReadTransactions.getUserIdT(user);
    // Return error if user doesn't exist
    if (typeof userId === 'string') {
        return userId
    }

    checkLogin(userId);

    // Check if user owns this book
    const books = await getBooks(user)
    if (typeof books === 'string') {
        // Error message so return
        return books
    }
    const userOwnsBook = books
        .filter(book => book.bookID === bookID)
        .length !== 0
    if (!userOwnsBook) {
        return `User ${user} doesn't own book ${bookID}`;
    }

    // Delete book
    DeleteTransactions.deleteBookT(bookID);
}



export type deleteGroupType = (
    user: string,
    groupName: string
) => Promise<string | void>


export const deleteGroup: deleteGroupType = async (
    user,
    groupName
) => {
    // Confirm user is correct type
    if (typeof user !== 'string') {
        // Type of user is incorrect
        console.error(`Invalid type ${typeof user}. Should be string.`);
        return 'Inavlid username'
    }
    
    // Confirm groupName is correct type
    if (typeof groupName !== 'string') {
        // Type of groupName is incorrect
        console.error(`Invalid type ${typeof groupName}. Should be string.`);
        return 'Inavlid group name'
    }

    // Confirm groupName is not "My Books"
    if (groupName === "My Books") {
        return 'Cannot delete group "My Books".'
    }

    // Get userId
    const userId = await ReadTransactions.getUserIdT(user);
    // Return error if user doesn't exist
    if (typeof userId === 'string') {
        return userId
    }

    checkLogin(userId);

    // Delete the group
    await DeleteTransactions.deleteGroupT(userId, groupName);
}