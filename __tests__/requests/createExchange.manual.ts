import { createExchange } from "@/app/[username]/(accounts)/account-page/requests";
import { resetDatabase } from "@/src/lib/setupTestData";


const main = async () => {
    await resetDatabase();
    console.log(await createExchange("Alice", "Bob", 6));
}

main();