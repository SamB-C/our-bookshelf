-- SQLite
-- Create table
CREATE TABLE Ratings (
    RatingID INTEGER PRIMARY KEY AUTOINCREMENT,
    AccountID INTEGER NOT NULL,
    UserRole TEXT NOT NULL,
    ExchangeID INTEGER NOT NULL,
    StarRating INTEGER NOT NULL,
    Comment TEXT NOT NULL,
    StartDateMet BOOLEAN NOT NULL,
    EndDateMet BOOLEAN NOT NULL,
    FOREIGN KEY (AccountID) REFERENCES Users(UserID),
    FOREIGN KEY (ExchangeID) REFERENCES Exchanges(ExchangeID)
);
-- Insert test data into Ratings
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
VALUES (1, 1, 'Lending', 1, 5, 'Went Smoothly', 1, 1);
-- Insert test data into other tables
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
    );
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
-- Test structure of Ratings
SELECT *
FROM Ratings;
-- Test relationship of Ratings with Users and Exchanges
SELECT Users.Username,
    Ratings.UserRole,
    Exchanges.BookID
FROM Ratings
    JOIN Users ON Ratings.AccountID = Users.UserID
    JOIN Exchanges ON Ratings.ExchangeID = Exchanges.ExchangeID;
-- Delete test data
DELETE FROM Ratings
WHERE RatingID = 1;
DELETE FROM Users
WHERE UserID = 1;
DELETE FROM Exchanges
WHERE ExchangeID = 1;