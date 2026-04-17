import Link from "next/link";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 mix-blend-difference text-white">
      <div className="flex gap-8 text-sm uppercase tracking-widest font-medium">
        <Link href="#fleet" className="hover:text-muted transition-colors">Notre Flotte</Link>
        <Link href="#advantages" className="hover:text-muted transition-colors">Avantages</Link>
        <Link href="#global" className="hover:text-muted transition-colors">International</Link>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2">
        <Link href="/" className="text-2xl font-bold tracking-[0.2em] uppercase">
          SN Voyage
        </Link>
      </div>

      <div className="flex gap-6 text-sm tracking-widest font-medium">
        <a href="tel:+2250103807207" className="hover:text-muted transition-colors">+225 01 03 80 72 07</a>
        <a href="mailto:adjobijeanjaures12@gmail.com" className="hover:text-muted transition-colors">adjobijeanjaures12@gmail.com</a>
      </div>
    </nav>
  );
}
