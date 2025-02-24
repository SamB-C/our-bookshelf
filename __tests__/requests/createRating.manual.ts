import { addRating } from "@/app/(exchanges)/rate-exchange/requests";
import { resetDatabase } from "@/src/lib/setupTestData";


const main = async () => {
    await resetDatabase();
    console.dir(await addRating("Doug", 6, {
        overallRating: 5,
        startDateMet: true,
        endDateMet: false,
        requirementsMet: [
            {
                requirementId: 1,
                met: true
            }, 
            {
                requirementId: 2,
                met: false
            },
            {
                requirementId: 3,
                met: false
            }
        ],
        comment: "Loved the exchange"
    }))
}

main();