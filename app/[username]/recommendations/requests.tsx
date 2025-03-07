'use server';

import ReadTransactions from "@/app/(transactions)/ReadTransactions";
import { getGroupsObjects } from "@/app/[username]/my-library/requests";
import { checkLogin } from "@/app/helpers";
import { BookType } from "@/app/types";

// Create the recommendation algorithm

type counterType = Array<{
    groupId: number,
    count: number
}>

type incrementGroupType = (
    counter: counterType,
    groupId: number
) => counterType

/**
 * Increments the count of a group in teh counter object.
 * @param counter The original counter.
 * @param groupId The group to increment.
 * @returns The updated counter.
 */
const incrementGroup: incrementGroupType = (
    counter,
    groupId
) => {
    let groupFound = false
    const newCounter: counterType = []
    counter.forEach(group => {
        if (group.groupId === groupId) {
            // An entry already exists for group, so
            // increment its counnt
            groupFound = true
            newCounter.push({
                groupId: groupId,
                count: group.count + 1
            })
        } else {
            newCounter.push(group)
        }
    });
    if (!groupFound) {
        // No entry exists for group -> create new entry
        newCounter.push({
            groupId: groupId,
            count: 1
        })
    }
    return newCounter
}

type findTopGroupType = (
    counter: counterType,
    groupsChosen: Array<number>
) => number | null

/**
 * Finds the group with the highest count.
 * @param counter The counter object containing the score for
 * each group.
 * @param groupsChosen IDs of groups that have already been selected
 * and should be excluded.
 * @returns The groupID of the group with the highest count that hasn't
 * already been chosen. If there are no groups left, returns null.
 */
const findTopGroup: findTopGroupType = (counter, groupsChosen) => {
    let topCount = 0;
    let topGroup: number | null = null;
    counter.forEach(group => {
        if (!groupsChosen.includes(group.groupId)
        && group.count > topCount) {
            topCount = group.count;
            topGroup = group.groupId
        }
    });
    return topGroup;
}

export type Recommendations = Array<{
    group: string,
    books: Array<BookType>
}>

type recommendationAlgorithmType = (
    userId: number
) => Promise<Recommendations>;

/**
 * For each group in a user's library, finds other groups that have a significant overlap
 * with that group, and recommends books that aren't in the original group, but are in that
 * group.
 * @param userId ID of use to generate recommendations for.
 * @returns A list of groups and the books that have been recommended for them.
 */
const recommendationAlgorithm: recommendationAlgorithmType = async (userId) => {
    // Get all the groups to get data about
    const userGroups = await getGroupsObjects(userId);
    
    // Groups to exclude from algorithm
    const userGroupIds = await ReadTransactions.getUserGroupsT(userId);

    // Create object to store result in
    const recommendationsForGroups: Recommendations = [];

    // Loop over groups
    for (let userGroup of userGroups) {

        // Store all book names of books in group so those names can be rejected.
        const bookNamesInGroup: Array<string> = []

        let counter: counterType = []
        // Loop over book in groups
        for (let userBookId of userGroup.books) {
            // Get book object for book
            const book = (await ReadTransactions.getBooksFromIdsT([userBookId]))[0];
            bookNamesInGroup.push(book.title);
            // Increment group in counter for each time it contains a book that
            // this user owns
            const groupsBookIsIn = await ReadTransactions.getGroupsWithBookT(book.title)
            for (let groupId of groupsBookIsIn) {
                // Exclude groups that user owns
                if (!userGroupIds.includes(groupId)) {
                    // Increment count for group
                    counter = incrementGroup(counter, groupId)
                }
            }
        }


        let recommendationsForGroup: Array<BookType> = [];
        const groupsChosen: Array<number> = [];
        while (recommendationsForGroup.length < process.env.MAX_RECOMMENDATIONS) {
            const topGroup = findTopGroup(counter, groupsChosen);
            if (topGroup === null) {
                // No more books to recommend, break out of loop
                break;
            }
            groupsChosen.push(topGroup);
            // Get books in the top group
            const booksInTopGroup = await ReadTransactions.getBooksInGroupT(topGroup);
            const bookObjectsInTopGroup = await ReadTransactions.getBooksFromIdsT(booksInTopGroup);
            // Filter out books that are in the group, and books that have already
            // been recommended
            const booksToRecommend = bookObjectsInTopGroup.filter(book => {
                // Filter books already recommended
                let alreadyRecommended = false
                recommendationsForGroup.forEach(recommendedBook => {
                    if (recommendedBook.title === book.title) {
                        alreadyRecommended = true
                    }
                });

                // Filter out books user already owns
                const alreadyInGroup = bookNamesInGroup.includes(book.title)

                return !alreadyRecommended && !alreadyInGroup;
            });
            // Add books to recommendations
            recommendationsForGroup = recommendationsForGroup.concat(booksToRecommend);
        }
        
        // Remove any excess books
        if (recommendationsForGroup.length > process.env.MAX_RECOMMENDATIONS) {
            recommendationsForGroup.splice(process.env.MAX_RECOMMENDATIONS)
        }

        // Add to recommendations
        recommendationsForGroups.push({
            group: userGroup.name,
            books: recommendationsForGroup
        });
    }

    return recommendationsForGroups;
}


export type getRecommendationType = (
    username: string
) => Promise<Recommendations | string>;

/**
 * Gets a list of recommendations for each group a user owns.
 * @param username Username of user to get recommmendations for.
 * @returns A list of recommendations for each group.
 */
export const getRecommendations: getRecommendationType = async (username) => {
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

    const recommendations = await recommendationAlgorithm(userId);

    return recommendations;
}