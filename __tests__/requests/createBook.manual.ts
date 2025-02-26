import { addBook } from "@/app/[username]/my-library/requests";
import { resetDatabase } from "@/src/lib/setupTestData";


const main = async () => {
    await resetDatabase();
    console.log(await addBook(
        "Alice",
        "Alice in Wonderland",
        "JP Morgan",
        ["Funny", "Exciting", "Hardback", "New Genre"]
    ))
}

main();