import { AuthService, User } from "@/domain/auth-service";

export class MockAuthService implements AuthService {
    private static MOCK_USER: User = {
        id: "mock_user_123",
        email: "mock@example.com",
        name: "Mock User",
    };

    async getCurrentUser(): Promise<User | null> {
        // In a real mock scenario, we might check cookies/local storage simulation,
        // but for now we always return the signed-in mock user.
        return MockAuthService.MOCK_USER;
    }

    async signIn(): Promise<void> {
        console.log("Mock sign in - auto authenticated");
    }

    async signOut(): Promise<void> {
        console.log("Mock sign out - no op");
    }
}

export const authService = new MockAuthService();
