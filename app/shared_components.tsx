'use client';

// Components that are shared across the app

// Imports
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { MouseEvent, useRef, useState } from "react";
import bookListStyles from './booklist.module.css';
import bookStyles from './books.module.css';
import deleteButtonStyles from './deleteButton.module.css';
import exchangeStyles from './exchanges.module.css';
import messageStyles from './message.module.css';
import navbarStyles from './navbar.module.css';

// Types
import { BookType, ExchangeType } from "./types";


/**
 * Component displaying the logo of the app.
 * Clicking on the logo will redirect the user to the home page.
 * @returns Logo component
 */
export const Logo: React.FC<{width: number, height: number}> = ({width, height}) => {
    // Route user to login when image clicked.
    const router = useRouter();
    const onImageClick = () => {
        router.push('/')
    }
    
    return (
        <div id="Logo">
            <Image 
                src="/logo-color.svg"
                alt="Logo"
                width={width}
                height={height}
                onClick={onImageClick}
            />
        </div>
    )
}

/**
 * Component displaying the navigation options to a user. The user can navigate to: Home page,
 * Library, Recommendations, Search, and Account Page.
 * @returns Navbar component
 */
export const Navbar: React.FC<{user: string}> = ({user}) => {
    return (
        <div id="Navbar" className={navbarStyles.container}>
            <Logo width={95} height={100}/>
            <span className={navbarStyles.linkContainer}>
                <Link href={`/${user}/current-exchanges`} className={navbarStyles.link}>My Exchanges</Link>
            </span>
            <span className={navbarStyles.linkContainer}>
                <Link href={`/${user}/my-library`} className={navbarStyles.link}>My Library</Link>
            </span>
            <span className={navbarStyles.linkContainer}>
                <Link href={`/${user}/recommendations`} className={navbarStyles.link}>Recommendations</Link>
            </span>
            <span className={navbarStyles.linkContainer}>
                <Link href={`/${user}/search`} className={navbarStyles.link}>Search</Link>
            </span>
            <span className={navbarStyles.profileLinkContainer}>
                <Link href={`/${user}/account-page`} className={navbarStyles.link}>Profile</Link>
            </span>
        </div>
    )
};

/**
 * Displays a username and links to their account page.
 * @param user Username of user to link to 
 * @returns A React Component
 */
export const UsernameLink: React.FC<{user:string}> = ({ user }) => {
    return (
        <div data-testid="username-link" title={`Navigate to ${user}'s account page`}>
            <Link href={`/${user}/account-page`}>{user}</Link>
        </div>
    )
};

interface BookProps {
    book: BookType,
    clickable?:boolean,
    background?: boolean
}

/**
 * Displays a book with title, author, location, and tags. If the tags are empty, it will display "No tags".
 * On click, redirects the user to the account page of the user who owns the book.
 * @param book The book to render
 * @param clickable Whether the book can be clicked on
 * @param background Whether the background should be set as default or be transparent
 * @returns A React Component
 */
export const Book: React.FC<BookProps> = ({ book, clickable, background }) => {
    // Define tags content
    let tags;
    if (book.tags.length > 0) {
        // If there are tags, create a list of tags
        tags = book.tags.map((tag, index) => {
            return <p key={index} className={bookStyles.tag}>{tag}</p>
        })
    }
    
    const router = useRouter();
    /**
     * Redirects user to account page of user who owns this book
     */
    const redirectToUser = () => {
        router.push(`/${book.user}/account-page`);
    }

    const containerClassList = [bookStyles.grid];
    // Determine if the component is clickable - no argument passed in assumes it
    // is clickable
    const isClickable = clickable === true || clickable === undefined;
    if (isClickable) {containerClassList.push(bookStyles.hover)}
    if (background === true || background === undefined) {
        containerClassList.push(bookStyles.background)
    }

    return (
        <div 
            id="Book" 
            data-testid="book" 
            className={containerClassList.join(' ')}
            onClick={isClickable ? redirectToUser : undefined}
        >
            <h3 className={bookStyles.title}>{book.title}</h3>
            <p className={bookStyles.author}>Author: {book.author}</p>
            <p className={bookStyles.location}>Book Location: {book.location}</p>
            <div className={bookStyles.tags}>
                <p>Tags:</p>
                {book.tags.length > 0 ? tags : <p>No tags</p>}
            </div>
        </div>
    )
}

