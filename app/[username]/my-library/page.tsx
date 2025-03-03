import { Metadata } from "next";
import React from "react";
import { AddBook, CreateGroup, ManageGroups } from "./components";
import { addBook, createGroup, deleteBook, deleteGroup, getGroups, manageBook } from "./requests";

// Define title and description of page
export const metadata: Metadata = {
    title: "My Library | Our Bookshelf",
    description: "Manage your books and groups.",
};


const PageComponent: React.FC<{user: string}> = ({ user }) => {
    return (
        <div>
            <div>
                <ManageGroups 
                    user={user} 
                    getGroups={getGroups}
                    deleteGroup={deleteGroup}
                    deleteBook={deleteBook}
                    setGroups={manageBook}
                />
            </div>
            <div>
                <CreateGroup 
                    user={user}
                    createGroup={createGroup}
                />
            </div>
            <div>
                <AddBook 
                    user={user}
                    addBook={addBook}
                />
            </div>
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