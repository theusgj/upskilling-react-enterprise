import { LoginRequestDTO } from "../domain/LoginRequestDTO";
import { LoginResponseDTO } from "../domain/LoginResponseDTO";
import { User } from "../domain/User";

export async function login(dto: LoginRequestDTO): Promise<User>{
    const res = await fetch('/api/auth/login',{
        method: 'POST',
        headers: {'Content-type': 'application/json'},
        body: JSON.stringify(dto),
    });

    if(!res.ok){
        throw new Error('Login failed');
    }

    const data = (await res.json()) as LoginResponseDTO;

    return data.user;
}

export async function me(): Promise<User>{
    const res = await fetch('/api/auth/me');

    if(!res.ok)
        throw new Error('Not Authenticated');

    const data = (await res.json()) as { user: User };
    return data.user;
}