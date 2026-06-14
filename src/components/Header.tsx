import Link from "next/link";
const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur border-b border-slate-200 shadow-sm">
      <Link href="/">
        <h1 className="p-2 text-xl font-bold text-center">Todo Sample App</h1>
      </Link>
    </header>
  );
};

export default Header;
