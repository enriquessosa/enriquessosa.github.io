export type Project = {
  slug: string;
  name: string;
  shortTitle?: string;
  status: 'Ongoing' | 'Built' | 'Experiment' | 'Completed';
  description: string;
  technologies: string[];
  repository?: string;
  example?: { title: string; lines: string[] };
  sections: { heading: string; text: string }[];
};

export const lab: Project[] = [
  {
    slug: 'homelab',
    name: 'The Proxmox homelab',
    shortTitle: 'Proxmox homelab',
    status: 'Ongoing',
    description: 'A spare ThinkBook became a server for my code, photos and home automation. It also became a place to learn what happens when things go wrong.',
    technologies: ['Proxmox VE', 'Debian', 'Docker', 'Forgejo'],
    sections: [
      { heading: 'A place to experiment', text: 'I wanted to change network settings without interrupting the rest of the house. I gave the lab its own router and connected the laptop over Ethernet. When the Proxmox installer failed to boot, I traced the error to a missing EFI file on the USB drive and got the installer running without rewriting the drive.' },
      { heading: 'Two virtual machines and a container', text: 'Debian runs most of my applications. Home Assistant OS gets a virtual machine of its own, so I can restart the application server without taking down home automation. A separate, unprivileged Linux container runs the monitoring service. All three still depend on the same laptop.' },
      { heading: 'The first round trip', text: 'I deployed Forgejo with Docker and tested it from my NixOS workstation. My first commit failed because Git had no author configured. Once I fixed that, I pushed a test repository and cloned it back. That round trip checked the part of the service I actually needed.' },
      { heading: 'Where did the extra space go?', text: 'I doubled the virtual disk to 64 GiB. Debian saw the larger disk, but the root partition was still around 30 GiB. A swap partition occupied the space in between. I saved the partition layout and mount configuration, moved swap into a file, extended the partition and grew the ext4 filesystem.' },
      { heading: 'An experiment I retired', text: 'I briefly ran Jellyfin to try hosting media. I decided against keeping it before adding a library and removed the container, image, networks and empty directories. I recorded the cleanup so the next diagram would reflect what was actually running.' },
      { heading: 'Keeping a record', text: 'My lab notebook grew to eleven chapters. I keep the architecture diagram alongside installation notes, decisions and checks. When I revisit a service, I can see which parts I tested and which questions I left open.' },
    ],
  },
  {
    slug: 'immich',
    name: 'A personal photo cloud',
    shortTitle: 'Immich',
    status: 'Completed',
    description: 'Moving about 5.7 GB of Google Photos data into a private Immich library with dedicated storage.',
    technologies: ['Immich', 'Docker Compose', 'PostgreSQL', 'Tailscale'],
    sections: [
      { heading: 'Moving the photos', text: 'I exported my library with Google Takeout and used Immich-Go to import about 5.7 GB into Immich. Getting the files across was only part of the job. I also needed thumbnails, search and access from my phone.' },
      { heading: 'Room for the library', text: 'Photos could quickly fill the same disk that Debian needs to boot. I added a 128 GiB virtual disk, formatted it with ext4 and configured it to mount by filesystem ID. The database stayed on the system disk.' },
      { heading: 'An almost empty directory', text: 'The original library directory held only marker files. Immich checks for those during startup, so I carried them over when I changed the upload location. I checked that the filesystem mounted where Immich expected it.' },
      { heading: 'When processing stalled', text: 'The machine learning container had no direct internet access, so it couldn’t download its models. I downloaded them on my workstation, verified the weights against their published SHA-256 hashes and transferred them to persistent storage on the server. I reran the failed jobs and watched the queues clear.' },
      { heading: 'From the phone', text: 'I tested access from my phone over a private connection. The library could process uploads, extract metadata and generate thumbnails. Both virtual disks still live on the same machine, so separating storage leaves a separate backup problem to solve.' },
    ],
  },
  {
    slug: 'local-ai',
    name: 'Local AI and automation',
    shortTitle: 'Local AI',
    status: 'Experiment',
    description: 'Running a small language model, a workflow editor and an agent on the same Debian guest.',
    technologies: ['Ollama', 'Qwen', 'n8n', 'Hermes'],
    sections: [
      { heading: 'Three different jobs', text: 'I run Ollama as a system service and checked that it could see the Qwen3 1.7B model. I deployed n8n with Docker Compose and checked that its editor responded. Hermes runs on the server with a hosted model provider.' },
      { heading: 'A mobile sign-in puzzle', text: 'The Hermes gateway responded from my workstation, but signing in from Android stalled. I narrowed it down to the handoff between the browser and the app. Changing the default browser got the sign-in flow working. I can now reach Hermes from my phone over a private Tailscale connection.' },
      { heading: 'What a health check tells me', text: 'I added a restricted check for Ollama so the monitor can ask whether the service is responding. I also tested the full path by sending a prompt from an n8n workflow and getting a response from the local model. I’m still experimenting with more complex automations.' },
    ],
  },
  {
    slug: 'echolocal',
    name: 'A second life for an Echo Show',
    shortTitle: 'EchoLocal',
    status: 'Built',
    description: 'Repurposing a second-generation Echo Show 5 as a local Home Assistant device.',
    technologies: ['EchoLocal', 'ESPHome', 'Home Assistant OS'],
    sections: [
      { heading: 'Getting it to start twice', text: 'I installed EchoLocal from NixOS. A replacement Fastboot tool kept retrying, so I stopped that attempt and revisited the installer environment. After installation I rebooted the display and confirmed the service came back on its own.' },
      { heading: 'From discovery to a picture', text: 'I set up Home Assistant OS in Proxmox and paired the display through ESPHome. Home Assistant reported nine logical devices and 366 entities. The more useful test was opening the camera feed and moving the physical shutter.' },
      { heading: 'Sound and voice', text: 'I confirmed native speaker playback and saw the volume control respond in Home Assistant. I’m still investigating microphone input, remote playback and casting. A voice assistant pipeline is a future idea.' },
    ],
  },
  {
    slug: 'reliability',
    name: 'What survives a reboot?',
    shortTitle: 'Lab reliability',
    status: 'Ongoing',
    description: 'Testing service recovery, monitoring and the limits of a laptop that runs around the clock.',
    technologies: ['Uptime Kuma', 'LXC', 'systemd', 'SSH'],
    sections: [
      { heading: 'Keeping watch', text: 'I installed Uptime Kuma in an unprivileged Debian container, enabled two-factor authentication, set up internet connectivity monitoring and tested Discord notifications. I tested private application health endpoints separately. I set up SSH keys for a regular account, checked the effective login settings and opened a fresh session after recovering from a failed SSH reload.' },
      { heading: 'Two different clocks', text: 'Inside a Linux container, uptime can reflect the host kernel. To find out whether the container itself had restarted, I compared boot IDs, journal entries and service start times. Both the Debian guest and the monitoring container had rebooted, and Kuma was running again.' },
      { heading: 'The laptop as a server', text: 'I checked lid behavior, battery wear, temperatures and storage health. After an outage I found both guests back online. That alone couldn’t tell me whether the laptop would power itself on after a fully drained battery.' },
      { heading: 'The blind spot', text: 'Kuma shares a physical host with the services it watches. If that machine goes down, so does the monitor. I plan to add an external heartbeat, set up backups and practice restoring the lab after a failure.' },
    ],
  },
];
