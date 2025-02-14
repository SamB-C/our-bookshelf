-- CreateTable
CREATE TABLE "Books" (
    "BookID" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "Title" TEXT NOT NULL,
    "Author" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "BooksInGroup" (
    "BookID" INTEGER NOT NULL,
    "GroupID" INTEGER NOT NULL,

    PRIMARY KEY ("BookID", "GroupID"),
    CONSTRAINT "BooksInGroup_GroupID_fkey" FOREIGN KEY ("GroupID") REFERENCES "Groups" ("GroupID") ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT "BooksInGroup_BookID_fkey" FOREIGN KEY ("BookID") REFERENCES "Books" ("BookID") ON DELETE CASCADE ON UPDATE RESTRICT
);

-- CreateTable
CREATE TABLE "Exchanges" (
    "ExchangeID" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "LenderID" INTEGER NOT NULL,
    "BorrowerID" INTEGER NOT NULL,
    "BookID" INTEGER NOT NULL,
    "AgreedByLender" BOOLEAN NOT NULL,
    "AgreedByBorrower" BOOLEAN NOT NULL,
    "LendingDate" DATETIME NOT NULL,
    "ReturnDate" DATETIME NOT NULL,
    "Status" TEXT NOT NULL,
    CONSTRAINT "Exchanges_BookID_fkey" FOREIGN KEY ("BookID") REFERENCES "Books" ("BookID") ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT "Exchanges_BorrowerID_fkey" FOREIGN KEY ("BorrowerID") REFERENCES "Users" ("UserID") ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT "Exchanges_LenderID_fkey" FOREIGN KEY ("LenderID") REFERENCES "Users" ("UserID") ON DELETE CASCADE ON UPDATE RESTRICT
);

-- CreateTable
CREATE TABLE "Groups" (
    "GroupID" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "UserID" INTEGER NOT NULL,
    "Name" TEXT NOT NULL,
    CONSTRAINT "Groups_UserID_fkey" FOREIGN KEY ("UserID") REFERENCES "Users" ("UserID") ON DELETE CASCADE ON UPDATE RESTRICT
);

-- CreateTable
CREATE TABLE "Ratings" (
    "RatingID" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "AccountID" INTEGER NOT NULL,
    "UserRole" TEXT NOT NULL,
    "ExchangeID" INTEGER NOT NULL,
    "StarRating" INTEGER NOT NULL,
    "Comment" TEXT NOT NULL,
    "StartDateMet" BOOLEAN NOT NULL,
    "EndDateMet" BOOLEAN NOT NULL,
    CONSTRAINT "Ratings_ExchangeID_fkey" FOREIGN KEY ("ExchangeID") REFERENCES "Exchanges" ("ExchangeID") ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT "Ratings_AccountID_fkey" FOREIGN KEY ("AccountID") REFERENCES "Users" ("UserID") ON DELETE CASCADE ON UPDATE RESTRICT
);

-- CreateTable
CREATE TABLE "RequirementsInExchange" (
    "RequirementID" INTEGER NOT NULL,
    "ExchangeID" INTEGER NOT NULL,

    PRIMARY KEY ("RequirementID", "ExchangeID"),
    CONSTRAINT "RequirementsInExchange_ExchangeID_fkey" FOREIGN KEY ("ExchangeID") REFERENCES "Exchanges" ("ExchangeID") ON DELETE CASCADE ON UPDATE RESTRICT
);

-- CreateTable
CREATE TABLE "RequirementsMet" (
    "RequirementID" INTEGER NOT NULL,
    "RatingID" INTEGER NOT NULL,
    "RequirementMet" BOOLEAN NOT NULL,

    PRIMARY KEY ("RequirementID", "RatingID"),
    CONSTRAINT "RequirementsMet_RatingID_fkey" FOREIGN KEY ("RatingID") REFERENCES "Ratings" ("RatingID") ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT "RequirementsMet_RequirementID_fkey" FOREIGN KEY ("RequirementID") REFERENCES "SpecificRequirements" ("RequirementID") ON DELETE CASCADE ON UPDATE RESTRICT
);

-- CreateTable
CREATE TABLE "SpecificRequirements" (
    "RequirementID" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "Requirement" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Tags" (
    "TagId" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "Tag" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "TagsInBook" (
    "TagID" INTEGER NOT NULL,
    "BookID" INTEGER NOT NULL,

    PRIMARY KEY ("TagID", "BookID"),
    CONSTRAINT "TagsInBook_BookID_fkey" FOREIGN KEY ("BookID") REFERENCES "Books" ("BookID") ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT "TagsInBook_TagID_fkey" FOREIGN KEY ("TagID") REFERENCES "Tags" ("TagId") ON DELETE CASCADE ON UPDATE RESTRICT
);

-- CreateTable
CREATE TABLE "Users" (
    "UserID" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "Username" TEXT NOT NULL,
    "Email" TEXT NOT NULL,
    "HashedPassword" TEXT NOT NULL,
    "Salt" TEXT NOT NULL,
    "LastLogin" DATETIME NOT NULL,
    "AcknowledgedDisclaimer" BOOLEAN NOT NULL DEFAULT false,
    "Location" TEXT NOT NULL
);
