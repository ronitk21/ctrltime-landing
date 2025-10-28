import { FaStar } from "react-icons/fa";
import { Button } from "./ui/button";

const Navbar = () => {
  return (
    <header className="border-border/50 bg-background/80 sticky top-0 z-50 w-full px-6 backdrop-blur-md md:px-10">
      <nav className="mx-auto flex max-w-6xl items-center justify-between py-4">
        <h1 className="flex items-center gap-1.5 text-xl font-semibold select-none md:text-2xl">
          <span className="bg-muted/80 border-border rounded-lg border px-2.5 py-1.5 text-sm font-semibold tracking-tight shadow-[0_3px_0_0_rgba(0,0,0,0.25)] transition-all duration-200 hover:translate-y-px hover:shadow-[0_1.5px_0_0_rgba(0,0,0,0.2)] active:translate-y-[2px] active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] md:text-base">
            Ctrl
          </span>
          <span className="text-foreground ml-1 tracking-tight">Time</span>
        </h1>

        <div className="flex items-center gap-3 md:gap-4">
          <a
            href="https://github.com/ronitk21/ctrltime-extension"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="neutral"
              size="sm"
              className="bg-secondary text-secondary-foreground flex items-center gap-2 transition-all hover:shadow-md"
            >
              <FaStar className="size-4" />
              <span>Give us a Star</span>
            </Button>
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
