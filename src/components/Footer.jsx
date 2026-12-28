import { PROFILE } from "../constants";

export const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-neutral-400 sm:flex-row sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} {PROFILE.name}</p>
        <p>{PROFILE.role} · {PROFILE.location}</p>
      </div>
    </footer>
  );
};
