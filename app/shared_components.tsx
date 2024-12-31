// Components that are shared across the app

// Imports
import Link from "next/link";
import React from "react";

/**
 * Component displaying the logo of the app.
 * Clicking on the logo will redirect the user to the home page.
 * @returns Logo component
 */
export const Logo: React.FC = () => {
    return (
        <div id="Logo">
            <Link href="/">
                <img src="/logo-color.svg" alt="Logo" />
            </Link>
        </div>
    )
}