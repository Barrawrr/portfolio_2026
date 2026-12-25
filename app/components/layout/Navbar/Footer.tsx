export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-2 text-sm text-neutral-500 sm:flex-row">
        <p className="text-center">© {new Date().getFullYear()} built with ❤ Akbar. All rights reserved.</p>
      </div>
    </footer>
  );
}
