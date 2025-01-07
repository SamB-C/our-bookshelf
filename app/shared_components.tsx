'use client';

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

/**
 * Component displaying the navigation options to a user. The user can navigate to: Home page,
 * Library, Recommendations, Search, and Account Page.
 * @returns Navbar component
 */
export const Navbar: React.FC = () => {
    return (
        <div id="Navbar">
            <Logo />
            <Link href="/">My Transactions</Link>
            <Link href="/my-library">My Library</Link>
            <Link href="/recommendations">Recommendations</Link>
            <Link href="/search">Search</Link>
            <Link href="/account-page">Profile</Link>
        </div>
    )
};

/**
 * Displays a username and links to their account page.
 * @param user Username of user to link to 
 * @returns A React Component
 */
export const UsernameLink: React.FC<{user:string}> = ({ user }) => {
    return (
        <Link href="/account-page">{user}</Link>
    )
};