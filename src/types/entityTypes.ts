interface Users {
    UserID: number;
    Username: string;
    Email: string;
    HashedPassword: string;
    Salt: string;
    LastLogin: string;
    AcknowledgedDisclaimer: boolean;
    Location: string;
}

interface Groups {
    GroupID: number;
    UserID: number;
    Name: string;
}

interface Books {
    BookID: number,
    Title: string,
    Author: string,
}

interface BooksInGroup {
    BookID: number,
    GroupID: number
}

interface Tags {
    TagId: number,
    Tag: string
}

interface TagsInBook {
    TagID: number,
    BookID: number
}

enum Status {
    Pending = "Pending",
    Current = "Current",
    Complete = "Complete"
}

interface Exchanges {
    ExchangeID: number,
    LenderID: number,
    BorrowerID: number,
    BookID: number,
    AgreedByLender: boolean,
    AgreedByBorrower: boolean,
    LendingDate: string,
    ReturnDate: string,
    Status: Status
}

interface SpecificRequirements {
    RequirementID: number,
    Requirement: string
}

interface RequirementsInExchange {
    RequirementID: number,
    ExchangeID:number
}

enum UserRole {
    Lending = "Lending",
    Borrowing = "Borrowing"
}

interface Ratings {
    RatingID: number,
    AccountID: number,
    UserRole: UserRole,
    ExchangeID: number,
    StarRating: number,
    Comment: string,
    StartDateMet: boolean,
    EndDateMet: boolean
}

interface RequirementsMet {
    RequirementID: number,
    RatingID: number,
    RequirementMet: boolean
}

export default interface DatabaseTypes {
    Users: Users,
    Groups: Groups,
    Books: Books,
    BooksInGroup: BooksInGroup,
    Tags: Tags,
    TagsInBook: TagsInBook,
    Exchanges: Exchanges,
    SpecificRequirements: SpecificRequirements,
    RequirementsInExchange: RequirementsInExchange,
    Ratings: Ratings,
    RequirementsMet: RequirementsMet,
    StatusEnum: Status,
    UserRoleEnum: UserRole,
}