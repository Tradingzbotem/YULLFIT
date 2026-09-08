export default function PublicLandingShell({
  children,
  wide = false,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <main className="landing-page min-h-screen w-full px-3 pb-8 pt-[5.25rem] antialiased sm:px-5 sm:pb-10 md:pt-28">
      <div className={`landing-glass-shell mx-auto w-full ${wide ? 'max-w-[1120px]' : 'max-w-[880px]'}`}>
        {children}
      </div>
    </main>
  );
}
