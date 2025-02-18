import { getCombinedRatings } from "@/app/(accounts)/account-page/requests";
import { getExchanges } from "@/app/(exchanges)/current-exchanges/requests";
import ReadTransactions from "@/app/(transactions)/ReadTransactions";
import { getRecommendations } from "@/app/recommendations/requests";
import { getSearchResults } from "@/app/search/requests";
import { prisma } from "@/src/lib/prisma";
import { resetDatabase } from "@/src/lib/setupTestData";

const main = async () => {
    const r = await getExchanges("Alice", "Doug")
    if (typeof r === 'string') {
        return
    }
    console.dir(r);
};

main();