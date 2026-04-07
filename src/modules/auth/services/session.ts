import { cookies } from "next/headers";
import { User } from "../domain/User";

const SESSION_COOKIE = 'session';

export async function getSessionUser(): Promise<User | null> {
    const cookieStore = await cookies();
    const value = cookieStore.get(SESSION_COOKIE)?.value;

    if(!value) return null;

    try{
        return JSON.parse(value) as User;
    }
    catch{
        return null;
    }
}