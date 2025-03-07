import { deleteGroup } from "@/app/[username]/my-library/requests";
import { resetDatabase } from "@/src/lib/setupTestData";


const main = async () => {
    await resetDatabase();
    console.log(await deleteGroup("Alice", "My Books"));
    console.log(await deleteGroup("Bob", "Group 1"));
}

main();