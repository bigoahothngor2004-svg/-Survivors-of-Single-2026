interface FooterProps {
  dark?: boolean;
}

export function Footer({dark = false}: FooterProps) {
  return (
    <footer
      className={`app-footer relative z-20 w-full py-2 sm:py-4 px-4 text-center text-xs sm:text-sm font-medium shrink-0 ${
        dark ? 'text-white/85' : 'text-[#4B4663]'
      }`}
    >
      <p>Developed by John Hoth Ngor</p>
    </footer>
  );
}
