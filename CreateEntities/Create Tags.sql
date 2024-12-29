-- SQLite
-- Create table
CREATE TABLE Tags (
    TagId INTEGER PRIMARY KEY AUTOINCREMENT,
    Tag TEXT NOT NULL
);
-- Add test data
INSERT INTO Tags (TagID, Tag)
VALUES (1, 'Tag 1');
-- Check table
SELECT *
FROM Tags;
-- Delete test data
DELETE FROM Tags
WHERE Tag = 'Tag 1';