import { getSessionUser } from "@/modules/auth/services/session";

export async function GET(){
   const user = await getSessionUser();
   
   if(!user){
    return new Response(
        JSON.stringify({ message: 'Unauthorized'}),
        {
            status: 401,
            headers: {'Content-type': 'application/json' },
        }
    );
   }

   return Response.json({ user });
}