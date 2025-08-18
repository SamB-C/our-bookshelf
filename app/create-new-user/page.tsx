import { CreateNewUser } from "@/app/create-new-user/components";
import { createNewUserAttempt } from '@/app/create-new-user/requests';
import { Logo, Message } from '@/app/shared_components';
import { Metadata } from "next";
import React from "react";
import styles from "./page.module.css";

// Define title and description of page
export const metadata: Metadata = {
    title: "Create New User | Our Bookshelf",
    description: "Page to create a new user",
};

const WARNING_MESSAGE = "This is a demo site. Please do not use real credentials.";

// Component containing content for page
const PageComponent: React.FC = () => {
    return (
        <div className={styles.grid}>
            <div className={styles.logo}>
                <Logo width={175} height={175}/>
            </div>
            <div className={styles.warning}>
                <Message message={WARNING_MESSAGE} type="Negative"></Message>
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