import { deleteBook } from "@/app/[username]/my-library/requests";
import { resetDatabase } from "@/src/lib/setupTestData";


const main = async () => {
    await resetDatabase();
    console.log(await deleteBook(7, "Alice"))
    console.log(await deleteBook(12, "Doug"))
}

main();