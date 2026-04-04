import { login } from "../services/AuthService";

export async function POST(req: Request){
    const body = await req.json();
    const user = await login(body);
}