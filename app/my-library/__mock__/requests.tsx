"use server"

import { GroupsType } from '../components'

/**
 * Mock functio to get Groups
 * @param user 
 * @returns Groups and Books
 */
export const getGroups = (user: string) => {
    return {
        groups: [
            {
                groupId: 1,
                name: "My Books",
                books: [1, 2]
            },
            {
                groupId: 2,
                name: "Group 1",
                books: [1]
            }
        ],
        books: [
            {
                bookId: 1,
                title: "Title1",
                author: "Author",
                tags: ['Tag'],
                location: "Location"
            },
            {
                bookId: 2,
                title: "Title2",
                author: "Author",
                tags: ['Tag'],
                location: "Location"
            }
        ]
    }
}


export const deleteGroup = async (user: string, currentGroup: string) => console.log(currentGroup)
export const deleteBook = async (bookId: number, user: string) => console.log(bookId);
export const setGroups = async (selectedOptions: GroupsType, bookId: number, user: string) => console.log(selectedOptions, bookId)