'use client';

// Components that are shared across the app

// Imports
import Link from "next/link";
import React from "react";

/**
 * Component containing a link to the account details page
 * @returns A React Component with the link to the account details page
 */
export const AccountDetailsLink: React.FC = () => {
    return (
        <div id="AccountDetailsLink">
            <Link href="/account-details">Alter Account Information</Link>
        </div>
    );
}