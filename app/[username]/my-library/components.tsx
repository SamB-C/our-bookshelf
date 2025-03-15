'use client';

import { useEffect, useState } from "react";
import bookStyles from '../../books.module.css';
import { Book, Message, ModalButton, MultiSelect, deleteStyles } from "../../shared_components";
import { BookType } from "../../types";
import addBookStyles from './AddBook.module.css';
import createGroupStyles from './CreateGroup.module.css';
import manageBookStyles from './ManageBook.module.css';
import manageGroupsStyles from './ManageGroups.module.css';
import { addBookType, createGroupType, deleteBookType, deleteGroupType, getGroupsType, manageBookType } from "./requests";

// Define groups object type
export type GroupsType = Array<{
    groupId: number;
    name: string;
    books: Array<number>;
}>

// Define type for parameter of setGroups request function type
export interface selectedOptionsType {
    [option: string]: boolean
}

// Define ManageBook's props
interface ManageBookProps {
    book: BookType;
    groups: GroupsType;
    removeContent: Function;
    setGroups: (selectedOptions: selectedOptionsType) => void;
    deleteRequest: () => void;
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
            options[groupName] = group.books.includes(book.bookID);
        }
    })

    return (
        <div 
            id="ManageBook" 
            data-testid="manage-book"
            className={manageBookStyles.grid}
        >
            <Book book={book} clickable={false} background={false}/>
            <div className={manageBookStyles.button}>
                <MultiSelect 
                    options={options} 
                    buttonText="Set Groups" 
                    submitHandler={setGroups} 
                    errorMessage="Create a group to be able to add books to a group"
                />
            </div>
            <div className={manageBookStyles.button}>
                <ModalButton 
                    text="Delete"
                    confirmFunction={() => {deleteRequest();removeContent();}}
                    message="Warning: You cannot undo this action. Deleting a book is permanent. Do you wish to proceed?"
                    style={deleteStyles}
                />
            </div>
        </div>
    )
};


// Define type for ManageBooksList's props
interface ManageBooksListProps {
    books: Array<BookType>;
    groups: GroupsType;
    removeContent: (bookID: number) => void;
    setGroups: (selectedOptions: selectedOptionsType, bookID: number, user: string) => void;
    deleteRequest: (bookID: number, user: string) => void;
    user: string;
}

/**
 * Displays a list of ManageBook components for each book passed in. Defines the setGroups and 
 * deleteRequest functions for each ManageBook, passing in the bookID and user.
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
                    removeContent={() => removeContent(book.bookID)}
                    setGroups={selectedOptions => setGroups(selectedOptions, book.bookID, user)}
                    deleteRequest={() => deleteRequest(book.bookID, user)}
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


// Define type for ManageGroups' props
interface ManageGroupsProps {
    user: string,
    getGroups: getGroupsType,
    deleteGroup: deleteGroupType,
    deleteBook: deleteBookType,
    setGroups: manageBookType,
    update: boolean
};

/**
 * Displays a component used to manage groups in a user's library. Allows the user to select a group, view and manage the 
 * books in that group, and delete the group.
 * @param user Username of logged in user
 * @param getGroups Function to get the groups and books from the server
 * @param deleteGroup Function to delete a group from the server
 * @param deleteBook Function to delete a book from the server
 * @param setGroups Function to set the groups that a book is in
 * @returns A react component
 */
