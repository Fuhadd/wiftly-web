/** The app's password rules, for sign-up and resetting a password. */
export function passwordProblem(password: string) {
  if (password.length < 8) return "Use at least 8 characters.";
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) return "Use upper and lower case letters.";
  return null;
}
