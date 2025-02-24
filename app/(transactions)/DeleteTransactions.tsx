'use server';

import { prisma } from "@/src/lib/prisma";

/**
 * Deletes a book.
 * @param bookId ID of book to delete.
 */
const deleteBookT = async (
    bookId: number
) => {
    await prisma.books.delete({
        where: {
            BookID: bookId
        }
    })
}

/**
 * Deletes the records that link the book to each of the
 * groups.
 * @param bookId The book to delete from the groups.
 * @param groups The groups to delete the book from.
 */
const deleteBookFromGroupsT = async (
    userId: number,
    bookId: number,
    groups: Array<number>
) => {
    await prisma.booksInGroup.deleteMany({
        where: {
            BookID: bookId,
            GroupID: { in: groups },
            Groups: {
                UserID: userId
            }
        }
    })
}

/**
 * Deletes all groups with a given name
 * for a user.
 * @param userId ID of user who owns the group.
 * @param groupName Name of group to delete.
 */
const deleteGroupT = async (
    userId: number,
    groupName: string
) => {
    await prisma.groups.deleteMany({
        where: {
            UserID: userId,
            Name: groupName
        }
    })
}

/**
 * Delete a requirement.
 * @param requirementId ID of requirement to delete.
 */
const deleteRequirementT = async (
    requirementId: number,
) => {
    await prisma.specificRequirements.delete({
        where: {
            RequirementID: requirementId
        }
    })
}

/**
 * Deletes an exchange, but only if it is still pending,
 * and the provided user is part of the exchange.
 * @param exchangeId ID of exchange to delete.
 * @returns 
 */
const deleteExchangeT = async (
    exchangeId: number,
    userId: number
) => {
    return await prisma.exchanges.delete({
        where: {
            Status: "Pending",
            ExchangeID: exchangeId,
            OR: [
                {
                    LenderID: userId
                },
                {
                    BorrowerID: userId
                }
            ]
        }
    })
}

const DeleteTransactions = {
    deleteBookT,
    deleteBookFromGroupsT,
    deleteGroupT,
    deleteRequirementT,
    deleteExchangeT
};

export default DeleteTransactions;