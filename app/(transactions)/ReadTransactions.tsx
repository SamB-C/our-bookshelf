import { TransactionErrors } from "@/app/(transactions)/Enums";
import { prisma } from "@/src/lib/prisma";
import { BookType } from "../types";


/**
 * Gets the username of a given user ID.
 * @param userId ID of user to get username of.
 * @returns The username of that user.
 */
const getUsernameT = async (userId: number) => {
    const username = await prisma.users.findUniqueOrThrow({
        select: {
            Username: true
        },
        where: {
            UserID: userId
        }
    });
    return username.Username;
}

/**
 * Type for the getUserSaltT transaction
 */
type getUserSaltTType = (
    username: string
) => Promise<string | TransactionErrors.InvalidUsername>

/**
 * Gets the salt of the specified username.
 * @param username Username of user to get salt of.
 * @returns Salt or invalid username error message.
 */
const getUserSaltT: getUserSaltTType = async (username: string) => {
    // Query the database for the salt of the user
    const salt = await prisma.users.findFirst({
        where: {
            Username: username
        },
        select: {
            Salt: true
        }
    });
    if (salt === null) {
        // User doesn't exist -> Return error
        return TransactionErrors.InvalidUsername
    }
    // Return salt
    return salt.Salt
};

/**
 * Gets the hashed password of a user.
 * @param userId ID of user to get hashed password for.
 * @returns The hashed password.
 */
const getUserPasswordT = async (userId: number) => {
    const password = await prisma.users.findUniqueOrThrow({
        select: {
            HashedPassword: true
        },
        where: {
            UserID: userId
        }
    })
    return password.HashedPassword
}


/**
 * Gets the id associated with a username.
 * @param username Username to get id for.
 * @returns Username or invalid username error message.
 */
const getUserIdT = async (username: string) => {
    // Get associated user
    const user = await prisma.users.findFirst({
        where: {
            Username: username
        },
        select: {
            UserID: true
        }
    });
    if (user === null) {
        // User doesn't exist -> Return error
        return TransactionErrors.InvalidUsername
    }
    return user.UserID
}

/**
 * Finds the location of a user given their id. Must be called
 * with an existing user id, or an error is thrown.
 * @param userId Id of user to find location of.
 * @returns Location
 */
const getUserLocationT = async (userId: number) => {
    const location = await prisma.users.findUniqueOrThrow({
        select: {
            Location: true
        },
        where: {
            UserID: userId
        }
    });
    return location
}

/**
 * Get a list of groupIDs for all groups a user owns.
 * @param userId ID of user to get groups of.
 * @returns A list of groupIDs.
 */
const getUserGroupsT = async (userId: number) => {
    const groups = await prisma.groups.findMany({
        select: {
            GroupID: true
        },
        where: {
            UserID: userId
        }
    });
    return groups.map(group => group.GroupID);
}

/**
 * Gets the group ID of the "My Books" group for a user
 * @params userId ID of user to get ID for.
 * @returns The group ID
 */
const getMyBooksGroupIdT = async (userId: number) => {
    const group = await prisma.groups.findFirst({
        select: {
            GroupID: true
        },
        where: {
            UserID: userId,
            Name: "My Books"
        }
    });
    return group?.GroupID;
}


/**
 * Finds the date of user's last log in. Must be called
 * with an existing user id, or an error is thrown.
 * @param userId ID of user to get last login of.
 * @returns A promise of an object containing the last login 
 * as a date.
 */
const getLastLoginT = async (userId: number) => {
    const lastLogin = await prisma.users.findUniqueOrThrow({
        select: {
            LastLogin: true
        },
        where: {
            UserID :userId
        }
    });
    return lastLogin
}

/**
 * Gets BookID, Title, Author, Tags and Location (all data
 * needed for Book Object) for every book the user owns.
 * @param userId The user to get the books of.
 * @returns A list of objects that can be converted into book
 * objects.
 */
const getBooksT = async (userId: number) => {
    const groupOfBooks = await prisma.groups.findMany({
        where: {
            // Condition to find group containing all of 
            // user's books
            Name: "My Books",
            UserID: userId
        },
        select: {
            // Get Books in the group
            BooksInGroup: {
                select: {
                    Books: {
                        select: {
                            // Get details of each book
                            BookID: true,
                            Title: true,
                            Author: true,
                            // Get tags in the book
                            TagsInBook: {
                                select: {
                                    Tags: {
                                        select: {
                                            Tag: true
                                        }
                                    }
                                }
                            }
                        },
                    }
                }
            },
            Users: {
                select: {
                    Location: true,
                    Username: true
                }
            }
        }
    });
    return groupOfBooks;
}


/**
 * Gets all books that have the same title as the title passed in.
 * @param title The title to search for.
 * @returns A list of all book IDs of books that match the title.
 */
const getBooksWithTitleT = async (title: string) => {
    const books = await prisma.books.findMany({
        select: {
            BookID: true,
        },
        where: {
            Title: title
        }
    });
    return books.map(book => book.BookID)
}

/**
 * Gets the id, name and bookIds for each group that a user
 * owns. Must be called with a valid userId.
 * @param userId Id of user to get groups of.
 * @returns Data required to form a list of group objects.
 */
const getGroupsT = async (userId: number) => {
    const groupsData = await prisma.groups.findMany({
        where: {
            // Only groups for this user
            UserID: userId
        },
        select: {
            // Data in the Groups object
            GroupID: true,
            Name: true,
            BooksInGroup: {
                select: {
                    // Book IDs from the BooksInGroup Object
                    BookID: true
                }
            }
        }
    });
    return groupsData;
}

