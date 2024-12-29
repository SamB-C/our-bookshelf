-- SQLite
CREATE TABLE Users (
    UserID INTEGER PRIMARY KEY AUTOINCREMENT,
    Username TEXT NOT NULL,
    Email TEXT NOT NULL,
    HashedPassword TEXT NOT NULL,
    Salt TEXT NOT NULL,
    LastLogin TIMESTAMP NOT NULL,
    AcknowledgedDisclaimer BOOLEAN NOT NULL DEFAULT 0,
    Location TEXT NOT NULL
);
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
SELECT *
FROM Users;
DELETE FROM Users
WHERE Username = 'Alice';