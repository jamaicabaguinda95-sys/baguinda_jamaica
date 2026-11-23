
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Hello, my name is Jamaica</h1>

      <p>
        I am an IT student who enjoys learning about
        programming and web development.
        I want to improve my skills and create useful applications.
      </p>

      <Link href="/projects">See my projects</Link>
    </main>
  );
}
