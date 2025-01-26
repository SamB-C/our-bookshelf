// Define book type
export interface BookType {
    bookId: number,
    title: string,
    author: string,
    tags: Array<string>,
    location: string
}

// Define Exchange type
export interface ExchangeType {
    state: "pending" | "current" | "complete",
    exchangeId: number,
    book: BookType,
    users: {
        lending: string,
        borrowing: string
    },
    confirmed: {
        lender: boolean,
        borrower: boolean
    },
    requirements: RequirementType[],
    startDate: string,
    endDate: string
}


// Define Requirement type
export interface RequirementType {
    id: number,
    requirement: string
}