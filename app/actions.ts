"use server";

export async function submitRSVP(formData: FormData) {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("RSVP Received:", Object.fromEntries(formData));

    // In a real app, save to DB here
    return { success: true };
}
