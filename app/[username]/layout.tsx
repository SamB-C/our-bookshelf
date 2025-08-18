import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Navbar } from "../shared_components";
import styles from "./layout.module.css";

export default async function LoggedInLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookie = (await cookies()).get('username');

  // User not logged in - redirect to home page
  if (cookie === undefined) {
    redirect('/')
  }

  return (
    <div>
      <div className={styles.grid}>
        <Navbar user={cookie.value} />
        <div className={styles.children}>
          {children}
        </div>
      </div>
    </div>
  );
}