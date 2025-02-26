import { Login } from "@/app/(accounts)/login/components";
import { getUserSalt, loginAttempt } from "@/app/(accounts)/login/requests";
import { Logo } from '@/app/shared_components';
import { Metadata } from "next";
import React from "react";
import styles from "./page.module.css";

// Define title and description of page
export const metadata: Metadata = {
    title: "Login | Our Bookshelf",
    description: "Page to create a new user",
};

const PageComponent: React.FC = () => {
    return (
        <div className={styles.grid}>
            <div className={styles.logo}>
                <Logo width={175} height={175}/>
            </div>
            <div className={styles.login}>
                <div className={styles.content}>
                    <h1>Login</h1>
                    <Login submissionRequest={loginAttempt} getSaltRequest={getUserSalt}/>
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