import { deletePendingExchange } from "@/app/[username]/(exchanges)/[exchangeID]/create-terms-of-exchange/requests";
import { Exchanges } from "@/app/[username]/(exchanges)/current-exchanges/components";
import { getExchanges } from "@/app/[username]/(exchanges)/current-exchanges/requests";
import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import React from "react";

// Define title and description of page
export const metadata: Metadata = {
    title: "Current Exchanges | Our Bookshelf",
    description: "View your current exchanges",
};

const exchangeExplaination = `Use this page to manage any exchanges you have made. Exchanges
are created when you borrow a book from a user. Exchanges with a purple banner
indicate that you are lending that book to another user, while exchanges with yellow banners indicate
 that you are borrowing a book from another user.`;
const createExchangeExplaination = `To find a book to borrow, click on a book in the search page or 
recommendations page. This takes you to the page of the user who owns the book, where an option to create
and exchange for that book is provided.`

const PageComponent: React.FC<{
    user: string,
    otherUser: string | null
}> = ({ user, otherUser }) => {
    const title = otherUser === null ? 
        <h1>My Exchanges</h1>
        : <h1>My Exchanges with {otherUser}</h1>
    return (
        <div>
            {title}
            <p>{exchangeExplaination}</p>
            <p>{createExchangeExplaination}</p>
            <Exchanges 
                user={user}
                otherUser={otherUser}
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
    const cookie = (await cookies()).get('username');
    if (cookie === undefined) {
        // No user logged in, redirect to login page
        redirect('/')
    }
    const URLusername = (await params).username

    if (cookie.value === URLusername) {
        return (
          <PageComponent user={cookie.value} otherUser={null}/>
        )
    }

    return (
        <PageComponent user={cookie.value} otherUser={URLusername}/>
    )
};