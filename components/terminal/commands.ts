import { site } from "@/content/site";
import { sectionTabs } from "@/lib/sections";

export type OutputLine = {
  kind: "out" | "error" | "dim" | "accent" | "fetch";
  text: string;
};

export type ShellState = {
  cwd: string;
  history: string[];
};

export type ShellResult = {
  lines: OutputLine[];
  cwd?: string;
  clear?: boolean;
  close?: boolean;
  navigate?: string;
  href?: string;
};

type FileNode = { type: "file"; lines: string[] };
type DirNode = { type: "dir"; children: Record<string, Node> };
type Node = FileNode | DirNode;

const file = (lines: string[]): FileNode => ({ type: "file", lines });
const dir = (children: Record<string, Node>): DirNode => ({ type: "dir", children });

const out = (text: string): OutputLine => ({ kind: "out", text });
const dim = (text: string): OutputLine => ({ kind: "dim", text });
const accent = (text: string): OutputLine => ({ kind: "accent", text });
const error = (text: string): OutputLine => ({ kind: "error", text });
const fetchBlock = (): OutputLine => ({ kind: "fetch", text: "fastfetch" });

function buildFs(): DirNode {
  const workChildren: Record<string, Node> = {};
  for (const project of site.projects) {
    workChildren[`${project.slug}.md`] = file([
      `# ${project.title} (${project.year})`,
      "",
      project.summary,
      "",
      `stack:  ${project.stack.join(", ")}`,
      `open:   open work/${project.slug}`,
    ]);
  }

  const writingChildren: Record<string, Node> = {};
  for (const post of site.posts) {
    writingChildren[`${post.slug}.md`] = file([
      `# ${post.title}`,
      "",
      `${post.date} · ${post.readingTime} read`,
      "",
      post.summary,
    ]);
  }

  const galleryChildren: Record<string, Node> = {};
  site.gallery.forEach((item, i) => {
    const name = item.src
      ? item.src.split("/").pop() ?? `photo-${i}.jpg`
      : `photo-${String(i + 1).padStart(2, "0")}.jpg`;
    galleryChildren[name] = file([
      `title:      ${item.caption ?? "untitled"}`,
      `alt:        ${item.alt}`,
      `meta:       ${item.meta ?? "—"}`,
      ...(item.artist ? [`artist:     ${item.artist}`] : []),
      ...(item.date ? [`date:       ${item.date}`] : []),
      ...(item.medium ? [`medium:     ${item.medium}`] : []),
      ...(item.dimensions ? [`dimensions: ${item.dimensions}`] : []),
      ...(item.collection ? [`collection: ${item.collection}`] : []),
      ...(item.description?.length ? ["", ...item.description] : []),
      ...(item.provenance ? ["", `provenance: ${item.provenance}`] : []),
      ...(item.credit ? [`credit:     ${item.credit}`] : []),
    ]);
  });

  return dir({
    "README": file([
      "CASE FILE OS — a small portfolio in a folder.",
      "",
      "This shell is a second way into the same content.",
      "Try: ls, cd work, cat about.md, open contact, fastfetch.",
      "Press ` or esc to leave.",
    ]),
    "about.md": file([
      `${site.name} — ${site.role}`,
      "",
      site.intro,
      "",
      "focus:  AI & machine learning",
      "status: open to work",
      `email:  ${site.email}`,
    ]),
    "contact.md": file([
      `${site.name}`,
      `email: ${site.email}`,
      "",
      ...site.socials.map((social) => `${social.label.toLowerCase()}: ${social.handle}`),
      "",
      "All contact details are placeholders for now.",
    ]),
    "resume.pdf": file([
      "resume.pdf — a printed sheet, slightly coffee-stained.",
      "Run `resume` to download it (coming soon).",
    ]),
    "work": dir(workChildren),
    "writing": dir(writingChildren),
    "gallery": dir(galleryChildren),
  });
}

const FS = buildFs();

function normalize(cwd: string, target: string): string[] {
  const absolute = target.startsWith("~") || target.startsWith("/");
  const base = absolute ? [] : cwd.split("/").filter(Boolean);
  const parts = target.replace(/^~\/?/, "").replace(/^\//, "").split("/");
  const stack = [...base];

  for (const part of parts) {
    if (!part || part === ".") continue;
    if (part === "..") stack.pop();
    else stack.push(part);
  }
  return stack;
}

function lookup(path: string[]): Node | null {
  let node: Node = FS;
  for (const part of path) {
    if (node.type !== "dir") return null;
    node = node.children[part];
    if (!node) return null;
  }
  return node;
}

function listDir(node: DirNode): string[] {
  return Object.entries(node.children)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, child]) => (child.type === "dir" ? `${name}/` : name));
}

