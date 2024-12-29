-- SQLite
-- Create table
CREATE TABLE Exchanges (
    ExchangeID INTEGER PRIMARY KEY AUTOINCREMENT,
    LenderID INTEGER NOT NULL,
    BorrowerID INTEGER NOT NULL,
    BookID INTEGER NOT NULL,
    AgreedByLender BOOLEAN NOT NULL,
    AgreedByBorrower BOOLEAN NOT NULL,
    LendingDate TIMESTAMP NOT NULL,
    ReturnDate TIMESTAMP NOT NULL,
    Status TEXT NOT NULL,
    FOREIGN KEY (LenderID) REFERENCES Users(UserID),
    FOREIGN KEY (BorrowerID) REFERENCES Users(UserID),
    FOREIGN KEY (BookID) REFERENCES Books(BookID)
);
-- Insert test data for Exchanges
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
-- Insert test data for other entities
INSERT INTO Users (
        UserID,
        Username,
        Email,
        HashedPassword,
        Salt,
        LastLogin,
        AcknowledgedDisclaimer,
        Location
    )
VALUES (
        1,
        'Alice',
        'a@a.com',
        'Aaaaaaaa',
        '1111',
        '1000-01-01',
        1,
        'Antartica'
    ),
    (
        2,
        'Bob',
        'b@b.com',
        'Bbbbbbbb',
        '2222',
        '2000-02-02',
        1,
        'Antartica'
    );
INSERT INTO Books (BookID, Title, Author)
VALUES (1, 'A Christmas Carol', 'Charles Dickens');
-- Query structure of Exchanges
SELECT *
FROM Exchanges;
-- Query relationship of Exchanges with Users and Books
SELECT Lender.Username,
    Borrower.Username,
    Books.Title,
    Exchanges.Status
FROM Exchanges
    Join Users as Lender ON Exchanges.LenderID = Lender.UserID
    Join Users as Borrower ON Exchanges.BorrowerID = Borrower.UserID
    Join Books ON Exchanges.BookID = Books.BookID;
-- Delete test data
DELETE FROM Exchanges
WHERE ExchangeID = 1;
DELETE FROM Users
WHERE UserID IN (1, 2);
DELETE FROM Books
WHERE BookID = 1;