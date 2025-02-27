import { Status, UserRole } from "@/src/types/enums";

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

interface Ratings {
    RatingID: number,
    AccountID: number | null,
    UserRole: string,
    ExchangeID: number | null,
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