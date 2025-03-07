
import { prisma } from "@/src/lib/prisma";
import { RatingType } from "../[username]/(exchanges)/[exchangeID]/rate-exchange/components";

// Define queries that create entries in the database

/**
 * Creates a new user and their My Books group. Runs as a
 * single transaction. Sets last login of user to 0000-00-00.
 * If username already exists, return an error instead.
 * @param username Username of user.
 * @param email Email of user.
 * @param location Loction of user.
 * @param hashedPassword Password of user.
 * @param salt Salt for user.
 */
const createNewUserT = async (
    username: string,
    email: string,
    location: string,
    hashedPassword: string,
    salt: string
) => {
    const result = await prisma.$transaction(async (prs) => {
        // Check if username already exists
        const usernameExists = await prs.users.findFirst({
            where: {
                Username: username
            }
        });
        if (usernameExists !== null) {
            return "Username already exists"
        }

        // Create new user
        const newUser = await prs.users.create({
            data: {
                Username: username,
                Email: email,
                Location: location,
                HashedPassword: hashedPassword,
                Salt: salt,
                AcknowledgedDisclaimer: true,
                LastLogin: '1500-04-04T00:00:00.000Z',
            }
        });
        // Create their My Books group
        await prs.groups.create({
            data: {
                UserID: newUser.UserID,
                Name: "My Books"
            }
        });

        return true;
    });
    return result
}

/**
 * Creates a new group for a user.
 * @param userId ID of user to create group for.
 * @param name Name of group.
 */
const createGroupT = async (
    userId: number,
    name: string
) => {
    await prisma.groups.create({
        data: {
            UserID: userId,
            Name: name
        }
    })
}

/**
 * Creates a book. Creates the necessary entries in TagsInBook, Tags, and
 * adds book to the "My Books" group for the user.
 * @param userId ID of user creating book.
 * @param title Title of book to create.
 * @param author Author of book to create.
 * @param tags Tags added to book to create.
 */
const createBookT = async (
    userId: number,
    title: string,
    author: string,
    tags: Array<string>
) => {
    // Find id of "My Books" group for user.
    const myBookGroupId = (await prisma.groups.findFirstOrThrow({
        select: {
            GroupID: true
        },
        where: {
            Name: "My Books",
            UserID: userId
        }
    })).GroupID;
    // Create the book
    const createBook = await prisma.books.create({
        data: {
            Title: title,
            Author: author,
            TagsInBook: {
                // Create entry for Tags and TagsInBook
                // for each tag
                create: tags.map(tag => {
                    return {
                        Tags: {
                            create: {
                                Tag: tag
                            }
                        }
                    }
                })
            }
        },
        select: {
            BookID: true
        }
    });
    // Add book to "My Books" group for user.
    await prisma.booksInGroup.create({
        data: {
            BookID: createBook.BookID,
            GroupID: myBookGroupId
        }
    })
}


/**
 * Adds a book to all the groups passed in.
 * @param bookId Id of book to add to groups.
 * @param groups List of Ids of groups to add book to.
 */
const addBookToGroupT = async (
    bookId: number,
    groups: Array<number>
) => {
    await prisma.booksInGroup.createMany({
        data: groups.map(groupId => {
            return {
                GroupID: groupId,
                BookID: bookId,
            }
        })
    })
}

/**
 * Creates a new exchange between a lender and borrower on a book.
 * The lending date is set to be a week after the current date,
 * and the borrowing date is set to be a month after the lending date.
 * The status starts as 'Pending' and neither user is set to have agreed.
 * @param borrowerId ID of user borrowing book.
 * @param lenderId ID of user lending book.
 * @param bookId ID of book to borrow.
 * @returns The created exchange.
 */
const createNewExchangeT = async (
    borrowerId: number,
    lenderId: number,
    bookId: number
) => {
    const aWeekInMilliseconds = 7 * 24 * 60 * 60 * 1000
    const aMonthMilliseconds = aWeekInMilliseconds * 4
    const lendingDate = new Date();
    const returnDate = new Date();
    lendingDate.setTime(lendingDate.getTime() + aWeekInMilliseconds);
    returnDate.setTime(lendingDate.getTime() + aMonthMilliseconds);
    const result = await prisma.exchanges.create({
        data: {
            BorrowerID: borrowerId,
            LenderID: lenderId,
            BookID: bookId,
            Status: 'Pending',
            AgreedByBorrower: false,
            AgreedByLender: false,
            LendingDate: lendingDate.toISOString(),
            ReturnDate: returnDate.toISOString()
        }
    });
    return result
}


/**
 * Creates a requirement on the given exchange. Sets both user 
 * agreements to false.
 * @param exchangeId ID of exchange to create requirement on.
 * @param requirement Requirement to add.
 */
const createRequirementOnExchangeT = async (
    exchangeId: number,
    requirement: string
) => {
    await prisma.specificRequirements.create({
        data: {
            Requirement: requirement,
            RequirementsInExchange: {
                create: {
                    ExchangeID: exchangeId
                }
            }
        }
    });
    await prisma.exchanges.update({
        data: {
            AgreedByLender: false,
            AgreedByBorrower: false
        },
        where: {
            ExchangeID: exchangeId
        }
    })
}

/**
 * Adds a rating about an exchange for a user.
 * @param exchangeId ID of exchange to rate.
 * @param userId ID of rater.
 * @param userRole Role of rater in exchange.
 * @param rating Object containing content of rating.
 * @returns The created requirement.
 */
const createRatingT = async (
    exchangeId: number,
    userId: number,
    userRole: "Lending" | "Borrowing",
    rating: RatingType
) => {
    const result = prisma.ratings.create({
        data: {
            AccountID: userId,
            UserRole: userRole,
            ExchangeID: exchangeId,
            StarRating: rating.overallRating,
            Comment: rating.comment,
            StartDateMet: rating.startDateMet,
            EndDateMet: rating.endDateMet,
            RequirementsMet: {
                createMany: {
                    data: rating.requirementsMet.map(requirement => {
                        return {
                            RequirementID: requirement.requirementId,
                            RequirementMet: requirement.met
                        }
                    })
                }
            }
        }
    });
    return result;
}


const CreateTransactions = {
    createNewUserT,
    createGroupT,
    createBookT,
    addBookToGroupT,
    createNewExchangeT,
    createRequirementOnExchangeT,
    createRatingT
};

export default CreateTransactions;