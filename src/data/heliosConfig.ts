import boot from '../assets/images/boot-menu.jpg';
import installer from '../assets/images/installer.jpg';
import login from '../assets/images/login.jpg';

/* ------------------------------------------------------------------
   EDIT THIS FILE to update the site. Anything left as '' (empty) is
   shown to visitors as "coming soon", never as a broken link.
   ------------------------------------------------------------------ */

export type PageId = 'home' | 'download' | 'install' | 'docs' | 'releases' | 'report-a-bug';

export interface ReleaseEntry {
  id: string;
  version: string;
  name: string;
  date: string;
  base: string;
  desktop: string;
  arch: string;
  filename: string;
  size: string;
  isoUrl: string;
  sha256: string;
  latest?: boolean;
  whatsNew: string[];
  knownIssues: string[];
}

export const LAB = 'https://akashavyomlabs.vercel.app';

export const SITE = {
  name: 'HeliOS',
  maker: 'AkashaVyom Labs',
  github: '', //        e.g. 'https://github.com/your-name/helios'
  contactEmail: '', //  e.g. 'hello@example.com'
  securityEmail: '', // e.g. 'security@example.com'
  planned: [] as string[], // e.g. ['Offline installer'] - only plans you are sure about
  disclaimer:
    'HeliOS is based on Debian. It is an independent project and is not affiliated with or endorsed by the Debian Project.',
};

/** One row per main version (1.0, 1.1, 2.0). Add new ones at the TOP.
    status: 'planned' | 'testing' | 'supported' | 'security' | 'ended' */
export type Status = 'planned' | 'testing' | 'supported' | 'security' | 'ended';
export const STATUS_TEXT: Record<Status, string> = {
  planned: 'Planned',
  testing: 'In testing',
  supported: 'Supported',
  security: 'Security fixes only',
  ended: 'End of life',
};
export const VERSIONS: Array<{ version: string; codename: string; base: string; status: Status; firstReleased: string; endOfSupport: string }> = [
  {
    version: '1.0',
    codename: 'Eclipse',
    base: 'Debian 13',
    status: 'testing', //   change to 'supported' on release day
    firstReleased: '', //   e.g. '25 December 2026'
    endOfSupport: '', //    e.g. 'August 2028' - only a date you can keep
  },
];

/** Support dates of the Debian version HeliOS is built on (from debian.org) */
export const BASE_SUPPORT = {
  text: 'HeliOS 1.0 gets its package updates from Debian 13. Debian plans full support until 9 August 2028, then long-term support until 30 June 2030.',
  link: 'https://www.debian.org/releases/trixie/',
};

/** Every single release (1.0, 1.0.1, 1.1). Add new releases at the TOP. */
export const RELEASES: ReleaseEntry[] = [
  {
    id: 'helios-1-0-eclipse',
    version: '1.0',
    name: 'HeliOS 1.0 (Eclipse)',
    date: '', //   e.g. '25 December 2026'
    base: 'Debian 13',
    desktop: 'XFCE',
    arch: 'amd64',
    filename: 'helios-1.0-eclipse-install-amd64.iso',
    size: '763 MB',
    isoUrl: '', // paste the download link here after your install test passes
    sha256: '', // paste the long code from the .iso.sha256 file here
    latest: true,
    whatsNew: [
      'First release of HeliOS',
      'HeliOS boot menu and installer',
      'Animated eclipse login screen',
      'Eclipse wallpaper and HeliOS desktop setup on XFCE',
      'Interview Studio and AlgoField shortcuts on the desktop',
    ],
    knownIssues: [
      'Internet is needed during installation, and it can take an hour or more on a slow connection',
      'Some installer screens still say Debian',
    ],
  },
];

export const LATEST = RELEASES.find((r) => r.latest) ?? RELEASES[0];

export const STATS = [
  { value: '13', label: 'Debian base version' },
  { value: LATEST.size, label: 'Installer download' },
  { value: '2 GB', label: 'Minimum memory' },
  { value: '20 GB', label: 'Disk space' },
];

