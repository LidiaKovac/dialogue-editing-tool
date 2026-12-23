import Link from "next/link"

export const Footer = () => {
  return (
    <footer>
      <nav aria-label="Footer navigation" className="flex gap-3">
        <ul>
          <li>
            <Link href="/editor">Editor</Link>
          </li>
          <li>
            <Link href="/character-sheet-builder">Character Sheet Builder</Link>
          </li>
          <li>
            <Link href="/scene-organizer">Scene Organizer (coming soon)</Link>
          </li>
          <li>
            <Link href="/blog">Blog</Link>
          </li>
          <li>
            <Link href="/faq">FAQ</Link>
          </li>
        </ul>
        <ul>
          <li>
            <Link
              href="https://archivolto.hahahahahangst.com/"
              target="_blank"
              rel="noopener"
            >
              Archivolto - Fanfiction library and reading tracker
            </Link>
          </li>
          <li>
            <Link href="/cookie-policy">Cookie Policy</Link>
          </li>
          <li>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </li>
          <li>
            <Link href="/cookie-policy#manage-preferences">Cookie settings</Link>
          </li>
          <li>
            <Link target="_blank" href="https://lidiakovac.it">
              Developed with 💖 by Lidia Kovac
            </Link>
          </li>
        </ul>
      </nav>
      <small>
        &copy; {new Date().getFullYear()} The Editing Thing. All rights
        reserved.
      </small>
    </footer>
  );
}
