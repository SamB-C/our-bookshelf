-- SQLite
-- Create table
CREATE TABLE RequirementsInExchange (
    RequirementID INTEGER NOT NULL,
    ExchangeID INTEGER NOT NULL,
    PRIMARY KEY (RequirementID, ExchangeID),
    FOREIGN KEY (RequirementID) REFERENCES Requirements(RequirementID),
    FOREIGN KEY (ExchangeID) REFERENCES Exchanges(ExchangeID)
);
-- Insert test data into RequirementsInExchange
INSERT INTO RequirementsInExchange (RequirementID, ExchangeID)
VALUES (1, 1);
-- Insert test data into other tables
INSERT INTO SpecificRequirements (RequirementID, Requirement)
VALUES (1, 'Requirement 1');
INSERT INTO Exchanges (
        ExchangeID,
        LenderID,
        BorrowerID,
        BookID,
        AgreedByLender,
        AgreedByBorrower,
        LendingDate,
        ReturnDate,
        Status
    )
VALUES (
        1,
        1,
        2,
        1,
        1,
        1,
        '2025-01-01',
        '2025-01-02',
        'Complete'
    );
-- Test structure of RequirementsInExchange
SELECT *
FROM RequirementsInExchange;
-- Test relationship of RequirementsInExchange with 
-- SpecificRequirements and Exchanges
SELECT Exchanges.BookID,
    SpecificRequirements.Requirement
FROM RequirementsInExchange
    JOIN SpecificRequirements ON RequirementsInExchange.RequirementID = SpecificRequirements.RequirementID
    JOIN Exchanges ON RequirementsInExchange.ExchangeID = Exchanges.ExchangeID;
-- Delete test data
DELETE FROM RequirementsInExchange
WHERE RequirementID = 1;
DELETE FROM SpecificRequirements
WHERE RequirementID = 1;
DELETE FROM Exchanges
WHERE ExchangeID = 1;