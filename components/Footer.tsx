// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 mt-16">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-neutral-600 flex flex-col md:flex-row items-center justify-between gap-2">
        <p>© {new Date().getFullYear()} YULLFIT. Wszelkie prawa zastrzeżone.</p>
        <nav className="flex items-center gap-4">
          <a href="/(site)/o-mnie" className="hover:text-black">O mnie</a>
          <a href="/(site)/kontakt" className="hover:text-black">Kontakt</a>
          <a href="#" className="hover:text-black">Polityka prywatności</a>
        </nav>
      </div>
    </footer>
  );
}


