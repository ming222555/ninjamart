export default function QuizLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <nav className="pt-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/Logo_NJM@3x.png"
          alt="ninjamart logo"
          width={100}
          height={70}
          loading="eager"
          sizes="(min-width: 1px) 100px"
          className="mx-auto"
        />
      </nav>
      <main>{children}</main>
    </>
  );
}
