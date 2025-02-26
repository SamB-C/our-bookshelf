import { changeEmail, changeLocation, changePassword, changeUsername } from "@/app/[username]/(accounts)/account-details/requests";
import { resetDatabase } from "@/src/lib/setupTestData";

const main = async () => {
    await resetDatabase();
    const repeatUsername = changeUsername("Alice", "Bob");
    const changeUsernameSuccess = changeUsername("Charlie", "Fred");
    const invalidEmail = changeEmail("Bob", "a@.com");
    const changeEmailSucess = changeEmail("Bob", "bob@bob.bob");
    const changeLocationSuccess = changeLocation("Bob", "Equator");
    const changeLocationInvalidUsername = changeLocation("Fred", "Chile");
    const changePasswordFail = changePassword("Charlie", "asdf", "MyNewPassword", "101010");
    const changePasswordSuccess = changePassword("Bob", "45c8acd51cefce8921b146b4f7e4077e34e88e41fe201867dbb5834fab9bee83", "MyNewPassword", "101010");
    console.log(`Repeat Username: ${await repeatUsername}`);
    console.log(`Change Username: ${await changeUsernameSuccess}`);
    console.log(`Invalid Email: ${await invalidEmail}`);
    console.log(`Change Email: ${await changeEmailSucess}`);
    console.log(`Change Location: ${await changeLocationSuccess}`);
    console.log(`Invalid Username: ${await changeLocationInvalidUsername}`);
    console.log(`Bad Password: ${await changePasswordFail}`);
    console.log(`Change Password: ${await changePasswordSuccess}`);
}

main();