import { prisma } from '@/src/lib/prisma';
import DatabaseTypes from '@/src/types/entityTypes';
import { promises as fs } from 'fs';

/**
 * Gets the data from the JSON file for the given entity.
 * @param entityName Name of entity to get data for.
 * @returns Array of objects representing the entity.
 */
const getEntity = async (entityName: string) => {
    const data = await fs.readFile(`testDataJSON/${entityName}.json`, 'utf-8');
    return JSON.parse(data);
};


/**
 * Converts date from format 'YYYY-MM-DD' to ISO-8601 DateTime format.
 * @param date Date to convert.
 * @returns Date in ISO-8601 DateTime format.
 */
const convertDate = (date: string) => {
    return date + "T00:00:00.00Z";
}

/**
 * Enum for the names of entities in the database.
 */
export enum Entities {
    Users = "Users",
    Groups = "Groups",
    Books = "Books",
    BooksInGroup = "BooksInGroup",
    Tags = "Tags",
    TagsInBook = "TagsInBook",
    Exchanges = "Exchanges",
    SpecificRequirements = "SpecificRequirements",
    RequirementsInExchange = "RequirementsInExchange",
    Ratings = "Ratings",
    RequirementsMet = "RequirementsMet"
}

/**
 * Set up the test database with the data from the JSON files.
 */
export const setUpTestDatbase = async () => {
    // Entities ordered by their dependencies on each other
    // There was no way of implementing this as a loop as the 
    // prisma client treats the entities as an object with methods,
    // rather than taking the entity name as an argument.

    // Get data for entity
    const usersData: Array<DatabaseTypes[typeof Entities.Users]> 
        = await getEntity(Entities.Users);
    // Convert date strings to ISO-8601 DateTime format
    const usersDataUpdateDates = usersData.map(user => {
        return {
            ...user,
            LastLogin: convertDate(user.LastLogin),
        }
    });
    // Create query to populate entity
    const createUsers =  prisma.users.createMany({
        data: usersDataUpdateDates
    });

    const groupsData: Array<DatabaseTypes[typeof Entities.Groups]> 
        = await getEntity(Entities.Groups);
    const createGroups = prisma.groups.createMany({
        data: groupsData
    });

    const booksData: Array<DatabaseTypes[typeof Entities.Books]> 
        = await getEntity(Entities.Books);
    const createBooks = prisma.books.createMany({
        data: booksData
    });

    const bookInGroupData: Array<DatabaseTypes[typeof Entities.BooksInGroup]> 
        = await getEntity(Entities.BooksInGroup);
    const createBooksInGroup = prisma.booksInGroup.createMany({
        data: bookInGroupData
    });

    const tagsData: Array<DatabaseTypes[typeof Entities.Tags]> 
        = await getEntity(Entities.Tags);
    const createTags = prisma.tags.createMany({
        data: tagsData
    });

    const tagsInBookData: Array<DatabaseTypes[typeof Entities.TagsInBook]> 
        = await getEntity(Entities.TagsInBook);
    const createTagsInBok = prisma.tagsInBook.createMany({
        data: tagsInBookData
    });

    const exchangesData: Array<DatabaseTypes[typeof Entities.Exchanges]> 
        = await getEntity(Entities.Exchanges);
    // Convert date strings to ISO-8601 DateTime format
    const exchangesDataUpdateDates = exchangesData.map(exchange => {
        return {
            ...exchange,
            LendingDate: convertDate(exchange.LendingDate),
            ReturnDate: convertDate(exchange.ReturnDate)
        }
    });
    const createExchanges = prisma.exchanges.createMany({
        data: exchangesDataUpdateDates
    });

    const specificRequirementsData: Array<DatabaseTypes[typeof Entities.SpecificRequirements]> 
        = await getEntity(Entities.SpecificRequirements);
    const createSpecificRequirements = prisma.specificRequirements.createMany({
        data: specificRequirementsData
    });

    const requirmentsInExchangeData: Array<DatabaseTypes[typeof Entities.RequirementsInExchange]> 
        = await getEntity(Entities.RequirementsInExchange);
    const createRequirementsInExchange = prisma.requirementsInExchange.createMany({
        data: requirmentsInExchangeData
    });

    const ratingsData: Array<DatabaseTypes[typeof Entities.Ratings]> 
        = await getEntity(Entities.Ratings);
    const createRatings = prisma.ratings.createMany({
        data: ratingsData
    });

    const requirementsMetData: Array<DatabaseTypes[typeof Entities.RequirementsMet]> 
        = await getEntity(Entities.RequirementsMet);
    const createRequirementsMet = prisma.requirementsMet.createMany({
        data: requirementsMetData
    });

    // Create all data in one transaction
    await prisma.$transaction([
        createUsers,
        createGroups,
        createBooks,
        createBooksInGroup,
        createTags,
        createTagsInBok,
        createExchanges,
        createSpecificRequirements,
        createRequirementsInExchange,
        createRatings,
        createRequirementsMet
    ]);
}

/**
 * Delete all data from the test database.
 */
const deleteAllData = async () => {
    // Entities ordered by their dependencies on each other
    // Entities are deleted in reverse order to their creation
    const deleteData = [
        prisma.requirementsMet.deleteMany(),
        prisma.ratings.deleteMany(),
        prisma.requirementsInExchange.deleteMany(),
        prisma.specificRequirements.deleteMany(),
        prisma.exchanges.deleteMany(),
        prisma.tagsInBook.deleteMany(),
        prisma.tags.deleteMany(),
        prisma.booksInGroup.deleteMany(),
        prisma.books.deleteMany(),
        prisma.groups.deleteMany(),
        prisma.users.deleteMany()
    ];

    // Delete all data in one transaction
    await prisma.$transaction(deleteData);
};

/**
 * Reset the test database to its original state.
 */
export const resetDatabase = async () => {
    await deleteAllData();
    await setUpTestDatbase();
};