import { LoginRequestDTO } from "../domain/LoginRequestDTO";
import { User } from "../domain/User";

export async function login(dto: LoginRequestDTO): Promise<User>{
    if(dto.email !== 'demo@accenture.com'){
        throw new Error('Invalid Credentials');
    }

    return (
        {
            id: 'user-001',
            email: dto.email,
            name: 'Demo User Accenture'
        }
    )
}