import { Navbar } from "../shared_components";
import styles from "./layout.module.css";

export default async function LoggedInLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ username: string }>;
}>) {
  return (
    <html lang="en">
      <body className={styles.grid}>
        <Navbar user={(await params).username} />
        {children}
      </body>
    </html>
  );
}