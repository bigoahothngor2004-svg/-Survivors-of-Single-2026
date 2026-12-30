interface FooterProps {
  dark?: boolean;
}

export function Footer({dark = false}: FooterProps) {
  return (
    <footer
      className={`relative z-20 w-full py-5 px-4 text-center text-sm font-medium ${
        dark ? 'text-white/85' : 'text-[#4B4663]'
      }`}
    >
      <p>Developed by John Hoth Ngor</p>
    </footer>
  );
}
