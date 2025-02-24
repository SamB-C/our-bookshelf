import { changeEndDate, changeStartDate } from "@/app/(exchanges)/create-terms-of-exchange/requests";
import { resetDatabase } from "@/src/lib/setupTestData";


const main = async () => {
    await resetDatabase();
    console.dir(await changeStartDate("Alice", 1, "2029-01-01T00:00:00.000Z"))
    console.dir(await changeEndDate("Alice", 1, "2029-01-02T00:00:00.000Z"))
}

main();