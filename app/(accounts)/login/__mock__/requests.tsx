// Create mock functions for requests

// Test data
const CORRECT_USERNAME = 'User1';
const CORRECT_PASSWORD = 'Password123';


/**
 * Mock function for loginAttempt
 * @param username - The test username
 * @param password - The test password
 * @returns - Return true if test username and password match the correct test data, otherwise return false
 */
export const loginAttempt = (username: string, password: string): string => {
    if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
        return 'Login Successful';
    } else {
        return 'Incorrect Username or Password';
    }
};


/**
 * Mock function for getUserSalt
 * @param username - The test username
 * @returns Text 'Salt' or null
 */
export const getUserSalt = (username: string): string | null => {
    if (username === CORRECT_USERNAME) {
        return 'Salt';
    } else {
        return null;
    }
}