import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="px-6 pb-10">
      <div className="mx-auto flex max-w-3xl items-end justify-between gap-6 border-t border-rule pt-6 font-sans text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name} · No trackers ·{" "}
          <a
            href="https://github.com/DimitarMalamski/Personal-Portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-ink hover:underline"
          >
            Source
          </a>
        </p>
        <span className="serif text-2xl leading-none text-ink" aria-hidden>
          ∎
        </span>
      </div>
    </footer>
  );
}
