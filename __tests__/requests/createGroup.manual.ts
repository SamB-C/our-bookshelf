import { createGroup } from "@/app/[username]/my-library/requests";
import { resetDatabase } from "@/src/lib/setupTestData";


const main = async () => {
    await resetDatabase();
    console.log(await createGroup("Alice", "My Books"));
    console.log(await createGroup("Alice", "My New Group"));
}

main();