export const FEATURES = [
  { icon: 'layers', tone: 'c', title: 'Debian 13 base', text: 'Packages and security updates come from the Debian 13 repositories, through apt.' },
  { icon: 'monitor', tone: 'o', title: 'Lightweight XFCE desktop', text: 'A simple, familiar desktop that suits older computers and virtual machines.' },
  { icon: 'login', tone: 'o', title: 'Animated eclipse login', text: 'A glass sign-in box with a border that moves slowly between orange and cyan.' },
  { icon: 'disk', tone: 'c', title: 'Guided installer', text: 'Pick your language, user and disk. The installer sets up the rest, with a text mode if you prefer it.' },
];

export interface AppItem { name: string; ready: boolean; tone: 'warm' | 'cool'; icon: string; text: string; points: string[]; link: string; linkText: string }
export const APPS: AppItem[] = [
  {
    name: 'Interview Studio', ready: true, tone: 'warm', icon: 'wave',
    text: 'Technical interview preparation with AI feedback, developed under 3BYTE6. Open it from its desktop shortcut.',
    points: ['AI mock interviews', 'Technical interviews', 'Behavioural interviews', 'Coding assessments'],
    link: LAB + '/education/3byte6/interview-studio/', linkText: 'Explore Interview Studio',
  },
  {
    name: 'AlgoField', ready: true, tone: 'cool', icon: 'code',
    // Add one or two sentences here about what AlgoField does.
    text: 'AlgoField has its own shortcut on the HeliOS desktop, ready to open after you sign in.',
    points: ['Desktop shortcut included'],
    link: '', linkText: 'Explore AlgoField',
  },
];

export const SHOTS = [
  { title: 'Login screen', text: 'The animated glass sign-in box, below the eclipse.', src: login, alt: 'HeliOS login screen with a glass sign-in box over an eclipse and a mountain lake' },
  { title: 'Boot menu', text: 'What you see when you start from the HeliOS ISO.', src: boot, alt: 'HeliOS 1.0 (Eclipse) boot menu with Install HeliOS selected' },
  { title: 'Installer', text: 'Choosing a disk in the guided installer.', src: installer, alt: 'HeliOS installer showing the partition disks step' },
];

export interface DocArticle {
  id: string;
  title: string;
  blocks: Array<
    | { type: 'paragraph'; text: string }
    | { type: 'list'; items: [string, string][] }
    | { type: 'command'; label: string; code: string }
    | { type: 'faq'; question: string; answer: string }
  >;
}

export const REQUIREMENTS = [
  { label: 'Processor', value: '64-bit Intel or AMD PC' },
  { label: 'Memory', value: '2 GB RAM (4 GB recommended)' },
  { label: 'Storage', value: '20 GB free disk space' },
  { label: 'Network', value: 'Internet connection during installation' },
];

/** [short title, details] */
export const VIRTUALBOX_STEPS: [string, string][] = [
  ['Get ready', 'Install VirtualBox and download the HeliOS ISO.'],
  ['Create the machine', 'Click New and name it HeliOS. Leave "ISO Image" empty for now, so VirtualBox does not start an unattended install.'],
  ['Choose the system type', 'Linux, then Debian, then Debian 13 Trixie (64-bit).'],
  ['Set the hardware', '2048 MB memory or more, 2 processors and a 20 GB disk. Click Finish.'],
  ['Add the ISO', 'Open Settings, then Storage. Click Empty, click the disc icon, choose "Choose a disk file" and select the HeliOS ISO.'],
  ['Start it', 'Start the machine and choose "Install HeliOS".'],
  ['Answer the questions', 'Pick your language, location, keyboard, name and password.'],
  ['Choose the disk', 'Select "Guided - use entire disk", then "All files in one partition", then "Yes". This only erases the virtual disk.'],
  ['Wait for the download', 'The installer downloads the desktop. It can take an hour or more on slow internet.'],
  ['Install GRUB', 'Choose "Yes", then /dev/sda.'],
  ['Let it finish', '"Running preseed" may sit still for several minutes while HeliOS is set up. This is normal.'],
  ['Remove the ISO', 'Use Devices, then Optical Drives, then "Remove disk from virtual drive". Click Continue to restart.'],
];

