import { Metadata } from "next";
import React from "react";
import { PageComponent } from "./pagecomponent";

// Define title and description of page
export const metadata: Metadata = {
    title: "My Library | Our Bookshelf",
    description: "Manage your books and groups.",
};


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