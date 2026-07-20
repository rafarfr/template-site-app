interface FooterProps {
  siteName: string;
}

export default function Footer({ siteName }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200">
      <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-neutral-500">
        &copy; {year} {siteName}. Todos os direitos reservados.
      </div>
    </footer>
  );
}
