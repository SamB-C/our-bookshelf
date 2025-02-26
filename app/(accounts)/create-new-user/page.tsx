import { CreateNewUser } from "@/app/(accounts)/create-new-user/components";
import { createNewUserAttempt } from '@/app/(accounts)/create-new-user/requests';
import { Logo } from '@/app/shared_components';
import { Metadata } from "next";
import Head from "next/head";
import React from "react";
import styles from "./page.module.css";

// Define title and description of page
export const metadata: Metadata = {
    title: "Create New User | Our Bookshelf",
    description: "Page to create a new user",
};

// Component containing content for page
const PageComponent: React.FC = () => {
    return (
        <div className={styles.grid}>
            <Head>
                <title key="title">Create New User</title>
            </Head>
            <div className={styles.logo}>
                <Logo width={175} height={175}/>
            </div>
            <div className={styles.create_new_user}>
                <div className={styles.content}>
                    <h1>Create a New User</h1>
                    <CreateNewUser submissionRequest={createNewUserAttempt}/>
                </div>
            </div>
        </div>
    )
}

export default function Page() {
    return (
      <PageComponent />
    )
};