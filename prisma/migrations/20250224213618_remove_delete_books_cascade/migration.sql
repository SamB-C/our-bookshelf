-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Exchanges" (
    "ExchangeID" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "LenderID" INTEGER NOT NULL,
    "BorrowerID" INTEGER NOT NULL,
    "BookID" INTEGER,
    "AgreedByLender" BOOLEAN NOT NULL,
    "AgreedByBorrower" BOOLEAN NOT NULL,
    "LendingDate" DATETIME NOT NULL,
    "ReturnDate" DATETIME NOT NULL,
    "Status" TEXT NOT NULL,
    CONSTRAINT "Exchanges_BookID_fkey" FOREIGN KEY ("BookID") REFERENCES "Books" ("BookID") ON DELETE SET NULL ON UPDATE RESTRICT,
    CONSTRAINT "Exchanges_BorrowerID_fkey" FOREIGN KEY ("BorrowerID") REFERENCES "Users" ("UserID") ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT "Exchanges_LenderID_fkey" FOREIGN KEY ("LenderID") REFERENCES "Users" ("UserID") ON DELETE CASCADE ON UPDATE RESTRICT
);
INSERT INTO "new_Exchanges" ("AgreedByBorrower", "AgreedByLender", "BookID", "BorrowerID", "ExchangeID", "LenderID", "LendingDate", "ReturnDate", "Status") SELECT "AgreedByBorrower", "AgreedByLender", "BookID", "BorrowerID", "ExchangeID", "LenderID", "LendingDate", "ReturnDate", "Status" FROM "Exchanges";
DROP TABLE "Exchanges";
ALTER TABLE "new_Exchanges" RENAME TO "Exchanges";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
