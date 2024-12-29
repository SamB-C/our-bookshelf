-- SQLite
-- Create table
CREATE TABLE SpecificRequirements (
    RequirementID INTEGER PRIMARY KEY AUTOINCREMENT,
    Requirement TEXT NOT NULL
);
-- Insert test data
INSERT INTO SpecificRequirements (RequirementID, Requirement)
VALUES (1, 'Requirement 1');
-- Test structure of table
SELECT *
FROM SpecificRequirements;
-- Delete test data
DELETE FROM SpecificRequirements
WHERE RequirementID = 1;