// Define ModalButton's props
interface ModalButtonProps {
    confirmFunction: Function,
    text: string,
    message: string,
    style: {
        button: string,
        cancel: string,
        confirm: string
    },
    isDisabled?: boolean
}

export const deleteStyles = {
    button: deleteButtonStyles.delete,
    cancel: deleteButtonStyles.agree,
    confirm: deleteButtonStyles.delete
}

export const agreeStyles = {
    button: deleteButtonStyles.agree,
    cancel: '',
    confirm: deleteButtonStyles.agree
}

/**
 * Displays a buttton. When button clicked, a modal dialog will appear with a warning message. User can select cancel
 * to cancel the action, or confirm. On confirm, the request function will be called. The modal dialog will close.
 * @param confirmFunction Function called when user confirms.
 * @param text Text to display on button.
 * @param message Message to display inside the modal.
 * @param style Class of style to display (i.e. delete or agree)
 * @param isDisabled Whether the button should be disabled or not. Default=false.
 * @returns A button that displays a model once clicked.
 */
export const ModalButton: React.FC<ModalButtonProps> = ({ confirmFunction, text, message, style, isDisabled}) => {
    // Create reference used to get the dialog element
    const ref = useRef<HTMLDialogElement>(null);

    /**
     * Shows the modal dialog when the button is clicked.
     */
    const handleClick = () => {
        ref.current?.showModal();
    };

    /**
     * Closes the modal dialog when the cancel button is clicked.
     */
    const handleCancelClick = () => {
        ref.current?.close();
    };

    /**
     * Calls the function on confirmation
     */
    const handleConfirmClick = () => {
        confirmFunction();
        ref.current?.close();
    };

    return (
        <div className="ModalButton" data-testid="modal-button">
            <button 
                data-testid="modal-open-button" 
                onClick={handleClick} 
                className={style.button}
                disabled={isDisabled || false}
            >
                {text}
            </button>
            <dialog ref={ref}>
                <p>{message}</p>
                <div className={deleteButtonStyles.modalButtonsGrid}>
                    <button 
                        onClick={handleCancelClick} 
                        data-testid="cancel-button" 
                        className={style.cancel + ' ' + deleteButtonStyles.cancel}
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handleConfirmClick} 
                        data-testid="confirm-button" 
                        className={style.confirm + ' ' + deleteButtonStyles.confirm}
                    >
                        Confirm
                    </button>
                </div>
            </dialog>
        </div>
    )
};

// Define MultiSelect's props
interface MultiSelectProps {
    options: {
        [option: string]: boolean
    },
    buttonText: string,
    submitHandler: (
        selectedOptions: {
            [option: string]: boolean
        }
    ) => void,
    errorMessage: string
}

/**
 * Displays a button. When the button is clicked, a modal dialog will appear with checkboxes for each option in the options.
 * The user can alter which options are selected. The user cn click submit to call the submitHandler function with the selected
 * options, and the dialog will close. If there are no options to choose from, an error message will be displayed instead.
 * @param options - An object containing the options and their initial selected state
 * @param buttonText - The text to display on the button
 * @param submitHandler - The function to call when the submit button is clicked
 * @param errorMessage - The error message to display if there are no options 
 * @returns A react component
 */
