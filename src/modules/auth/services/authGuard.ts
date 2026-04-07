import { User } from "../domain/User";
import { getSessionUser } from "./session";

export async function requireAuth(): Promise<User> {
    const user = await getSessionUser();

    if(!user){
        //401 Not Authorized
        throw new Response(
            JSON.stringify({message: 'Unauthorized'}), 
            { 
                status: 401, 
                headers: {'Content-type': 'application/json'}, 
            });
        }
        return user;
}