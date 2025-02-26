import { deletePendingExchange } from "@/app/[username]/(exchanges)/[exchangeID]/create-terms-of-exchange/requests";
import { Exchanges } from "@/app/[username]/(exchanges)/current-exchanges/components";
import { getExchanges } from "@/app/[username]/(exchanges)/current-exchanges/requests";
import { Metadata } from "next";
import React from "react";

// Define title and description of page
export const metadata: Metadata = {
    title: "Current Exchanges | Our Bookshelf",
    description: "View your current exchanges",
};

const PageComponent: React.FC<{user: string}> = ({ user }) => {
    return (
        <div>
            <h1>My Exchanges</h1>
            <Exchanges 
                user={user}
                getExchanges={getExchanges}
                deleteExchange={deletePendingExchange}
            />
        </div>
    )
}

export default async function Page({
    params,
}: {
    params: Promise<{ username: string }>
}) {
    const username = (await params).username
    return (
      <PageComponent user={username}/>
    )
};