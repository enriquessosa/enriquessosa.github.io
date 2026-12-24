import { lab, type Project } from './lab';

export const workstation: Project = {
  slug: 'nixos',
  name: 'My NixOS workstation',
  shortTitle: 'NixOS desktop',
  status: 'Ongoing',
  description: 'A keyboard-first Niri desktop built around a 3440 × 1440 ultrawide display.',
  technologies: ['NixOS', 'Home Manager', 'Niri', 'Noctalia'],
  sections: [
    { heading: 'A desktop in columns', text: 'I moved from Hyprland to Niri for a scrolling workspace. Most windows start at half width. I can switch to thirds, two thirds or the full screen, then move between columns with Super + H and Super + L. A single window sits in the center.' },
    { heading: 'From login to a terminal', text: 'ReGreet starts my graphical session. Super + Space brings up the Noctalia launcher, Super + Enter opens Foot and Super + E opens Thunar. The bar puts workspaces on the left, the clock in the middle and system controls on the right.' },
    { heading: 'Making focus visible', text: 'I matched the active window’s two-pixel border to the muted blue in my Noctalia palette. Twelve-pixel gaps separate the columns. Foot and my editor share a monospace font, so moving between them feels familiar.' },
    { heading: 'What lives in Nix', text: 'A flake pins the system inputs. Host modules describe boot, storage and hardware, while Home Manager declares my applications and visual preferences. I keep Niri’s layout in a separate file so I can adjust shortcuts and spacing without rebuilding the system.' },
  ],
};

export const tools = [
  {
    slug: 'pulse',
    name: 'Pulse',
    repository: 'https://github.com/enriquessosa/pulse-systemd',
    description: 'A read-only terminal interface for inspecting local systemd services, properties, and recent journal entries.',
    technologies: ['Rust', 'Ratatui', 'Crossterm', 'systemd'],
    example: {
      title: 'From a service to its logs',
      lines: ['/      Search for a service', 'Enter  Accept the search', 'Enter  Inspect properties', 'Tab    Read journal entries', 'Esc    Return to the list'],
    },
    purpose: 'When a service fails, I want its state, properties and logs within a few keystrokes. Pulse keeps my place in the service list while I look through the journal.',
    features: [
      'Browse system and user services with search and scope or state filters.',
      'Inspect service properties and bounded recent journal entries, with scrolling and horizontal panning.',
      'Refresh manually while retaining selection and showing previous data as stale when a refresh fails.',
    ],
    technicalDetails: 'Pulse invokes systemctl and journalctl with explicit arguments. Separate modules handle UI state, rendering, parsing, and subprocess execution. Background workers bound command output and reject obsolete results. It requires Linux with systemd and does not control services, follow logs, or inspect remote hosts.',
  },
  {
    slug: 'atlas',
    name: 'Atlas',
    repository: 'https://github.com/enriquessosa/atlas',
    description: 'A local-first command-line tool for exploring Rust repository structure and source-backed dependency relationships.',
    technologies: ['Rust', 'Clap', 'syn', 'Serde', 'Cargo'],
    example: {
      title: 'Look for module cycles from a Rust workspace root',
      lines: ['atlas inspect .', 'atlas modules .', 'atlas cycles . --family modules'],
    },
    purpose: 'When I open an unfamiliar Rust repository, I want to know which parts depend on one another. Atlas lets me follow a dependency back to the file and source location that established it.',
    features: [
      'Inspect workspace packages, modules, definitions, imports, and re-exports.',
      'Query components and dependencies, find shortest dependency paths, and report cycles in module or package graphs.',
      'Export JSON containing source locations, symbolic conditions, analysis status, and diagnostics.',
    ],
    technicalDetails: 'Atlas uses offline Cargo metadata to discover workspace packages and target roots, then follows explicit Rust module declarations and parses source with syn. Ambiguous or unsupported relationships remain unresolved. It does not expand macros, perform compiler-equivalent type resolution, or infer runtime call paths.',
  },
  {
    slug: 'drift',
    name: 'Drift',
    repository: 'https://github.com/enriquessosa/drift',
    description: 'A Linux system auditing CLI that records local observations and compares snapshots to help investigate changes.',
    technologies: ['Rust', 'Clap', 'Serde', 'SQLite / rusqlite', 'TOML'],
    example: {
      title: 'Compare the system before and after a change',
      lines: ['drift snapshot create', '# Make a change, then capture again', 'drift snapshot create', 'drift diff --latest'],
    },
    purpose: 'If a service disappears from a report, did it stop or did collection fail? I built Drift to keep those outcomes separate. Each snapshot records what the collectors could actually observe.',
    features: [
      'Collect system service states, TCP listeners, and metadata for explicitly configured file paths.',
      'Save snapshots in a local SQLite database and compare historical observations.',
      'Perform limited NixOS declared-state checks when supported evidence is available, with optional findings for investigation.',
    ],
    technicalDetails: 'Separate modules handle CLI parsing, TOML configuration, collectors, persistence, comparison, and reporting. Observations retain collector status and scope. Incomplete or incompatible evidence produces indeterminate comparisons. Collection does not modify services or read monitored file contents, but snapshot creation writes to its own database. Each finding points to something worth investigating.',
  },
].map(({ purpose, features, technicalDetails, ...tool }): Project => ({
  ...tool,
  status: 'Built',
  sections: [
    { heading: 'The goal', text: purpose },
    { heading: 'How it works', text: features.join(' ') },
    { heading: 'Design and limits', text: technicalDetails },
  ],
}));

export const projects = [...lab, workstation, ...tools];
