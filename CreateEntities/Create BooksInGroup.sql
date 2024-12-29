-- SQLite
CREATE TABLE BooksInGroup (
    BookID INTEGER NOT NULL,
    GroupID INTEGER NOT NULL,
    PRIMARY KEY (BookID, GroupID),
    FOREIGN KEY (BookID) REFERENCES Books(BookID),
    FOREIGN KEY (GroupID) REFERENCES Groups(GroupID)
);


-- Add entry to table
INSERT INTO BooksInGroup (BookID, GroupID) 
VALUES (1, 1);
-- Add entries to related tables
INSERT INTO Books (BookID, Title, Author)
VALUES (1, 'A Christmas Carol', 'Charles Dickens');
INSERT INTO Groups (GroupID, UserID, Name) 
VALUES (1, 1, 'Group 1');

-- Query to check correct structure of BooksInGroup
SELECT * FROM BooksInGroup;


-- Query to check relationship of BooksInGroup
-- with Books and with Groups
SELECT Groups.Name, Books.Title, Books.Author
FROM BooksInGroup
JOIN Books ON BooksInGroup.BookID = Books.BookID
JOIN Groups ON BooksInGroup.GroupID = Groups.GroupID;

-- Remove test data
DELETE FROM BooksInGroup
WHERE BookID = 1 AND GroupID = 1;
DELETE FROM Books
WHERE Title = 'A Christmas Carol';
DELETE FROM Groups
WHERE Name = 'Group 1';