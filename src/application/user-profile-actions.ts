"use server";

import { authService } from "@/infrastructure/auth/mock-auth-service";
import { userRepository } from "@/infrastructure/db/sqlite-user-repository";
import { UserProfile } from "@/domain/user-repository";
import { revalidatePath } from "next/cache";

export async function getUserProfileAction() {
    const user = await authService.getCurrentUser();
    if (!user) {
        throw new Error("Unauthorized");
    }

    const profile = await userRepository.getUserProfile(user.id);
    return profile;
}

export async function saveUserProfileAction(data: Omit<UserProfile, "userId">) {
    const user = await authService.getCurrentUser();
    if (!user) {
        throw new Error("Unauthorized");
    }

    const profile: UserProfile = {
        ...data,
        userId: user.id,
    };

    await userRepository.saveUserProfile(profile);
    revalidatePath("/"); // Invalidate cache if needed
    return { success: true };
}
