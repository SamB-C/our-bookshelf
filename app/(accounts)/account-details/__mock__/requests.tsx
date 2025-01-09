// Mock functions for Account details page requests

// Test data
const REPEAT_USERNAME = 'User2';

/**
 * Mock function for the changeUsername request. If username is REPEAT_USERNAME, return 'Username already exists'
 * otherwise return 'Username changed'
 * @param oldUsername No effect
 * @param newUsername Username to change to
 * @returns A success or error message
 */
export const changeUsername = (oldUsername: string, newUsername: string) => {
    if (newUsername === REPEAT_USERNAME) {
        return 'Username already exists';
    } else {
        return 'Username changed';
    }
}