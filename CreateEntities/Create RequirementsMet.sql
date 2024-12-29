-- SQLite
-- Create table
CREATE TABLE RequirementsMet (
    RequirementID INTEGER NOT NULL,
    RatingID INTEGER NOT NULL,
    RequirementMet BOOLEAN NOT NULL,
    PRIMARY KEY (RequirementID, RatingID),
    FOREIGN KEY (RequirementID) REFERENCES SpecificRequirements(RequirementID),
    FOREIGN KEY (RatingID) REFERENCES Ratings(RatingID)
);
-- Insert test data for RequirementsMet
INSERT INTO RequirementsMet (RequirementID, RatingID, RequirementMet)
VALUES (1, 1, 1);
-- Insert test data for other tables
INSERT INTO SpecificRequirements (RequirementID, Requirement)
VALUES (1, 'Requirement 1');
INSERT INTO Ratings (
        RatingID,
        AccountID,
        UserRole,
        ExchangeID,
        StarRating,
        Comment,
        StartDateMet,
        EndDateMet
    )
VALUES (1, 1, 'Lending', 1, 5, 'Went smoothly', 1, 1);
-- Test structure of RequirementsMet
SELECT *
FROM RequirementsMet;
-- Test relationship of RequirementsMet with SpecificRequirements
-- and Ratings
SELECT Ratings.AccountID,
    SpecificRequirements.Requirement,
    RequirementsMet.RequirementMet
FROM RequirementsMet
    JOIN SpecificRequirements ON RequirementsMet.RequirementID = SpecificRequirements.RequirementID
    JOIN Ratings ON RequirementsMet.RatingID = Ratings.RatingID;
-- Delete test data
DELETE FROM RequirementsMet
WHERE RequirementID = 1
    AND RatingID = 1;
DELETE FROM SpecificRequirements
WHERE RequirementID = 1;
DELETE FROM Ratings
WHERE RatingID = 1;