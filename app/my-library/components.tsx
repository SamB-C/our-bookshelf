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