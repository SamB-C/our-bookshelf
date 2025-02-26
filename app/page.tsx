import { redirect } from "next/navigation";

// Redirect user to login page.
export default function Page() {
    redirect('/login');
};