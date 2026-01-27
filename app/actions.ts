"use server";

export type SubmitRSVPResult =
  | { success: true }
  | { success: false; error: "VALIDATION" | "UNKNOWN"; message?: string };

export async function submitRSVP(formData: FormData): Promise<SubmitRSVPResult> {
  try {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const data = Object.fromEntries(formData);
    const fullName = String(data.fullName ?? "").trim();

    if (fullName.length < 2) {
      return {
        success: false,
        error: "VALIDATION",
        message: "fullName",
      };
    }

    console.log("RSVP Received:", data);

    // In a real app, save to DB here
    return { success: true };
  } catch {
    return { success: false, error: "UNKNOWN" };
  }
}
