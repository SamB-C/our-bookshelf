-- SQLite
-- Create table
CREATE TABLE TagsInBook (
    TagID INTEGER NOT NULL,
    BookID INTEGER NOT NULL,
    PRIMARY KEY (TagID, BookID),
    FOREIGN KEY (TagID) REFERENCES Tags (TagID),
    FOREIGN KEY (BookID) REFERENCES Books (BookID)
);
-- Add the test data for TagsInBook
INSERT INTO TagsInBook (TagID, BookID)
VALUES (1, 1);
-- Add the test data
INSERT INTO Books (BookID, Title, Author)
VALUES (1, 'A Christmas Carol', 'Charles Dickens');
INSERT INTO Tags (TagID, Tag)
VALUES (1, 'Tag 1');
-- Test structure of table
SELECT *
FROM TagsInBook;
-- Test relationship of TagsInBook with Tags and Books
SELECT Books.Title,
    Tags.Tag
FROM TagsInBook
    JOIN Tags ON TagsInBook.TagID = Tags.TagID
    JOIN Books ON TagsInBook.BookID = Books.BookID;
-- Delete the test data
DELETE FROM TagsInBook
WHERE TagID = 1
    AND BookID = 1;
DELETE FROM Books
WHERE Title = 'A Christmas Carol'
    AND Author = 'Charles Dickens';
DELETE FROM Tags
WHERE Tag = 'Tag 1';