export const MultiSelect: React.FC<MultiSelectProps> = ({options, buttonText, submitHandler, errorMessage}) => {
    // Create reference used to get the dialog element
    const ref = useRef<HTMLDialogElement>(null);

    // Define the state for the selected options
    const [selectedOptions, setSelectedOptions] = useState<{[option: string]: boolean}>(options);
    
    // Boolean for whether to display the checkboxes or the error message
    const optionsExist = Object.keys(options).length > 0;

    // If there are options, display the checkboxes. Otherwise, display the error message.
    const checkboxOptions = optionsExist ? (
        <div>
            {Object.keys(selectedOptions).map((option, index) => {
                /**
                 * Toggles whether the option is selected or not in state.
                 */
                const toggleOption = (e: React.ChangeEvent<HTMLInputElement>) => {
                    setSelectedOptions({
                        ...selectedOptions,
                        [option]: e.target.checked
                    });
                };
                // Create textbox and label for each option
                return (
                    <div key={index}>
                        <input type="checkbox" data-testid={`option-${index + 1}`} 
                                name={option} defaultChecked={options[option]} 
                                onChange={toggleOption}/>
                        <label htmlFor={option}>{option}</label>
                    </div>
                )
            })}
        </div>
    ) : <p>{errorMessage}</p>;


    /**
     * Opens the dialog in modal mode.
     */
    const openDialog = () => {
        ref.current?.showModal();
    }

    /**
     * Closes the dialog.
     */
    const closeDialog = () => {
        ref.current?.close();
    };

    /**
     * Calls the submitHandler function with the selected options and closes the dialog.
     */
    const handleSubmitClick = () => {
        submitHandler(selectedOptions);
        closeDialog();
    };


    // If there are options, display the submit button. Otherwise, display the cancel button.
    const submitButton = <button data-testid="submit-button" onClick={handleSubmitClick}>Submit</button>
    const cancelButton = <button data-testid="cancel-button" onClick={closeDialog}>Close</button>
    
    return (
        <div id="MultiSelect" data-testid="multi-select">
            <button onClick={openDialog} data-testid="multi-select-button">{buttonText}</button>
            <dialog ref={ref} data-testid="multi-select-dialog">
                {checkboxOptions}
                {optionsExist ? submitButton: null}
                {cancelButton}
            </dialog>
        </div>
    )
}



// Define BookList's props
interface BookListProps {
    books: BookType[]
}

/**
 * Displays a list of book components. If there are no books to display, it will
 * display "No books to display".
 * @param books The list of books to display 
 * @returns A react component
 */
export const BookList: React.FC<BookListProps> = ({ books }) => {
    // Create content to display
    //      - If there are books, display them
    //      - If there are no books, display "No books to display"
    const content = books.length > 0 ? books.map((book, index) => {
        return <Book key={index} book={book} />
    }) : <p>No books to display</p>;
    
    return (
        <div id="BookList" data-testid="book-list" className={bookListStyles.container}>
            {content}
        </div>
    )
};

/**
 * Takes a date in ISOS format and changes it to dd/mm/yyyy
 * @param dateISOS date in ISOS format
 * @returns date in dd/mm/yyyy format
 */
export const formatReadableDate: (dateISOS: string) => string = (dateISOS) => {
    const date = dateISOS.split('T')[0];
    const dateSplit = date.split('-');
    return `${dateSplit[2]}/${dateSplit[1]}/${dateSplit[0]}`;
}

// Define Exchange's props
interface ExchangeProps {
    exchange: ExchangeType,
    user: string,
    deleteContent: Function
    deleteRequest: Function
}

/**
 * Displays a component for an exchange. The component always displays a banner indicating whether the user
 * is borrowing or lending, and the title of the book.
 * Depending on the state of the exchange, the component will display different content:
 *     Pending -> A delete button is displayed.
 *     Current -> Requiments and end date dispalyed.
 *     Complete -> "Rating Incomplete" is displayed.
 * The component also displays the other use in the exchange, and whether the user is borrowing or lending.
 * @param exchange Exchange object containing the data about the exchange
 * @param user Username of the logged in user
 * @param deleteContent Function to call when the exchange is deleted
 * @param deleteRequest Request function to call to request deletion of the exchange 
 * @returns A react component
 */
