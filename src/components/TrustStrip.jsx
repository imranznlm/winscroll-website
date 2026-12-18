import {
  Aperture,
  Chrome,
  Code,
  Compass,
  FileText,
  Figma,
  FolderOpen,
  Terminal,
} from "lucide-react";

export const APP_MARKS = [
  { name: "Chrome", Icon: Chrome },
  { name: "Edge", Icon: Compass },
  { name: "File Explorer", Icon: FolderOpen },
  { name: "Office", Icon: FileText },
  { name: "VS Code", Icon: Code },
  { name: "Figma", Icon: Figma },
  { name: "Photoshop", Icon: Aperture },
  { name: "Terminal", Icon: Terminal },
];

export default function TrustStrip() {
  return (
    <section className="wrap trust" aria-label="Apps that glide with WinScroll">
      <p className="trust-h">Glides in every app you already scroll</p>
      <ul className="trust-row">
        {APP_MARKS.map(({ name, Icon }) => (
          <li className="trust-item" key={name}>
            <Icon aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}
