import { loginAttempt } from "@/app/(accounts)/login/requests";
import { resetDatabase } from "@/src/lib/setupTestData";


const main = async () => {
    await resetDatabase();
    console.dir(await loginAttempt("Alice", "f18c58bcae89b71f1d209b851bfc2cafe32f98e95ae68eef31ba93414de3f631"));
}

main();