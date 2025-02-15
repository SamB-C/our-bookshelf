'use server';

import { prisma } from "@/src/lib/prisma";
import { revalidatePath } from "next/cache";

export const getBook = async () => {
    const bookData = await prisma.books.findUnique({
        where: {
            BookID: 12
        }
    });
    if (bookData === null) {
        throw new Error('Book not found');
    }
    const tagIds = await prisma.tagsInBook.findMany({
        where: {
            BookID: bookData?.BookID
        }
    });
    const tagNames: Array<string> = await Promise.all(tagIds.map(async tag => {
        const tagData = await prisma.tags.findUnique({
            where: {
                TagId: tag.TagID
            }
        });
        if (!tagData) {
            throw new Error('Tag not found');
        }
        return tagData?.Tag;
    }));
    const bookInGroup = await prisma.booksInGroup.findFirst({
        where: {
            BookID: bookData.BookID
        }
    })
    if (!bookInGroup) {
        throw new Error('Book not in group');
    }
    const group = await prisma.groups.findUnique({
        where: {
            GroupID: bookInGroup.GroupID,
            Name: "My Library"
        }
    });
    if (!group) {
        throw new Error('Group not found');
    }
    const user = await prisma.users.findUnique({
        where: {
            UserID: group.UserID
        }
    });
    if (!user) {
        throw new Error('User not found');
    }
    const book = {
        bookID: bookData.BookID,
        title: bookData.Title,
        author: bookData.Author,
        tags: tagNames,
        location: user.Location
    }
    revalidatePath('/');
    return book;
}

export const changeTitle = async (title: string) => {
    await prisma.books.update({
        where: {
            BookID: 12
        },
        data: {
            Title: title
        }
    });
    revalidatePath('/');
    return await getBook();
};