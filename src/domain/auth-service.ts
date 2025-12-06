export interface User {
    id: string;
    email: string;
    name?: string;
}

export interface AuthService {
    getCurrentUser(): Promise<User | null>;
    signIn(): Promise<void>; // In mock, this might just redirect or auto-login
    signOut(): Promise<void>;
}
