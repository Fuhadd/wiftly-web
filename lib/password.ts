/** The app's password rule, for sign-up and resetting a password: 8+
 * characters with a capital letter, a small letter and a number. */
export const PASSWORD_HINT = "Use at least 8 characters, with a number and upper and lower case letters.";

export function passwordProblem(password: string) {
  if (password.length < 8) return "Use at least 8 characters.";
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) return "Use upper and lower case letters.";
  if (!/[0-9]/.test(password)) return "Add at least one number.";
  return null;
}
