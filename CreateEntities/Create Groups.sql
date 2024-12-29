-- SQLite
CREATE TABLE Groups (
    GroupID INTEGER PRIMARY KEY AUTOINCREMENT,
    UserID INTEGER,
    Name TEXT,
    FOREIGN KEY(UserID) REFERENCES Users(UserID)
);


INSERT INTO Users (UserID, Username, Email, HashedPassword, Salt, LastLogin, AcknowledgedDisclaimer, Location)
VALUES (1, 'Alice', 'a@a.com', 'Aaaaaaaa', '1111', '1000-01-01', 1, 'Antartica');
INSERT INTO Groups (UserID, Name) VALUES (1, 'Group 1');


SELECT * FROM Groups;
SELECT * FROM Users;
SELECT Groups.Name, Users.Username, Users.AcknowledgedDisclaimer
FROM Groups
JOIN Users ON Groups.UserID = Users.UserID;

DELETE FROM Groups WHERE GroupID = 1 AND UserID = 1 AND Name = 'Group 1';
DELETE FROM Users WHERE UserID = 1 AND Username = 'Alice' and Email = 'a@a.com';
