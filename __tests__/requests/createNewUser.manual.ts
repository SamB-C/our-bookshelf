import { createNewUserAttempt } from "@/app/(accounts)/create-new-user/requests";
import { resetDatabase } from "@/src/lib/setupTestData";


const main = async () => {
    await resetDatabase();
    console.log(await createNewUserAttempt(
        "Alice",
        "f@f.com",
        "Iceland",
        "FakeHashedPassword",
        "5555"
    ));
    console.log(await createNewUserAttempt(
        "Fred",
        "f@.com",
        "Iceland",
        "FakeHashedPassword",
        "5555"
    ));
    try {
        console.dir(await createNewUserAttempt(
            "asdfasdfasdfasdf",
            "f@f.com",
            "Iceland",
            "FakeHashedPassword",
            "5555"
        ));
    } catch (err) {
        console.log(err)
    }
}

main();