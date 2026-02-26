import { Link, useLocation } from "wouter";
import { Compass, Map, Compass as CompassIcon } from "lucide-react";
import { NeuButton } from "@/components/ui/neu-components";
import { useTranslation } from "react-i18next";

export function Navbar() {
  const { t } = useTranslation();
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full py-4 px-4 sm:px-6 lg:px-8 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group outline-none">
          <div className="neu-sm p-2 rounded-xl text-primary group-hover:text-accent transition-colors">
            <CompassIcon className="w-8 h-8 animate-[spin_10s_linear_infinite]" />
          </div>
          <span className="font-display font-bold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            {t("app_name")}
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/">
            <NeuButton 
              className="px-4 py-2 text-sm sm:text-base sm:px-6 sm:py-3"
              isPressed={location === "/"}
            >
              {t("create_own")}
            </NeuButton>
          </Link>
          <Link href="/discovery">
            <NeuButton 
              className="px-4 py-2 text-sm sm:text-base sm:px-6 sm:py-3"
              isPressed={location === "/discovery"}
            >
              <Map className="w-4 h-4 mr-2" />
              {t("discovery")}
            </NeuButton>
          </Link>
        </div>
      </div>
    </nav>
  );
}
