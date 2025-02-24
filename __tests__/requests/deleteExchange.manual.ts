import { deletePendingExchange } from "@/app/(exchanges)/create-terms-of-exchange/requests";
import { resetDatabase } from "@/src/lib/setupTestData";


const main = async () => {
    await resetDatabase();
    try {
        console.dir(await deletePendingExchange("Alice", 5))
    } catch (err) {
        console.error(err)
    }
    try {
        console.dir(await deletePendingExchange("Alice", 2))
    } catch (err) {
        console.error(err)
    }
    console.dir(await deletePendingExchange("Alice", 1))
}

main();