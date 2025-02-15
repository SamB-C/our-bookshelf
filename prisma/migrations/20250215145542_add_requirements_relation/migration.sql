-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_RequirementsInExchange" (
    "RequirementID" INTEGER NOT NULL,
    "ExchangeID" INTEGER NOT NULL,

    PRIMARY KEY ("RequirementID", "ExchangeID"),
    CONSTRAINT "RequirementsInExchange_ExchangeID_fkey" FOREIGN KEY ("ExchangeID") REFERENCES "Exchanges" ("ExchangeID") ON DELETE CASCADE ON UPDATE RESTRICT,
    CONSTRAINT "RequirementsInExchange_RequirementID_fkey" FOREIGN KEY ("RequirementID") REFERENCES "SpecificRequirements" ("RequirementID") ON DELETE CASCADE ON UPDATE RESTRICT
);
INSERT INTO "new_RequirementsInExchange" ("ExchangeID", "RequirementID") SELECT "ExchangeID", "RequirementID" FROM "RequirementsInExchange";
DROP TABLE "RequirementsInExchange";
ALTER TABLE "new_RequirementsInExchange" RENAME TO "RequirementsInExchange";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
