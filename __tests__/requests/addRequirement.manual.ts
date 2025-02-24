import { addRequirement } from "@/app/(exchanges)/create-terms-of-exchange/requests";
import { resetDatabase } from "@/src/lib/setupTestData";


const main = async () => {
    await resetDatabase();
    console.dir(await addRequirement("Alice", 1, "New Requirement"))
}

main();