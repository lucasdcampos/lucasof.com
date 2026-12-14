import { useMemo } from 'react';
import { useLang } from '../hooks/useLang';
import { linkLabelsPt, projectsPt } from './projects.pt';

export interface Project {
  /** Address that opens the project's details: /projects/id */
  id: string;
  name: string;
  /** Shown on a smaller card, after the main projects. */
  small?: boolean;
  /** Part of my job, not a personal project. */
  work?: boolean;
  /** When it was made, such as "Nov 2024", or "Since 2024" if it is still active. */
  date?: string;
  /** A few words, shown on the home page. */
  summary: string;
  /** Two or three lines, shown on the card. */
  description: string;
  /** The full explanation, one string per paragraph. */
  details: string[];
  /** Shown as a list after the explanation. */
  features: string[];
  code?: { caption: string; source: string };
  /** Names from stackIcons.ts get an icon. The most important ones come first. */
  stack: string[];
  /** A real screen of the project. The card shows the top of it, and the details show all of it. */
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** Side of the image to keep when the card crops it: "top" (centered) unless set. */
    cardPosition?: 'left top';
    /** CSS transform (from the top left corner) that brings the best part into view on the card. */
    cardTransform?: string;
  };
  links: { label: string; href: string }[];
}

/** In order of relevance. The first one gets a wide card, and the home page shows the first four. */
export const projects: Project[] = [
  {
    id: 'alfred-space',
    name: 'Alfred Space',
    work: true,
    date: 'Since Mar 2025',
    summary: 'Main developer of the crypto payment API',
    description:
      'Main developer of Alfred Space, a crypto payment and swap platform: USDT in, Brazilian reais by PIX out. I designed and built its public API, from the architecture to production.',
    details: [
      'Alfred Space receives a deposit in one asset and delivers another to the destination you choose, such as USDT on Tron in and Brazilian reais by PIX out.',
      'I joined in March 2025, giving support to the legacy system. In November 2026, I started to work on the public API, and this time there was no code to inherit: I planned the architecture, made the first commit, wrote the documentation and took it to production.',
      'With the API, other companies can build on top of Alfred. An integration creates a transaction, sends the deposit to the address it gets back, and follows the status by webhook until the payout is delivered.',
    ],
    features: [
      'Quotes and limits for each pair of assets',
      'Idempotent requests, so a retry never creates a second payment',
      'Fees and splits configured for each account',
      'Signed webhooks on every status change',
      'Public documentation with guides and an OpenAPI reference',
    ],
    stack: ['NestJS', 'TypeScript', 'Postgres'],
    image: {
      src: '/projects/alfred-space.webp',
      alt: 'Documentation of the Alfred API, with the introduction and the list of endpoints',
      width: 1440,
      height: 900,
    },
    links: [{ label: 'API docs', href: 'https://api.alfred.space/docs' }],
  },
  {
    id: 'ignite',
    name: 'Ignite',
    date: 'Since Nov 2026',
    summary: 'Open source Remote Play client for PS5',
    description:
      'Play your PS5 from a Windows or Linux computer, at home or away, with full control over stream quality, HDR and DualSense haptics.',
    details: [
      'Ignite is an open source Remote Play client for the PlayStation 5. It is as simple as the official app (sign in, play), but gives you real control over the quality of the stream.',
      'After you sign in to PlayStation Network, the consoles on your account show up by themselves, at home or from another network, with no VPN or open router ports.',
      'The Remote Play protocol is documented in the repository, and the client was written from that documentation.',
    ],
    features: [
      '360p to 1080p at 30 or 60 fps, with H.264, HEVC or HDR, up to 100 Mbps',
      'Hardware video decoding on Windows and Linux',
      'DualSense haptics and adaptive triggers, plus other gamepads and the keyboard',
      'Smooth motion on Windows: frames generated on the GPU, up to 120 fps',
      'Console sharing, to let a friend play on your console through your computer',
    ],
    stack: ['C#', '.NET', 'FFmpeg', 'SDL3', 'HLSL'],
    image: {
      src: '/projects/ignite.webp',
      alt: 'Home screen of Ignite, with a list of PS5 consoles ready to play',
      width: 1440,
      height: 810,
      cardPosition: 'left top',
    },
    links: [
      { label: 'Website', href: 'https://lucasdcampos.github.io/ignite/' },
      { label: 'GitHub', href: 'https://github.com/lucasdcampos/ignite' },
    ],
  },
  {
    id: 'libra',
    name: 'Libra',
    date: 'Since 2024',
    summary: 'Programming language in Portuguese',
    description:
      'A programming language written entirely in Portuguese, so beginners can learn to code without knowing English. It even runs in the browser.',
    details: [
      'Libra is an interpreted language with its whole syntax in Portuguese. It was created to teach programming to people who speak Portuguese, without the English barrier, and it is also good for small automations.',
      'I wrote the interpreter in C#, from the tokenizer and the parser to the standard library. The same interpreter is compiled to WebAssembly, so you can try the language on the website without installing anything.',
    ],
    features: [
      'Functions, classes, modules, error handling and optional types',
      'Standard library with math, arrays, files, HTTP, JSON and time',
      'Interactive mode (REPL) and command-line tool',
      'Playground that runs in the browser',
      'VS Code extension and full documentation in Portuguese',
    ],
    code: {
      caption: 'The main loop of a number guessing game:',
      source: `enquanto palpite != numeroSecreto repetir
    se palpite > numeroSecreto entao
        exibir("Muito alto! Tente um menor:")
    senao
        exibir("Muito baixo! Tente um maior:")
    fim
    palpite = int(entrada())
fim`,
    },
    stack: ['C#', '.NET', 'WebAssembly'],
    image: {
      src: '/projects/libra.webp',
      alt: 'The Libra playground in the browser, with a bubble sort program and its output',
      width: 1440,
      height: 900,
    },
    links: [
      { label: 'Website', href: 'https://linguagem-libra.github.io/' },
      { label: 'GitHub', href: 'https://github.com/linguagem-libra/libra' },
    ],
  },
  {
    id: 'spot',
    name: 'Spot Engine',
    date: 'Since 2023',
    summary: '2D and 3D game engine',
    description:
      'A 2D and 3D game engine with its own editor, physics, scripting and multiplayer. It started in C# and is now written in C++.',
    details: [
      'Spot is a game engine for Windows, macOS and Linux. The first version, from 2023, was written in C#. The current one is written from scratch in C++20.',
      'It is a library first, made of modules that can be used on their own. You can write your own loop and take only what you need, build an application in code, or make a whole game with scenes and Luau scripts, without any C++.',
      'The editor and the command-line tools are built on the same public API as any game.',
    ],
    features: [
      'Editor with undo, play mode and reloading of game code',
      '3D rendering with terrain, sky, clouds, weather and post-processing',
      '2D physics, tilemaps, sprite animation and pixel-perfect cameras',
      'Scripting in Luau',
      'Multiplayer and voice chat',
      'A command-line tool to create, run and export games',
    ],
    stack: ['C++', 'CMake', 'Luau', 'HLSL', 'SDL3'],
    image: {
      src: '/projects/spot.webp',
      alt: 'The Spot editor, with a 3D palace scene, the profiler and the properties of a light',
      width: 1440,
      height: 792,
    },
    links: [{ label: 'GitHub', href: 'https://github.com/lucasdcampos/Spot' }],
  },
  {
    id: 'ancora',
    name: 'Ancora',
    date: 'May 2026',
    summary: 'Self-hosted deployments',
    description:
      'Deploy your apps to your own server with a git push. Ancora builds and runs them, and shows logs, CPU and memory in one dashboard.',
    details: [
      'Ancora is a deployment platform that you host yourself. You register your Git repositories and it watches them: when there are new commits, it builds and redeploys the service.',
      'Everything is managed from a web dashboard. The frontend is bundled into the Go binary, so installing it means running a single file.',
    ],
    features: [
      'Automatic builds and deploys on new commits',
      'Live CPU and memory usage for each service',
      'Build and runtime logs in the dashboard',
      'Finds a free port for each service',
      'Secrets encrypted at rest with AES-256-GCM',
    ],
    stack: ['Go', 'TypeScript', 'React', 'Tailwind'],
    image: {
      src: '/projects/ancora.webp',
      alt: 'Ancora dashboard with two services online and their CPU and memory usage',
      width: 1128,
      height: 579,
      cardPosition: 'left top',
    },
    links: [
      { label: 'Website', href: 'https://useancora.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/lucasdcampos/ancora' },
    ],
  },
  {
    id: 'battleship',
    name: 'Battleship',
    date: 'Nov 2025',
    summary: 'Online Battleship with power cards',
    description:
      'Online Battleship with a twist: power cards that change how you shoot, a shop, ship skins, player levels and private rooms.',
    details: [
      'This is the classic game for two players online, with new mechanics on top. Before each match, you pick up to three cards from your collection, and each one gives you a special shot to use at the right moment.',
      'Outside the matches there is a shop, where you spend coins on new cards and cosmetics, and a profile that keeps your wins, losses and level.',
    ],
    features: [
      'Nine power cards: shots in a cross, a line or a square, a random hit on an enemy ship, and one that sinks any ship it touches',
      'Pirate, space and underwater skins for each type of ship',
      'Profile customization, with icons to collect and your own colors for the interface',
      'Experience, levels and match statistics',
      'Public rooms, or private ones with a password',
      'Timed turns',
    ],
    stack: ['React', 'Python', 'FastAPI', 'Postgres'],
    image: {
      src: '/projects/battleship.webp',
      alt: 'A match of Battleship, with both boards, the ships left on each side and two power cards',
      width: 1192,
      height: 509,
    },
    links: [{ label: 'GitHub', href: 'https://github.com/lucasdcampos/battleship' }],
  },
  {
    id: 'aya',
    name: 'Aya',
    date: 'Apr 2026',
    summary: 'Chess engine',
    description:
      'A chess engine that finds its own moves. Play against it in any UCI chess program, or in the interface that comes with it.',
    details: [
      'Aya is a chess engine: a program that receives a position and decides the best move. I wrote all of it, from the board and the rules to the search.',
      'To choose a move, it looks several moves ahead with alpha-beta pruning, checking the most promising captures first so that it can skip most of the bad lines. Each position is scored by material and by where the pieces stand, with weights that shift gradually from the opening to the endgame.',
    ],
    features: [
      'All the rules, with castling, en passant, promotion and draw by repetition',
      'Opening book',
      'UCI protocol, so it works with programs such as Arena and Cute Chess',
      'Python interface to play against it',
      'Automated tests for the rules and the search',
    ],
    stack: ['C#', '.NET', 'Python'],
    image: {
      src: '/projects/aya.webp',
      alt: 'A game in the interface of Aya, with the evaluation and the move history beside the board',
      width: 900,
      height: 600,
    },
    links: [{ label: 'GitHub', href: 'https://github.com/lucasdcampos/aya' }],
  },
  {
    id: 'cold-race',
    name: 'Cold Race',
    small: true,
    date: '2021 to 2022',
    summary: 'Pixel art platformer made in Unity',
    description:
      'A pixel art platformer about a penguin in the snow. It is a Unity remake of a game I made in 2017, and one of the projects that taught me how to program.',
    details: [
      'Cold Race is the remake of a game that I made in 2017 with Construct 2. I rebuilt it in Unity with C#, and it is one of the projects that taught me how to program.',
      'You play as a penguin and cross snowy levels full of spikes by dashing, climbing and jumping between walls.',
      'The movement has the small details that make a platformer feel good: a short grace period to jump after leaving a ledge, jumps that register just before you land, particles and camera shake.',
      'The plan was to publish it on Steam one day. That did not happen, but the demo has a tutorial, a few levels and a second map that I had started to build.',
    ],
    features: [
      'Dash in any direction, wall slide, wall climb and wall jump',
      'Items that give the dash back in the air, and super jumps',
      'Checkpoints, dialogues and collectible cakes',
      'Gamepad support and Discord status',
    ],
    stack: ['Unity', 'C#'],
    image: {
      src: '/projects/cold-race.webp',
      alt: 'The penguin of Cold Race on a snowy platform, with mountains at night behind',
      width: 1280,
      height: 720,
      cardTransform: 'translate(-64%, -126%) scale(2)',
    },
    links: [{ label: 'GitHub', href: 'https://github.com/lucasdcampos/cold-race' }],
  },
  {
    id: 'svm',
    name: 'SVM',
    small: true,
    date: 'Nov 2024',
    summary: 'Simple virtual machine',
    description:
      'A tiny virtual machine with its own instruction set, which I wrote to learn C and how languages run under the hood.',
    details: [
      'SVM stands for Simple Virtual Machine. It is a small stack-based machine that I made as a fun experiment, to learn more about C and about how virtual machines work.',
      'A program is a list of numbers. Each instruction pushes, pops or combines values on the stack, or jumps to another part of the program, which is enough to write loops and conditions.',
    ],
    features: ['Integer arithmetic', 'Jumps and conditional jumps', 'Printing of numbers and characters'],
    stack: ['C'],
    image: {
      src: '/projects/svm.webp',
      alt: 'Source of an SVM program that prints the alphabet, and its output in the terminal',
      width: 591,
      height: 239,
      cardPosition: 'left top',
    },
    links: [{ label: 'GitHub', href: 'https://github.com/lucasdcampos/SVM' }],
  },
  {
    id: 'solar-system',
    name: 'Solar System',
    small: true,
    date: 'Nov 2024',
    summary: 'Gravity simulation',
    description:
      "A simulation of the Sun and the eight planets, where the orbits come out of Newton's law of gravitation instead of being drawn.",
    details: [
      'The orbits in this simulation are not drawn in advance: they come out of the physics. Each planet starts with its real mass, distance and speed, and gravity does the rest.',
      "Every body attracts all the others according to Newton's law of gravitation. On each frame, the program adds up those forces, updates the velocities and positions, and moves one day forward.",
    ],
    features: ['The Sun and the eight planets', 'Zoom from the inner planets all the way out to Neptune'],
    stack: ['C', 'raylib'],
    image: {
      src: '/projects/solar-system.webp',
      alt: 'The Sun and the four inner planets in the simulation',
      width: 770,
      height: 481,
    },
    links: [{ label: 'GitHub', href: 'https://github.com/lucasdcampos/c-solar-system' }],
  },
  {
    id: 'blackjack',
    name: 'Blackjack',
    small: true,
    date: 'Oct 2024',
    summary: 'Card game in the browser',
    description:
      'Blackjack against the dealer, right in the browser, with animations and sounds. Made with plain JavaScript, without any framework.',
    details: [
      'You start with two cards and choose to hit or stay, trying to get as close to 21 as possible without going over. Then it is the turn of the dealer, who draws until reaching at least 17.',
      'It is made with plain HTML, CSS and JavaScript, and you can play it on the website.',
    ],
    features: [
      'Full deck, shuffled for each game',
      'Aces that count as 11 or 1, whichever is better for the hand',
      'Card animations and sound effects',
    ],
    stack: ['JavaScript', 'HTML', 'CSS'],
    image: {
      src: '/projects/blackjack.webp',
      alt: 'A game of Blackjack, with the cards of the dealer and of the player',
      width: 915,
      height: 718,
    },
    links: [
      { label: 'Play it', href: 'https://lucasdcampos.github.io/blackjack/' },
      { label: 'GitHub', href: 'https://github.com/lucasdcampos/blackjack' },
    ],
  },
  {
    id: 'pokemon-terminal',
    name: 'Pokemon Terminal',
    small: true,
    date: 'Oct 2024',
    summary: 'Text battles in the terminal',
    description:
      'A fan-made battle game played with text commands: face random wild Pokemon in the terminal, weaken them and try to capture them.',
    details: [
      'This is a small fan project in Java, played entirely with text commands in the terminal.',
      'You start with two random Pokemon and face wild ones, with stats loaded from a Pokedex file. The lower the health of the opponent, the better your chance of capturing it, and the ones you capture join your team.',
    ],
    features: ['Attack, flee or capture in each battle', 'Pokedex with the stats of each Pokemon'],
    stack: ['Java', 'Maven'],
    image: {
      src: '/projects/pokemon-terminal.webp',
      alt: 'A battle in the terminal, where a wild Ribombee is attacked and then captured',
      width: 1440,
      height: 900,
      cardTransform: 'scale(1.8)',
    },
    links: [{ label: 'GitHub', href: 'https://github.com/lucasdcampos/pokemon-terminal' }],
  },
  {
    id: 'lucasof-com',
    name: 'lucasof.com',
    small: true,
    date: 'Since 2025',
    summary: 'This website',
    description:
      'The site you are on: my blog and portfolio, with posts in Markdown and a photo and activity calendar that come straight from GitHub.',
    details: [
      'This is my blog and portfolio, and my home base on the internet. Posts are Markdown files in the repository, so publishing one is just a commit.',
      'The photo on the home page and the contribution calendar come from my GitHub profile, so they stay up to date by themselves.',
    ],
    features: ['Light and dark themes', 'English and Portuguese versions', 'A link to share for each project', 'Something hidden on the 404 page'],
    stack: ['TypeScript', 'React', 'Tailwind'],
    image: {
      src: '/projects/lucasof-com.webp',
      alt: 'Home page of this website',
      width: 1440,
      height: 900,
    },
    links: [{ label: 'GitHub', href: 'https://github.com/lucasdcampos/lucasof.com' }],
  },
];

/** The projects in the current language. */
export function useProjects(): Project[] {
  const { lang } = useLang();
  return useMemo(() => {
    if (lang !== 'pt') return projects;
    return projects.map(project => {
      const pt = projectsPt[project.id];
      if (!pt) return project;
      return {
        ...project,
        date: pt.date ?? project.date,
        summary: pt.summary ?? project.summary,
        description: pt.description ?? project.description,
        details: pt.details ?? project.details,
        features: pt.features ?? project.features,
        code: project.code && { ...project.code, caption: pt.codeCaption ?? project.code.caption },
        image: { ...project.image, alt: pt.imageAlt ?? project.image.alt },
        links: project.links.map(link => ({
          ...link,
          label: pt.linkLabels?.[link.label] ?? linkLabelsPt[link.label] ?? link.label,
        })),
      };
    });
  }, [lang]);
}