const COMMANDS = [
  "help",
  "ls",
  "cd",
  "pwd",
  "cat",
  "open",
  "whoami",
  "date",
  "history",
  "resume",
  "contact",
  "fastfetch",
  "clear",
  "exit",
];

const TRAIN = [
  '        .-"""-.',
  "    ___/_______\\___",
  "   |  []  []  []  |",
  "   |______________|",
  "      (o)     (o)",
];

export const FEDORA_ART = [
  "             .',;::::;,'.",
  "         .';:cccccccccccc:;,.",
  "      .;cccccccccccccccccccccc;.",
  "    .:cccccccccccccccccccccccccc:.",
  "  .;ccccccccccccc;.:dddl:.;ccccccc;.",
  " .:ccccccccccccc;OWMKOOXMWd;ccccccc:.",
  ".:ccccccccccccc;KMMc;cc;xMMc;ccccccc:.",
  ",cccccccccccccc;MMM.;cc;;WW:;cccccccc,",
  ":cccccccccccccc;MMM.;cccccccccccccccc:",
  ":ccccccc;oxOOOo;MMM000k.;cccccccccccc:",
  "cccccc;0MMKxdd:;MMMkddc.;cccccccccccc;",
  "ccccc;XMO';cccc;MMM.;cccccccccccccccc'",
  "ccccc;MMo;ccccc;MMW.;ccccccccccccccc;",
  "ccccc;0MNc.ccc.xMMd;ccccccccccccccc;",
  "cccccc;dNMWXXXWM0:;cccccccccccccc:,",
  "cccccccc;.:odl:.;cccccccccccccc:.",
  "ccccccccccccccccccccccccccccc:'.",
  ":ccccccccccccccccccccccc:;,..",
  " ':cccccccccccccccc::;,.",
];

export const FASTFETCH_INFO = [
  "chendev@fedora",
  "--------------",
  "OS: Fedora Linux 43 (Workstation) x86_64",
  "Host: 21J6S0HT00 (ThinkPad P14s Gen 3)",
  "Kernel: Linux 7.3.3-100.fc43.x86_64",
  "Shell: bash 5.3.0",
  "Desktop Environment: GNOME 49.10",
  "Window Manager: Mutter (Wayland)",
  "WM Theme: Adwaita",
  "Theme: Adwaita [GTK2/3/4]",
  "Icons: Adwaita [GTK2/3/4]",
  "Font: Adwaita Sans (11pt) [GTK2/3/4]",
  "Cursor: Adwaita (24px)",
  "Terminal: ghostty 1.4.0-1.fc43",
  "Terminal Font: JetBrainsMono Nerd Font (12pt)",
  "Locale: en_US.UTF-8",
];



function completePath(cwd: string, prefix: string): string[] {
  const slash = prefix.lastIndexOf("/");
  const dirPart = slash >= 0 ? prefix.slice(0, slash + 1) : "";
  const namePart = slash >= 0 ? prefix.slice(slash + 1) : prefix;
  const node = lookup(normalize(cwd, dirPart || "."));

  if (!node || node.type !== "dir") return [];
  return listDir(node)
    .filter((name) => name.startsWith(namePart))
    .map((name) => dirPart + name);
}

export function complete(input: string, cwd = ""): string | null {
  const trimmed = input.trimStart();
  const [command, ...rest] = trimmed.split(/\s+/);

  if (!trimmed.includes(" ")) {
    const match = COMMANDS.filter((name) => name.startsWith(command));
    return match.length ? match[0] : null;
  }

  if (["cd", "cat", "ls", "open"].includes(command)) {
    const partial = rest.join(" ");
    const matches = completePath(cwd, partial);
    if (matches.length) return `${command} ${matches[0]}`;
  }

  return null;
}

