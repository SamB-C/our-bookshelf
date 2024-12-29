-- SQLite
CREATE TABLE Books (
    BookID INTEGER PRIMARY KEY AUTOINCREMENT,
    Title TEXT NOT NULL,
    Author TEXT NOT NULL
);
INSERT INTO Books (BookID, Title, Author)
VALUES (1, 'A Christmas Carol', 'Charles Dickens');
SELECT *
FROM Books;
DELETE FROM Books
WHERE Title = 'A Christmas Carol';