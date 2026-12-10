import Link from "next/link";
import { NotebookColumn } from "@/components/Paper";
import { profile } from "@/data/profile";
import { REPO_URL } from "@/config/site";

export default function Footer() {
  return (
    <footer className="px-6">
      <NotebookColumn className="pb-12">
        <div className="border-t border-rule pt-6 text-[0.9375rem] text-graphite">
          <p>
            © {new Date().getFullYear()} {profile.name}. No trackers.{" "}
            <a href={REPO_URL} className="text-link">
              Source code on GitHub
            </a>
            .{" "}
            <Link href="/how-its-made" className="text-link">
              How this site is made
            </Link>
            .
          </p>
        </div>
      </NotebookColumn>
    </footer>
  );
}
