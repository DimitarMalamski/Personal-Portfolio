import { NotebookColumn } from "@/components/Paper";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="px-6">
      <NotebookColumn className="pb-12">
        <div className="flex max-w-[38rem] items-end justify-between gap-6 border-t border-rule pt-6 text-[0.9375rem] text-graphite">
          <p>
            © {new Date().getFullYear()} {profile.name}. No trackers.{" "}
            <a
              href="https://github.com/DimitarMalamski/Personal-Portfolio"
              className="underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-ink"
            >
              Source code on GitHub
            </a>
            .
          </p>
          <span className="text-3xl leading-none text-ink" aria-hidden>
            ∎
          </span>
        </div>
      </NotebookColumn>
    </footer>
  );
}
