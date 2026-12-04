// EVIDENCE PIILOG-1..3: personal data written to logs (3 statements).
export function logSignup(user: { email: string; ssn: string; phone: string }): void {
  console.log("signup email=" + user.email);
  console.info(`signup ssn=${user.ssn}`);
  console.warn("signup phone", user.phone);
}
