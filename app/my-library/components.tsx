'use client';

import { Book, DeleteButton, MultiSelect } from "../shared_components";
import { BookType } from "../types";


// Define groups object type
type GroupsType = Array<{
    groupId: number;
    name: string;
    books: Array<number>;
}>

// Define type for parameter of setGroups request function type
interface selectedOptionsType {
    [option: string]: boolean
}

// Define ManageBook's props
interface ManageBookProps {
    book: BookType;
    groups: GroupsType;
    removeContent: Function;
    setGroups: (
        selectedOptions: selectedOptionsType
    ) => void;
    deleteRequest: Function;
};


/**
 * Displays a component that allows a user to select the groups that a book is in and delete the book.
 * Also displays information about the book.
 * @param book - The book to be displayed
 * @param groups - The groups that exist in the user's library
 * @param removeContent - Function to remove the book from the DOM
 * @param setGroups - Function to set the groups that the book is in
 * @param deleteRequest - Function to delete the book from the user's library
 * @returns A react component
 */
export const ManageBook: React.FC<ManageBookProps> = ({
    book,
    groups,
    removeContent,
    setGroups,
    deleteRequest
}) => {
    // Create options object that will be passed to MultiSelect
    const options: selectedOptionsType = {};
    // Iterate through groups and add whether the book is in each group to the options object
    groups.forEach(group => {
        const groupName = group.name;
        // Check first if book is in the "My Books" group - this group should not be displayed in the MultiSelect
        if (groupName !== "My Books") {
            options[groupName] = group.books.includes(book.bookId);
        }
    })

    return (
        <div id="ManageBook" data-testid="manage-book">
            <Book book={book} />
            <MultiSelect 
                options={options} 
                buttonText="Set Groups" 
                submitHandler={setGroups} 
                errorMessage="Create a group to be able to add books to a group"
            />
            <DeleteButton 
                deleteRequest={deleteRequest}
                deleteContent={removeContent}
                warningMessage="Warning: You cannot undo this action. Deleting a book is permanent. Do you wish to proceed?"
            />
        </div>
    )
};


// Define type for ManageBooksList's props
interface ManageBooksListProps {
    books: Array<BookType>;
    groups: GroupsType;
    removeContent: (bookId: number) => void;
    setGroups: (
        selectedOptions: selectedOptionsType,
        bookId: number,
        user: string
    ) => void;
    deleteRequest: (
        bookId: number,
        user: string
    ) => void;
    user: string;
}

/**
 * Displays a list of ManageBook components for each book passed in. Defines the setGroups and 
 * deleteRequest functions for each ManageBook, passing in the bookId and user.
 * @param books - The books to be displayed.
 * @param groups - The groups that exist in the user's library.
 * @param removeContent - Function to remove the book from the DOM.
 * @param setGroups - Function to set the groups that the book is in.
 * @param deleteRequest - Function to delete the book from the user's library.
 * @param user - The user's username.
 * @returns A react component
 */
export const ManageBooksList: React.FC<ManageBooksListProps> = ({
    books,
    groups,
    removeContent,
    setGroups,
    deleteRequest,
    user
}) => {

    // Create ManageBook components for each book
    const content = books.length > 0 ? books.map((book, index) => {
        return (
            <div key={index}>
                <ManageBook 
                    book={book}
                    groups={groups}
                    removeContent={() => removeContent(book.bookId)}
                    setGroups={selectedOptions => setGroups(selectedOptions, book.bookId, user)}
                    deleteRequest={() => deleteRequest(book.bookId, user)}
                />
            </div>
        )
    }) : <p>No books in group</p>

    return (
        <div id="ManageBooksList" data-testid="manage-books-list">
            {content}
        </div>
    )
}