export const Exchange: React.FC<ExchangeProps> = ({
    exchange,
    user,
    deleteContent,
    deleteRequest
}) => {
    // Create router to redirect user onclick
    const router = useRouter();

    /**
     * Function called when exchange is clicked on to take
     * user to correct page.
     */
    const exchangeRedirect = () => {
        const URLstart = `/${user}/${exchange.exchangeId}/`
        if (exchange.state === 'pending') {
            router.push(URLstart + 'create-terms-of-exchange');
        } else if (exchange.state === 'current') {
            router.push(URLstart + 'view-terms-of-exchange');
        } else if (exchange.state === 'complete') {
            router.push(URLstart + 'rate-exchange');
        }
    }

    // Determine the role of the logged in user in the exchange
    const role = exchange.users.borrowing === user ? "borrowing" : "lending";

    // Determine the other user in the exchange
    const otherUser = exchange.users.borrowing === user ? exchange.users.lending 
        : exchange.users.borrowing;

    // Determine the banner class based off the role
    const bannerClass = role === "borrowing" ?
        "yellow-banner" : "purple-banner";
    
    // Determine leading text based off the role and state of the exchange
    const leadingText = [];
    if (role === "borrowing") {
        if (exchange.state === "complete") {
            // Exchange has happened - past tense
            leadingText.push("Borrowed");
        } else {
            // Exchange is ongoing - present tense
            leadingText.push("Borrowing");
        };
        leadingText.push("From");
    } else {
        if (exchange.state === "complete") {
            // Exchange has happened - past tense
            leadingText.push("Lent");
        } else {
            // Exchange is ongoing - present tense
            leadingText.push("Lending");
        };
        leadingText.push("To");
    }

    const middleAndEndContent = [];

    // Create content for middle of exchange component
    //      - If the exchange is pending or complete, display nothing
    //      - If the exchange is ongoing, display the requirements
    //          o If there are no requirements, display "No Specific Requirements"
    if (exchange.state === "current") {
        middleAndEndContent.push(
            <div>
                {exchange.requirements.length === 0 ? <p>No Specific Requirements</p>
                    : exchange.requirements.map((requirement, index) => {
                    return <p key={index}>{requirement.requirement}</p>
                })}
            </div>
        );
    } else {
        middleAndEndContent.push(<div></div>);
    }

    // Create content for the end of the exchange component
    //      - If the exchange is pending, display delete button
    //      - If the exchange is ongoing or complete, display nothing
    //      - If the exchange is complete, display "Rating Incomplete"
    switch (exchange.state) {
        case "pending":
            middleAndEndContent.push((
                <div onClick={e => e.stopPropagation()}>
                    <ModalButton 
                        text="Delete"
                        confirmFunction={() => {deleteContent();deleteRequest();}}
                        message="Warning: Deleting an exchange is permanent. Do you wish to proceed?"
                        style={deleteStyles}
                    />
                </div>))
            break;
        case "current":
            middleAndEndContent.push((
                <div>
                    <h2>{formatReadableDate(exchange.endDate)}</h2>
                    <p>End Date</p>
                </div>
            ));
            break;
        case "complete":
            middleAndEndContent.push((
                <div>
                    <h2>Rating Incomplete</h2>
                </div>
            ));
            break;
    }


    const bannerClassStyle = bannerClass === "purple-banner" ?
        exchangeStyles.purple_banner : exchangeStyles.yellow_banner

    return (
        <div 
            id="Exchange" 
            data-testid="exchange" 
            className={exchangeStyles.container} 
            onClick={(e) => exchangeRedirect()}
        >
            <div data-testid="banner" className={bannerClassStyle}></div>
            <h2 className={exchangeStyles.title}>{exchange.book.title}</h2>
            <div className={exchangeStyles.role}>
                <h2 className={exchangeStyles.roleHeader}>{leadingText[0]}</h2>
                <div className={exchangeStyles.user}>
                    <p>{leadingText[1]}</p>
                    <span onClick={e => e.stopPropagation()}>
                        <UsernameLink user={otherUser} />
                    </span>
                </div>
            </div>
            <div className={exchangeStyles.middle}>
                {middleAndEndContent[0]}
            </div>
            <div className={exchangeStyles.end}>
                {middleAndEndContent[1]}
            </div>
        </div>
    )
};


// Type for Message's props
interface MessageProps {
    message: string,
    type: 'Positive' | 'Negative'
}

/**
 * Renders text with either the positive or negative styling. If no message is
 * provided, nothing is rendered.
 * @param message Message to display.
 * @param type Whether text is positive or negative.
 * @returns A react component
 */
export const Message: React.FC<MessageProps> = ({
    message,
    type
}) => {
    if (message === '') {
        return
    }

    const className = type === 'Positive'
        ? messageStyles.positive
        : messageStyles.negative
    return (
        <div className={messageStyles.element}>
            <p className={className}>{message}</p>
        </div>
    )

}