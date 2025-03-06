import { getExchange } from "../requests";
import { FixedExchangeDetailsDisplay } from "../shared_components";
import styles from './layout.module.css';

export default async function LoggedInLayout({
    children,
    params
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ exchangeID: string, username: string }>
}>) {
    const username = (await params).username
    const exchangeID = (await params).exchangeID;

    return (
      <div className={styles.grid}>
        <FixedExchangeDetailsDisplay 
            user={username}
            exchangeId={Number(exchangeID)}
            getExchange={getExchange}
        />
        {children}
      </div>
    );
}