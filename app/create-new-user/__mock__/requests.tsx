// Mock functions for Create New User page requests

/**
 * Mock function for CreateNewUserAttempt request.
 * @param username Username of new user
 * @param email Email of new user
 * @param location Location of new user
 * @param hashedPassword Password of new user
 * @param salt Salt for new user
 * @returns 'Username already Exists' | 'Invalid email' | 'Success'
 */
export const CreateNewUserAttempt = async (
    username: string,
    email: string,
    location: string,
    hashedPassword: string,
    salt: string
) => {
    if (username === 'AlreadyAUser') {
        return 'Username already exists';
    } else if (email !== 'user1@example.com') {
        return 'Invalid email';
    } else {
        return 'Success';
    }
};