export const REAL_PC_STEPS: [string, string][] = [
  ['Back up your files', 'Copy everything important to another drive or the cloud.'],
  ['Make the USB drive', 'Write the ISO to a USB drive of 2 GB or more with balenaEtcher or Rufus. This erases the USB drive.'],
  ['Start from the USB', 'Restart, open the boot menu (often F12, F2, F10 or Esc) and choose the USB drive.'],
  ['Install', 'Choose "Install HeliOS" and follow the steps. Check the disk name and size before you confirm.'],
  ['Restart', 'Remove the USB drive when asked, then restart into HeliOS.'],
];

export const DOCS: DocArticle[] = [
  {
    id: 'getting-started', title: 'Getting started',
    blocks: [
      { type: 'list', items: [
        ['Sign in', 'Use the username and password you created during installation.'],
        ['Connect to Wi-Fi', 'Click the network icon in the panel, choose your network and enter its password.'],
        ['Change the wallpaper', 'Right-click the desktop, open Desktop Settings and pick an image.'],
      ] },
    ],
  },
  {
    id: 'updating', title: 'Update HeliOS',
    blocks: [
      { type: 'paragraph', text: 'Open a terminal and run this to get the latest package and security updates. Restart afterwards if the kernel was updated.' },
      { type: 'command', label: 'Update everything', code: 'sudo apt update && sudo apt upgrade' },
    ],
  },
  {
    id: 'apps', title: 'Install and remove apps',
    blocks: [
      { type: 'paragraph', text: 'Replace app-name with the package you want, for example vlc.' },
      { type: 'command', label: 'Find an app', code: 'apt search app-name' },
      { type: 'command', label: 'Install an app', code: 'sudo apt install app-name' },
      { type: 'command', label: 'Remove an app', code: 'sudo apt remove app-name' },
    ],
  },
  {
    id: 'troubleshooting', title: 'Troubleshooting',
    blocks: [
      { type: 'list', items: [
        ['The download is slow', 'HeliOS downloads its desktop while installing, which can take an hour or more. Keep the computer awake and online.'],
        ['The internet dropped during installation', 'Reconnect and wait a few minutes. If a red error screen appears, choose Continue, then run "Select and install software" again. Files already downloaded are reused.'],
        ['It looks stuck on "Running preseed"', 'This step adds the HeliOS design and can sit still for several minutes. Let it finish.'],
        ['VirtualBox starts its own installation', 'Create the machine with "ISO Image" empty, then add the ISO under Settings, Storage.'],
        ['Black screen in VirtualBox', 'Under Settings, Display, use the VMSVGA graphics controller and 128 MB of video memory. Give the machine at least 2048 MB of memory.'],
        ['The HeliOS design is missing', 'Check the end of the setup log with the command below.'],
      ] },
      { type: 'command', label: 'Show the HeliOS setup log', code: 'sudo tail -n 30 /var/log/helios-install.log' },
    ],
  },
  {
    id: 'faq', title: 'Questions and answers',
    blocks: [
      { type: 'faq', question: 'Is it free?', answer: 'Yes. HeliOS is free to download and use.' },
      { type: 'faq', question: 'What is it based on?', answer: 'Debian 13, with the XFCE desktop and the HeliOS design.' },
      { type: 'faq', question: 'Can I use it in VirtualBox?', answer: 'Yes, and we recommend trying it there first. Follow the virtual machine steps on the Install page.' },
      { type: 'faq', question: 'Can I install it beside Windows?', answer: 'The installer has a Manual partitioning option, but we have not tested HeliOS beside Windows yet. Back up first. "Use entire disk" deletes Windows.' },
      { type: 'faq', question: 'Do I need the internet?', answer: 'Yes, during installation. HeliOS downloads its desktop from the Debian servers.' },
    ],
  },
];

export const BUG_REPORT_COMMANDS = [
  { label: 'OS release details', code: 'cat /etc/os-release' },
  { label: 'Kernel version', code: 'uname -r' },
  { label: 'Last 30 install log lines', code: 'sudo tail -n 30 /var/log/helios-install.log' },
];

export const NAV_ITEMS: Array<{ id: PageId; label: string; href: string }> = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'download', label: 'Download', href: '#download' },
  { id: 'install', label: 'Install', href: '#install' },
  { id: 'docs', label: 'Docs', href: '#docs' },
  { id: 'releases', label: 'Releases', href: '#releases' },
  { id: 'report-a-bug', label: 'Report a Bug', href: '#report-a-bug' },
];
