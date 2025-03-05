"use client"
import React, { useState } from "react";
import { AddBook, CreateGroup, ManageGroups } from "./components";
import styles from './page.module.css';
import { addBook, createGroup, deleteBook, deleteGroup, getGroups, manageBook } from "./requests";

export const PageComponent: React.FC<{user: string}> = ({ user }) => {
    "use client"
    // Create state that can be used to update ManageGroup component
    const [update, setUpdate] = useState<boolean>(true);

    /**
     * Updates the state of the PageComponent, which in turn causes
     * ManageGroups to request the updated group data
     */
    const updateManageGroup = () => {
        setUpdate(!update);
    }

    return (
        <div className={styles.grid}>
            <div className={styles.manageGroups}>
                <ManageGroups 
                    user={user} 
                    getGroups={getGroups}
                    deleteGroup={deleteGroup}
                    deleteBook={deleteBook}
                    setGroups={manageBook}
                    update={update}
                />
            </div>
            <div className={styles.createGroup}>
                <CreateGroup 
                    user={user}
                    createGroup={createGroup}
                    updateManageGroups={updateManageGroup}
                />
            </div>
            <div className={styles.addBook}>
                <AddBook 
                    user={user}
                    addBook={addBook}
                    updateManageGroups={updateManageGroup}
                />
            </div>
        </div>
    )
}