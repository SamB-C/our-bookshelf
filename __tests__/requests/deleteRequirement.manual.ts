import { deleteRequirement } from "@/app/(exchanges)/create-terms-of-exchange/requests";
import { resetDatabase } from "@/src/lib/setupTestData";


const main = async () => {
    await resetDatabase();
    console.dir(await deleteRequirement("Alice", 4, 1));
    console.dir(await deleteRequirement("Bob", 1, 1));
    console.dir(await deleteRequirement("Alice", 1, 1));
}

main();