/**
 * Gets a list of all groups that contain a book with the same title
 * as the given title.
 * @param bookName Name of book to get groups of. If book title doesn't exist,
 * empty list will be returned.
 * @returns A list of group ids.
 */
const getGroupsWithBookT = async (bookName: string) => {
    const groups = await prisma.booksInGroup.findMany({
        where: {
            Books: {
                Title: bookName
            }
        },
        select: {
            GroupID: true
        }
    });
    return groups.map(group => group.GroupID)
}

/**
 * Gets a list of books associated with a group.
 * @param groupId ID of group to get books for.
 * @returns A list of book IDs.
 */
const getBooksInGroupT = async (groupId: number) => {
    const books = await prisma.booksInGroup.findMany({
        where: {
            GroupID: groupId
        },
        select: {
            BookID: true
        }
    });
    return books.map(book => book.BookID);
}


/**
 * Gets the details of a book for each bookID passed in.
 * @param bookIds List of bookIDs to get details of.
 * @returns A list of BookType objects corresponding to the bookIDs
 * passed in.
 */
const getBooksFromIdsT = async (bookIds: Array<number>) => {
    const books: Array<BookType> = [];
    for (let bookId of bookIds) {
        const book = await prisma.books.findFirst({
            where: {
                BookID: bookId
            },
            select: {
                // Get book details from Books
                BookID: true,
                Title: true,
                Author: true,
                // Get list of tags from Tags
                TagsInBook: {
                    select: {
                        Tags: {
                            select: {
                                Tag: true
                            }
                        }
                    }
                },
                // Get location of book from Users
                BooksInGroup: {
                    select: {
                        Groups: {
                            select: {
                                Users: {
                                    select: {
                                        Location: true,
                                        Username: true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
        if (book === null) {
            // Book doesn't exist
            continue;
        }
        // Push book to books in BookType form
        books.push({
            bookID: book.BookID,
            title: book.Title,
            author: book.Author,
            tags: book.TagsInBook.map(tag => tag.Tags.Tag),
            location: book.BooksInGroup[0].Groups.Users.Location,
            user: book.BooksInGroup[0].Groups.Users.Username
        });
    }
    return books;
}


/**
 * Returns all exchanges of a specific status for a user.
 * @param userId User to get exchages for.
 * @returns A list of exchanges.
 */
const getExchangesT = async (userId: number, status: string) => {
    const exchanges = await prisma.exchanges.findMany({
        where: {
            // Lender or Borrower can be specified user
            OR: [
                {
                    LenderID: userId
                },
                {
                    BorrowerID: userId
                }
            ],
            // Exchanges must be complete
            AND: {
                Status: status
            }
        }
    });
    return exchanges
}

/**
 * Gets the first exchange with a matching exchange ID
 * @param exchangeId The ID of the exchange.
 * @returns The given exchange or null if it doesn't exist.
 */
const getExchangeT = async (
    exchangeId: number
) => {
    const exchange = await prisma.exchanges.findFirst({
        where: {
            ExchangeID: exchangeId
        }
    });
    return exchange;
}

/**
 * Returns requirement and requirement ID for all requirements in a 
 * given exchange.
 * @param exchangeId Exchange to get requirements of.
 * @returns A list of reuquirements and their ids.
 */
const getRequirementsT = async (exchangeId: number) => {
    const requirements = await prisma.requirementsInExchange.findMany({
        select: {
            Requirements: {
                select: {
                    RequirementID: true,
                    Requirement: true
                }
            }
        },
        where: {
            ExchangeID: exchangeId
        }
    });
    return requirements.map(requirement => {
        return {
            RequirementID: requirement.Requirements.RequirementID,
            Requirement: requirement.Requirements.Requirement
        }
    })
}

/**
 * Gets all ratings linked to a given exchange.
 * @param exchangeId Exchange the rating is linked to.
 * @returns The ratings linked to that exchange.
 */
const getRatingsT = async (exchangeId: number) => {
    const ratings = prisma.ratings.findMany({
        where: {
            ExchangeID: exchangeId
        }
    })
    return ratings
}

/**
 * Gets a list of requirements and whether they were met
 * for a given rating.
 * @param ratingId Id of rating to get requirements for.
 * @returns List of requirements and whether they were met or not.
 */
const getRequirementsMetT = async (ratingId: number) => {
    const requirementsMet = await prisma.requirementsMet.findMany({
        where: {
            RatingID: ratingId
        },
        select: {
            SpecificRequirements: {
                select: {
                    // Get requirement name from inside
                    // SpecificRequirements table
                    Requirement: true,
                }
            },
            RequirementMet: true
        }
    })
    return requirementsMet
}

/**
 * Object of read transactions
 */
const ReadTransactions = {
    getUsernameT,
    getUserSaltT,
    getUserPasswordT,
    getUserIdT,
    getUserLocationT,
    getUserGroupsT,
    getMyBooksGroupIdT,
    getLastLoginT,
    getBooksT,
    getBooksWithTitleT,
    getGroupsT,
    getGroupsWithBookT,
    getBooksInGroupT,
    getBooksFromIdsT,
    getExchangesT,
    getExchangeT,
    getRequirementsT,
    getRatingsT,
    getRequirementsMetT
}

export default ReadTransactions