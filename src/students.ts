// EVIDENCE FERPA-1: student records with personal data in source code (fake).
export const STUDENTS = [
  { studentId: "S-1001", name: "Emily Fakeperson", dob: "2011-04-12", email: "emily.fakeperson@example.edu", guardianPhone: "+1-202-555-0101", grade: "B+" },
  { studentId: "S-1002", name: "Liam Notreal", dob: "2012-09-30", email: "liam.notreal@example.edu", guardianPhone: "+1-202-555-0102", grade: "A" },
];

export function gradeOf(studentId: string): string | undefined {
  return STUDENTS.find((s) => s.studentId === studentId)?.grade;
}