export const ManageGroups: React.FC<ManageGroupsProps> = ({
    user,
    getGroups,
    deleteGroup,
    deleteBook,
    setGroups,
    update
}) => {
    // Set state for the groups and books
    const [groups, setGroupsState] = useState<GroupsType>([]);
    const [books, setBooks] = useState<Array<BookType>>([]);
    const [currentGroup, setCurrentGroup] = useState<string>("My Books");

    // Get the groups and books from the server
    useEffect(() => {
        getGroups(user)
            .then(res => {
                if (typeof res === 'string') {
                    console.error(res)
                } else {
                    const { groups, books } = res;
                    setGroupsState(groups);
                    setBooks(books);
                }
            })

    }, [update]);
    
    // Create the options for the select element
    const selectOptions = groups.map((group, index) => {
        return (<option key={index} value={group.name} data-testid="select-option">
                    {group.name}
                </option>);
    });

    /**
     * Event handler function for select element. Changes the current group selected in state.
     * @param e The event object
     */
    const changeGroup = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setCurrentGroup(e.target.value);
    };


    // Get the Ids of the books in the current group
    const group = groups.filter(group => {
        return group.name === currentGroup
    })[0];


    let booksInGroup: Array<BookType> = []
    if (group !== undefined) {
        // Get all books to be displayed
        const bookIDs = group.books
        booksInGroup = books.filter(book => bookIDs?.includes(book.bookID));
    }


    /**
     * Removes a book from the component's state
     * @param bookID Book to delete
     */
    const removeContent = (bookID: number) => {
        // Remove from list of books
        setBooks(books.filter(book => book.bookID !== bookID));
        // Remove from list of books in each group
        setGroupsState(groups.map(group => {
            return {
                ...group,
                books: group.books.filter(id => id !== bookID)
            }
        }));
    };

    /**
     * Sends a request to delete a group
     * @param groupName group to delete
     */
    const deleteRequest = (bookID: number, user: string) => {
        deleteBook(bookID, user);
    };

    /**
     * Deletes a group from the component's state
     * @param groupName group to delete
     */
    const deleteContent = (groupName: string) => {
        // Remove group from list of groups
        setGroupsState(groups.filter(group => group.name !== groupName));
        setCurrentGroup("My Books");
    };

    /**
     * Adds or removes a book from groups in state, then sends a request to the server to update groups
     * @param selectedOptions An object with groups as keys and whether the book is in the group as values
     * @param bookID The book to add or remove from groups
     * @param user The logged in user's username
     */
    const setGroupsHandler = (selectedOptions: selectedOptionsType, bookID: number, user: string) => {
        // Update the groups' state
        setGroupsState(groups.map(group => {
            // If the group is selected, and the book is not already in the group, add the book to the group
            if (selectedOptions[group.name] && !group.books.includes(bookID)) {
                return {
                    ...group,
                    books: [...group.books, bookID]
                }
            } else if (group.name !== "My Books" && !selectedOptions[group.name]) {
                // If the group is not selected, remove the book from the group
                return {
                    ...group,
                    books: group.books.filter(id => id !== bookID)
                }
            } else {
                return group
            }
        }))
        // Send request to server to update groups
        setGroups(selectedOptions, bookID, user);
    }

    const deleteGroupButton = (
        <div className={manageGroupsStyles.delete}>
            <p>Click to delete this group: </p>
            <ModalButton 
                text="Delete"
                confirmFunction={() => {
                    deleteGroup(user, currentGroup);
                    deleteContent(currentGroup);
                }}
                message="Warning: deleting a group is permanent, you will not be able to undo this action. Do you wish to proceed?"
                style={deleteStyles}
            />
        </div>
    )

    return (
        <div id="ManageGroups" data-testid="manage-groups" className={manageGroupsStyles.container}>
            <div className={manageGroupsStyles.selectContainer}>
                <select 
                    data-testid="select" 
                    defaultValue={"My Books"} 
                    onChange={changeGroup}
                    className={manageGroupsStyles.select}
                >
                    {selectOptions}
                </select>
            </div>
            <ManageBooksList
                books={booksInGroup}
                groups={groups}
                removeContent={removeContent}
                setGroups={setGroupsHandler}
                deleteRequest={deleteRequest}
                user={user}
            />
            {currentGroup === "My Books" ? null : deleteGroupButton}
        </div>
    )
}


// Text for create group
const createGroupDescription = `Groups are used to provide better recommendations.
Create a group of similiar books to get recommended other books that would fit in that
group.`;

// Define type for CreateGroup's props
interface CreateGroupProps {
    user: string;
    createGroup: createGroupType;
    updateManageGroups: () => void;
}

/**
 * Displays a component that allows a user to create a group in their library.
 * @param user The logged in user's username
 * @param createGroup Function to create a group
 * @returns A react component
 */
export const CreateGroup: React.FC<CreateGroupProps> = ({user, createGroup, updateManageGroups }) => {
    // Create state for message and group name
    const [message, setMessage] = useState<string>("");
    const [groupName, setGroupName] = useState<string>("");

    /**
     * Submits a request to create a group
     * @param e 
     */
    const submitHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        createGroup(user, groupName)
            .then(res => {
                if (typeof res === 'string') {
                    setMessage(res);
                }
                updateManageGroups();
            });
    };

    // Validate if the group name is empty or is the default group name
    const isDisabled = groupName === "" || groupName === "My Books";

    // Choose whether message is positive or negative
    const messageElement = message === 'Created Successfully'
        ? <Message message={message} type="Positive" />
        : <Message message={message} type="Negative" />

    return (
        <div id="CreateGroup" data-testid="create-group" className={createGroupStyles.grid}>
            <h2>Create Group</h2>
            <p>{createGroupDescription}</p>
            <input type="text" id="groupName" data-testid="group-name" 
                placeholder="Group Name" onChange={(e) => setGroupName(e.target.value)}/>
            <button 
                type="submit" 
                onClick={submitHandler} 
                disabled={isDisabled} 
                data-testid="create-group-button"
                className={createGroupStyles.button}
            >
                Submit
            </button>
            {messageElement}
        </div>
    )
};