export function run(raw: string, state: ShellState): ShellResult {
  const input = raw.trim();
  const [command, ...args] = input.split(/\s+/);
  const rest = args.join(" ");

  switch (command) {
    case "":
      return { lines: [] };

    case "help":
      return {
        lines: [
          accent("Available commands"),
          out("  help              show this list"),
          out("  ls [dir]          list files"),
          out("  cd <dir>          change directory (cd .. / cd ~)"),
          out("  pwd               print working directory"),
          out("  cat <file>        print a file"),
          out("  open <target>     jump the folder to a section"),
          out("  whoami            who is this"),
          out("  date              current time"),
          out("  history           command history"),
          out("  resume            open the printable resume"),
          out("  contact           show contact details"),
          out("  fastfetch         system info"),
          out("  clear             clear the screen"),
          out("  exit              close the shell"),
          dim("Some commands are not listed. Try things."),
        ],
      };

    case "ls": {
      const path = rest ? normalize(state.cwd, rest) : normalize(state.cwd, ".");
      const node = lookup(path);
      if (!node) return { lines: [error(`ls: ${rest}: no such file or directory`)] };
      if (node.type === "file") return { lines: [out(rest)] };
      return { lines: [out(listDir(node).join("   "))] };
    }

    case "cd": {
      if (!rest || rest === "~" || rest === "/") return { lines: [], cwd: "" };
      const path = normalize(state.cwd, rest);
      const node = lookup(path);
      if (!node) return { lines: [error(`cd: ${rest}: no such file or directory`)] };
      if (node.type !== "dir") return { lines: [error(`cd: ${rest}: not a directory`)] };
      return { lines: [], cwd: path.join("/") };
    }

    case "pwd":
      return { lines: [out(state.cwd ? `/home/chendev/${state.cwd}` : "/home/chendev")] };

    case "cat": {
      if (!rest) return { lines: [error("cat: missing file operand")] };
      const node = lookup(normalize(state.cwd, rest));
      if (!node) return { lines: [error(`cat: ${rest}: no such file or directory`)] };
      if (node.type === "dir") return { lines: [error(`cat: ${rest}: is a directory`)] };
      return { lines: node.lines.map(out) };
    }

    case "open": {
      if (!rest) return { lines: [error("open: what should I open? (try `open work`)")] };
      const cleaned = rest.replace(/\.md$/, "").replace(/\/$/, "");
      const [section, slug] = cleaned.split("/");
      const match = sectionTabs.find((tab) => tab.id === section);

      if (section === "work" && slug) {
        const project = site.projects.find((item) => item.slug === slug);
        if (project) {
          return {
            lines: [accent(`opening ${project.title} …`), dim("pulling the case study.")],
            href: `/work/${slug}`,
          };
        }
        return { lines: [error(`open: work/${slug}: no such case study`)] };
      }

      if (section === "writing" && slug) {
        const post = site.posts.find((item) => item.slug === slug);
        if (post) {
          return {
            lines: [accent(`opening “${post.title}” …`), dim("unfolding the page.")],
            href: `/writing/${slug}`,
          };
        }
        return { lines: [error(`open: writing/${slug}: no such post`)] };
      }

      if (match) {
        return {
          lines: [accent(`opening ${cleaned} …`), dim("flipping the folder.")],
          navigate: match.id,
        };
      }
      if (cleaned === "resume.pdf") {
        return { lines: [accent("opening resume …")], href: "/resume" };
      }
      return { lines: [error(`open: ${rest}: no such section`)] };
    }

    case "whoami":
      return {
        lines: [
          accent(`${site.name} — ${site.role}`),
          out(site.tagline),
          dim("Type `open about` to read the file."),
        ],
      };

    case "date":
      return { lines: [out(new Date().toString())] };

    case "history":
      return {
        lines: state.history.length
          ? state.history.map((entry, i) => out(`${String(i + 1).padStart(3, " ")}  ${entry}`))
          : [dim("no history yet.")],
      };

    case "resume":
      return {
        lines: [
          accent("resume.pdf"),
          dim("Opening the printable sheet — save it as PDF from the print dialog."),
        ],
        href: "/resume",
      };

    case "contact":
      return {
        lines: [
          accent("contact"),
          out(`email: ${site.email}`),
          ...site.socials
            .filter((social) => social.label !== "Email")
            .map((social) => out(`${social.label.toLowerCase()}: ${social.handle}`)),
        ],
      };

    case "fastfetch":
      return { lines: [fetchBlock()] };

    case "neofetch":
      return { lines: [dim("neofetch isn't installed here — try `fastfetch`.")] };

    case "clear":
      return { lines: [], clear: true };

    case "exit":
      return { lines: [dim("closing the shell.")], close: true };

    case "theme":
      return { lines: [dim("the desk stays warm.")] };

    case "train":
      return { lines: [...TRAIN.map(out), dim("choo choo.")] };

    case "sudo":
      if (rest.replace(/\s+/g, " ").startsWith("hire-me")) {
        return {
          lines: [
            accent("permission granted."),
            out("Excellent. Let's talk."),
            dim(`→ ${site.email}`),
          ],
        };
      }
      return { lines: [error("sudo: only `sudo hire-me` is allowed here.")] };

    case "make":
      return { lines: [out("What? Make it yourself.")] };

    case "rm":
      return { lines: [error("nice try. the file stays.")] };

    case "echo":
      return { lines: [out(rest)] };

    default: {
      const suggestion = COMMANDS.find((name) => name.startsWith(command.slice(0, 2)));
      return {
        lines: [
          error(`bash: command not found: ${command}`),
          suggestion ? dim(`did you mean \`${suggestion}\`? try \`help\``) : dim("try `help`."),
        ],
      };
    }
  }
}

export { FS };
