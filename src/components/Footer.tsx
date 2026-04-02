export default function Footer() {
  return (
    <footer className="bg-black py-8 border-t border-zinc-900 flex justify-center text-center">
      <p className="text-zinc-500 text-sm">
        © {new Date().getFullYear()} Stuti Samanta. Designed & Built with Next.js, Framer Motion & Tailwind.
      </p>
    </footer>
  );
}