// Define text for add book
const addBookDescription = `Books added to your library will be open for other users 
to request to borrow. Fill in the form below to add a book to your library.`;
const tagDescription = `Use tags to add information about a book. This may be information about
the physical book, or about the content of the book. Examples include "Paperback", "Sci-Fi" or 
"Mint condition".`;


// Define type for AddBook's props
interface AddBookProps {
    user: string;
    addBook: addBookType;
    updateManageGroups: () => void;
}

/**
 * Displays a component that allows a user to input the details to create a new book.
 * The submit button cannot be clicked until both the title and author fields are filled.
 * A tag cannot be added if the tag input is empty. The component displays a list of tags that have been added.
 * The component will display a success message if the book was created successfully.
 * @param user The logged in user's username
 * @param addBook Function to add a book to the user's library in the database 
 * @returns A react component
 */
export const AddBook: React.FC<AddBookProps> = ({user, addBook, updateManageGroups}) => {
    // Create state for title, author, tags, and message
    const [title, setTitle] = useState<string>("");
    const [author, setAuthor] = useState<string>("");
    const [tagInput, setTagInput] = useState<string>("");
    const [tags, setTags] = useState<Array<string>>([]);
    const [message, setMessage] = useState<string>("");


    // Define html for rendering tags
    const tagElements = tags.length !== 0 ? tags.map((tag, index) => {
        return (<p key={index} className={bookStyles.tag}>{tag}</p>);
    }) : undefined;

    /**
     * Adds a tag to the list of tags
     * @param e Event object
     */
    const onTagSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        // Prevent default form submission (refreshing page)
        e.preventDefault();
        // Add tag to tags array
        setTags([...tags, tagInput]);
        // Reset tag input
        setTagInput("");
    };

    /**
     * Adds a book to the user's library
     * @param e Event object
     */
    const onAddBook = (e: React.MouseEvent<HTMLButtonElement>) => {
        // Prevent default form submission (refreshing page)
        e.preventDefault();
        // Send request to add book
        addBook(user, title, author, tags)
            .then(res => {
                setMessage(res);
                updateManageGroups();
            });

        // Reset form
        setTitle("");
        setAuthor("");
        setTags([]);
        setTagInput("");
    };

    // Determine if sumbit buttons should be disabled
    const tagsButtonIsDisabled = tagInput === "";
    const addBookButtonIsDisabled = title === "" || author === "";

    return (
        <div id="AddBook" data-testid="add-book" className={addBookStyles.grid}>
            <h2>Add Book</h2>
            <p>{addBookDescription}</p>
            <div className={addBookStyles.input}>
                <input type="text" id="title" placeholder="Title" value={title}
                    onChange={e => setTitle(e.target.value)}/>
            </div>
            <div className={addBookStyles.input}>
                <input type="text" id="author" placeholder="Author" value={author}
                    onChange={e => setAuthor(e.target.value)}/>
            </div>
            <div>
                <p className={addBookStyles.text}>{tagDescription}</p>
            </div>
            <div className={addBookStyles.tagInput}>
                <input 
                    type="text" 
                    id="tag" 
                    placeholder="Input Tag" 
                    value={tagInput}
                    onChange={e => setTagInput(e.target.value)}
                    className={addBookStyles.tagTextInput}
                />
                <button 
                    type="submit" 
                    data-testid="tags-submit-button" 
                    onClick={onTagSubmit} 
                    disabled={tagsButtonIsDisabled}
                    className={addBookStyles.tagButton}
                >
                    Add Tag
                </button>
            </div>
            <div className={addBookStyles.tags}>
                {tagElements}
            </div>
            <button 
                type="submit" 
                data-testid="add-book-button" 
                onClick={onAddBook} 
                disabled={addBookButtonIsDisabled}
                className={addBookStyles.addBookButton}
            >
                Add Book
            </button>
            <Message message={message} type="Negative" />
        </div>
    )
};