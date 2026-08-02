import { redirect } from 'next/navigation';

export default function StudentTestsRedirect() {
  redirect('/student/assessments');
}