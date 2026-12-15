/**
 * Parses CHANGELOG.md (Keep a Changelog format) for the docs site, so the page and the file never drift apart.
 */
import source from "../../CHANGELOG.md?raw";

export interface ChangelogSection {
  /** "Added", "Changed", "Fixed", "Removed", … */
  title: string;
  items: string[];
}

export interface ChangelogRelease {
  /** "1.19.1" or "Unreleased" */
  version: string;
  date?: string;
  /** Text under the version heading that is not in a section, e.g. "First stable release." */
  notes: string[];
  sections: ChangelogSection[];
}

export interface ChangelogMinor {
  /** "1.19" or "Unreleased" */
  title: string;
  releases: ChangelogRelease[];
}

export const parseChangelog = (markdown: string): ChangelogRelease[] => {
  const releases: ChangelogRelease[] = [];
  let release: ChangelogRelease | undefined;
  let section: ChangelogSection | undefined;

  for (const raw of markdown.split("\n")) {
    const line = raw.trimEnd();
    const heading = line.match(/^## \[([^\]]+)\](?: - (\d{4}-\d{2}-\d{2}))?/);

    if (heading) {
      release = { version: heading[1]!, date: heading[2], notes: [], sections: [] };
      section = undefined;
      releases.push(release);
    } else if (!release) {
      continue;
    } else if (line.startsWith("### ")) {
      section = { title: line.slice(4).trim(), items: [] };
      release.sections.push(section);
    } else if (line.startsWith("- ")) {
      (section ?? { items: release.notes }).items.push(line.slice(2).trim());
    } else if (line.trim() && !line.startsWith("[")) {
      release.notes.push(line.trim());
    }
  }

  return releases;
};

export const changelog = parseChangelog(source);

/** Releases grouped by minor version (1.19, 1.18, …). */
export const changelogByMinor: ChangelogMinor[] = changelog.reduce<ChangelogMinor[]>((groups, release) => {
  const title = /^\d/.test(release.version) ? release.version.split(".").slice(0, 2).join(".") : release.version;
  const last = groups[groups.length - 1];

  if (last?.title === title) last.releases.push(release);
  else groups.push({ title, releases: [release] });

  return groups;
}, []);
