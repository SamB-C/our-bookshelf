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


// Test data
const OLD_PASSWORD = "Password1234!";

/**
 * Mock function for the changePassword request. If oldPassword is not equal to OLD_PASSWORD, return 'Old password is incorrect.'
 * Otherwise, return 'Password changed successfully.'
 * @param user - No effect
 * @param oldPassword - Old password to check
 * @param newPassword - No effect
 * @param salt - No effect
 * @returns 'Old password is incorrect.' | 'Password changed successfully.'
 */
export const changePassword = (user:string, oldPassword: string, newPassword: string, salt: string) => {
    if (oldPassword !== OLD_PASSWORD) {
        return 'Old password is incorrect.';
    } else {
        return 'Password changed successfully.';
    }
}