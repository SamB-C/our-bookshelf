import { agreeToExchange, changeStartDate } from "@/app/(exchanges)/create-terms-of-exchange/requests";
import { resetDatabase } from "@/src/lib/setupTestData";


const main = async () => {
    await resetDatabase();
    await changeStartDate("Alice", 1, "2030-01-01T00:00:00.000Z")
    console.dir(await agreeToExchange("Alice", 1));
    console.dir(await agreeToExchange("Charlie", 7));
}

main();