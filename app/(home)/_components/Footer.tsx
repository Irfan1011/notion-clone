import Logo from "@components/Logo";
import { Button } from "@components/ui/button";

const Footer = () => {
  return (
    <footer className="w-full absolute bottom-0 px-4 md:px-8 py-2 flex justify-between items-center">
      <Logo className="hidden md:flex w-full" />

      <article className="w-full flex items-center justify-between md:justify-end">
        <Button variant="link" size="xs" className="font-light tracking-wider">
          Privacy Police
        </Button>
        <p className="text-xs font-light tracking-wider">
          @ 2026 Notion Labs, Inc.
        </p>
      </article>
    </footer>
  );
};

export default Footer;
