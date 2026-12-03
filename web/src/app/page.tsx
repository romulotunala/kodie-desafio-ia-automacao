import { redirect } from 'next/navigation';

/** Case 4.1 is the only screen so far; the home page sends straight to it. */
export default function HomePage() {
  redirect('/classify');
}
