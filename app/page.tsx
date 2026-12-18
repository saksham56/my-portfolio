export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-4xl font-bold">Saksham Dangi</h1>
      <p className="mt-2 text-xl text-gray-500">Aspiring Web Developer</p>

      <h2 className="mt-8 text-2xl font-semibold">About me</h2>
      <p className="mt-2">
        BSc (Hons) Computing student in Nepal, building AI web apps.
      </p>

      <h2 className="mt-8 text-2xl font-semibold">Skills</h2>
      <ul className="mt-2 list-disc pl-6">
        <li>HTML</li>
        <li>Next.js</li>
        <li>Java</li>
        <li>Git</li>
        <li>Supabase</li>
      </ul>

      <h2 className="mt-8 text-2xl font-semibold">Projects</h2>
      <p className="mt-2">
        Coming soon: BizBot, an AI receptionist for small businesses.
      </p>

      <h2 className="mt-8 text-2xl font-semibold">Contact</h2>
      <p className="mt-2">
        Open to freelance projects. Let&apos;s build something together!
      </p>
      <a
        href="https://github.com/saksham56"
        className="text-blue-500 underline"
      >
        My GitHub
      </a>
    </main>
  );
}
