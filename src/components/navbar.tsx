import { FaStar } from "react-icons/fa";
import { Button } from "./ui/button";

const Navbar = () => {
  return (
    <header className="w-full border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-50 px-8">
      <nav className="max-w-6xl mx-auto flex items-center justify-between py-4 ">
        <h1 className="text-xl md:text-2xl font-semibold tracking-tight hover:tracking-wide transition-all duration-300">
          CtrlTime
        </h1>

        {/* Right section */}
        <div className="flex items-center gap-4">
          <a
            href="https://www.ronitkedia.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="neutral"
              size={"sm"}
              className="bg-secondary text-secondary-foreground "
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
