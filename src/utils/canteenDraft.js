const logs = console;
const prefix = "canteen-create-draft:";
const fields = [
  "name",
  "siteName",
  "address",
  "pincode",
  "city",
  "state",
  "status",
  "managerUserId",
];
export function readDraft(userId) {
  try {
    return userId
      ? JSON.parse(sessionStorage.getItem(prefix + userId) || "null")
      : null;
  } catch {
    logs.error("Unable to restore canteen draft");
    return null;
  }
}
export function saveDraft(userId, draft) {
  try {
    if (!userId) return false;
    sessionStorage.setItem(
      prefix + userId,
      JSON.stringify(
        Object.fromEntries(
          fields.map((key) => [key, String(draft[key] || "")]),
        ),
      ),
    );
    logs.info("Canteen draft saved");
    return true;
  } catch {
    logs.error("Unable to save canteen draft");
    return false;
  }
}
export function clearDraft(userId) {
  try {
    sessionStorage.removeItem(prefix + userId);
    logs.info("Canteen draft cleared");
  } catch {
    logs.error("Unable to clear canteen draft");
  }
}
export function clearAllDrafts() {
  try {
    Object.keys(sessionStorage)
      .filter((key) => key.startsWith(prefix))
      .forEach((key) => sessionStorage.removeItem(key));
    logs.info("Session drafts cleared");
  } catch {
    logs.error("Unable to clear session drafts");
  }
}
