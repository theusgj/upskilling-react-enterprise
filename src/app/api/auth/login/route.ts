import { LoginRequestDTO } from "@/modules/auth/domain/LoginRequestTDO";
import { login } from "@/modules/auth/services/AuthService";
import { cookies } from "next/headers";

export async function POST(req: Request){
    const body = (await req.json()) as LoginRequestDTO;
    const user = await login(body);
    const cookieStore = await cookies();

    cookieStore.set('session', JSON.stringify(user),
    {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
    });
    return Response.json({user});
}