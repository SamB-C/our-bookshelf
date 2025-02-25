/*
  Warnings:

  - Made the column `BookID` on table `Exchanges` required. This step will fail if there are existing NULL values in that column.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Exchanges" (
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
INSERT INTO "new_Exchanges" ("AgreedByBorrower", "AgreedByLender", "BookID", "BorrowerID", "ExchangeID", "LenderID", "LendingDate", "ReturnDate", "Status") SELECT "AgreedByBorrower", "AgreedByLender", "BookID", "BorrowerID", "ExchangeID", "LenderID", "LendingDate", "ReturnDate", "Status" FROM "Exchanges";
DROP TABLE "Exchanges";
ALTER TABLE "new_Exchanges" RENAME TO "Exchanges";
CREATE TABLE "new_Ratings" (
    "RatingID" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "AccountID" INTEGER,
    "UserRole" TEXT NOT NULL,
    "ExchangeID" INTEGER,
    "StarRating" INTEGER NOT NULL,
    "Comment" TEXT NOT NULL,
    "StartDateMet" BOOLEAN NOT NULL,
    "EndDateMet" BOOLEAN NOT NULL,
    CONSTRAINT "Ratings_ExchangeID_fkey" FOREIGN KEY ("ExchangeID") REFERENCES "Exchanges" ("ExchangeID") ON DELETE SET NULL ON UPDATE RESTRICT,
    CONSTRAINT "Ratings_AccountID_fkey" FOREIGN KEY ("AccountID") REFERENCES "Users" ("UserID") ON DELETE SET NULL ON UPDATE RESTRICT
);
INSERT INTO "new_Ratings" ("AccountID", "Comment", "EndDateMet", "ExchangeID", "RatingID", "StarRating", "StartDateMet", "UserRole") SELECT "AccountID", "Comment", "EndDateMet", "ExchangeID", "RatingID", "StarRating", "StartDateMet", "UserRole" FROM "Ratings";
DROP TABLE "Ratings";
ALTER TABLE "new_Ratings" RENAME TO "Ratings";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
