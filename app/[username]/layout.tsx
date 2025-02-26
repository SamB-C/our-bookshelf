import { Navbar } from "../shared_components";
import styles from "./layout.module.css";

export default function LoggedInLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={styles.grid}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
