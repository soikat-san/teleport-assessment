import { lazy } from "react";
import Link from "@mui/material/Link";
const GitHubIcon = lazy(() => import("@mui/icons-material/GitHub"));
const LinkedInIcon = lazy(() => import("@mui/icons-material/LinkedIn"));

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen flex flex-col p-2">
      <header className="bg-gray-800 text-white p-4 rounded-lg flex items-center justify-between">
        <p className="text-xs md:text-lg font-semibold italic">
          Teleport Assessment
        </p>
        <p className="text-xs md:text-md font-normal italic">
          Flight Schedule Management System
        </p>
      </header>
      <section className="flex-1">{children}</section>
      <footer className="bg-gray-800 text-white p-4 rounded-lg flex items-center justify-between">
        <p className="text-xs md:text-sm font-thin">By, Soikat Chakrabarty</p>
        <div className="flex items-center gap-2">
          <Link
            target="_blank"
            rel="noopener noreferrer"
            href={"https://github.com/soikat-san/teleport-assessment"}
          >
            <GitHubIcon className="cursor-pointer text-white" />
          </Link>
          <Link
            target="_blank"
            rel="noopener noreferrer"
            href={"https://www.linkedin.com/in/soikat11/"}
          >
            <LinkedInIcon className="cursor-pointer text-white" />
          </Link>
        </div>
      </footer>
    </main>
  );
}

export default Layout;
