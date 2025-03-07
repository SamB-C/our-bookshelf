import { manageBook } from "@/app/[username]/my-library/requests";
import { resetDatabase } from "@/src/lib/setupTestData";


const main = async () => {
    await resetDatabase();
    console.log(await manageBook(
        {
            "My Books": true,
            "Group 1": false
        },
        1,
        "Bob"
    ));
}

main();