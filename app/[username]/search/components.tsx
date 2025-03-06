'use client';

import { BookList } from "@/app/shared_components";
import { BookType } from "@/app/types";
import React from "react";
import searchStyles from './Search.module.css';
import { getSearchResultsType } from "./requests";

// Define Search's props
interface SearchProps {
    user: string,
    getSearchResults: getSearchResultsType;
}


/**
 * Displays a seach input bar and button. Also allows user to input tags to filter the search.
 * If search bar empty, search button is disabled. If tag input empty, tag submit button is disabled.
 * If no search has been made, a warning message is displayed.
 * @param getSearchResults The function to get the search results
 * @returns The search component
 */
export const Search: React.FC<SearchProps> = ({ user, getSearchResults }) => {
    // Define the state for the inputs and current tags
    const [title, setTitle] = React.useState('');
    const [tagInput, setTagInput] = React.useState('');
    const [tags, setTags] = React.useState<string[]>([]);
    // Set state for the search results
    const [searchResults, setSearchResults] = React.useState<BookType[]>([]);
    const [searchCalled, setSearchCalled] = React.useState(false);

    // If search request has been made, display the results
    // otherwise display a warning message
    const content = searchCalled ? (
        <div>
            <h2>Results</h2>
            <BookList books={searchResults} />
        </div>
    ) : <p>Complete a search for results to show</p>;

    // Create a list of tag elements
    const tagElements = tags.map((tag, index) => {
        return <span key={index}>{tag}</span>
    });

    /**
     * Handles the search button click event
     * @param e The event object
     */
    const handleSearch = (e: React.MouseEvent<HTMLButtonElement>) => {
        // Prevent the default form submission (refreshing the page)
        e.preventDefault();
        // Get and set the search results
        getSearchResults(user, title, tags)
            .then(res => {
                if (typeof res === 'string') {
                    console.error(res);
                } else {
                    setSearchResults(res);
                    setSearchCalled(true);
                }
            });
    };

    /**
     * Handles the tag submit button click event
     * @param e The event object
     */
    const handleTagSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        // Prevent the default form submission (refreshing the page)
        e.preventDefault();
        // Add the tag to the list of tags
        setTags([...tags, tagInput]);
    };

    return (
        <div className={searchStyles.grid}>
            <input type="text" placeholder="Search by title" 
                onChange={e => setTitle(e.target.value)}
                className={searchStyles.searchBar}
            />
            <input type="text" placeholder="Input tag" 
                onChange={e => setTagInput(e.target.value)}
                className={searchStyles.tagInput}
            />
            <button data-testid="tag-submit" onClick={handleTagSubmit}
                disabled={tagInput === ""} className={searchStyles.tagButton}
            >
                Add tag
            </button>
            <div className={searchStyles.tags}>
                {tagElements}
            </div>
            <button data-testid="search-button" onClick={handleSearch}
                disabled={title === ""} className={searchStyles.searchButton}
            >
                Search
            </button>
            <div className={searchStyles.results}>
                {content}
            </div>
        </div>
    )
}
