// Everything the site says. Real work only: no invented clients, numbers or people.
export const CO = {
  name: 'Intrepid Media Giant',
  legal: 'Intrepid Media Giant, LLC',
  city: 'Los Angeles, California',
  since: 2019,
  email: 'info@intrepidmediagiant.com',
  sharegrid: 'https://www.sharegrid.com/p/bernard_mathis',
  founderSite: 'https://bernardmathis.com',
};

export const yt = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

// companies and brands we've worked with (dark = a light logo shown on a dark tile)
export const CLIENTS: { name: string; logo: string; dark?: boolean }[] = [
  { name: 'Warner Music Group', logo: '/logos/warner-music-group.png' },
  { name: 'Vevo', logo: '/logos/vevo.png' },
  { name: 'NBA', logo: '/logos/nba.svg' },
  { name: 'Wolff Audio', logo: '/logos/wolff-audio.png', dark: true },
  { name: 'BET Jams', logo: '/logos/bet.jpg' },
  { name: 'Music Choice', logo: '/logos/music-choice.png' },
  { name: 'Pressers Radio', logo: '/logos/pressers.png', dark: true },
  { name: 'Cloud Microphones', logo: '/logos/cloud-microphones.png' },
  { name: 'Sunset Sound', logo: '/logos/sunset-sound.png' },
  { name: 'MelodyStudio', logo: '/logos/melody-studio.png', dark: true },
  { name: 'Beeble AI', logo: '/logos/beeble.svg' },
  { name: 'Living Your Life Without Limits', logo: '/logos/lylwl-white.png', dark: true },
  { name: 'One Twenty Property Care', logo: '/logos/one-twenty.png' },
  { name: 'Déjà Vu Showgirls', logo: '/logos/deja-vu.png' },
];

export type Video = { id: string; title: string; label: string };

// the productions we launched and run
export type Production = {
  id: string; name: string; role: string; kicker: string; text: string; points: string[];
  media: { loop?: string; img?: string }; logo?: string; videos?: Video[]; link?: { href: string; label: string };
};
export const PRODUCTIONS: Production[] = [
  {
    id: 'pressers', name: 'Pressers Radio', kicker: 'Launched from day one', role: 'Founding production team · Head of Production',
    logo: '/logos/pressers.png', media: { loop: 'pressers-loop' },
    text: 'A music and culture platform for independent artists, built from an idea into a full media brand. We designed the shows, the sets and the look, and we run the cameras, lighting, sound and post every week. The Pressers Draft turned a rap showcase into a full NBA-style draft night: a virtual stage, a podium, suits, hats and broadcast graphics.',
    points: ['The Pressers Draft: a draft-night broadcast on a virtual stage', 'Heat Check: the weekly music & sports show', 'Cyphers and live radio sessions', 'From the concept to every episode since'],
    videos: [
      { id: 'lwpFjt9YLD8', title: 'The Pressers Draft · Rookie Class', label: 'Virtual production' },
      { id: 'Zmejmr_w-n4', title: 'Heat Check · Pressers Radio', label: 'Weekly show' },
    ],
  },
  {
    id: 'lylwl', name: 'Living Your Life Without Limits', kicker: 'We run the media', role: 'Head of Production since 2021',
    logo: '/logos/lylwl-white.png', media: { loop: 'lylwl-loop' },
    text: 'The health and wellness platform of Shannon Jackson, RN, “The People’s Nurse”. We produce the show in her studio and handle everything after: the edit, the packaging, publishing and distribution across every platform, plus her Street Love community outreach.',
    points: ['A studio podcast, filmed season after season', 'Health talks with doctors and experts', 'Street Love community outreach', 'Every episode, on every platform'],
    videos: [{ id: '4y-v7lYIWAs', title: 'Men’s Health Matters · LYLWL', label: 'Studio podcast' }],
  },
  {
    id: 'c101', name: 'Content 101', kicker: 'Our own production', role: 'Built, launched and run in-house',
    media: { img: '/shots/c101-landing.jpg' },
    text: 'A creator school with its own professional toolkit, built and launched by us. The Lecture Hall teaches the craft; The Lab does the work: AI editing that turns a talking head into a finished short, captions, relighting, color, a live camera coach and a planner.',
    points: ['Courses + a full creator toolkit', 'AI editing, captions, color and relighting', 'A live camera coach and planner', 'Open for sign-ups now'],
    link: { href: 'https://content101.app', label: 'Visit content101.app' },
  },
  {
    id: 'tola', name: 'TOLA Solutions, Inc.', kicker: 'A digital footprint for good', role: 'Website, brand and digital presence',
    media: { img: '/shots/tola-home.jpg' },
    text: 'We help nonprofits get found and get funded. TOLA Solutions is a 501(c)(3) youth-mentoring organization in Central Florida. We built its home on the web: its story, its programs, volunteer sign-ups and online donations, all in one place.',
    points: ['Website design and build', 'Donations and volunteer sign-ups', 'Programs, blog and story', 'Ready for grants, partners and press'],
    link: { href: 'https://tolasolutions.org', label: 'Visit tolasolutions.org' },
  },
];

// more from the slate (YouTube)
export const SLATE: (Video & { text: string })[] = [
  { id: 'kztjddN3YKk', title: 'Childish', label: 'Music video', text: 'Bstar x Hi_Fii, shot on location across Los Angeles.' },
  { id: 'cwJEbC3WOhI', title: 'The Sour Truth', label: 'Interview series', text: 'An honest interview show with independent artists.' },
  { id: 'ZlmQNDF6uB4', title: 'How To Survive in LA', label: 'TV pilot', text: 'An original television pilot in development.' },
  { id: '2NrwKyWEUqs', title: 'Beeble AI', label: 'Brand endorsement', text: 'A product film for Beeble’s AI relighting tool.' },
  { id: '26jqBzR2NXs', title: 'Green Screen to News Studio', label: 'Virtual production', text: 'A plain green screen becomes a full news set.' },
  { id: 'rvtSQ1Iz4yo', title: 'Tiny Clone', label: 'VFX short', text: 'Comedy built on multi-pass compositing.' },
];

// what we do
export const SERVICES: { t: string; d: string; icon: string }[] = [
  { t: 'Show & podcast launches', d: 'Format, set, cameras, sound and a channel ready to grow.', icon: 'Clapperboard' },
  { t: 'Live streaming & live production', d: 'Multi-camera switching, graphics and streams to every platform.', icon: 'Radio' },
  { t: 'Remote production', d: 'We run your cameras and switching from our LA control room, wherever you are.', icon: 'Globe' },
  { t: 'Music videos & cyphers', d: 'Concept to color for artists and labels.', icon: 'Music' },
  { t: 'Virtual production', d: 'Green screen and live 3D sets, like the Pressers Draft stage.', icon: 'Box' },
  { t: 'Video production', d: 'Brand films, endorsements, interviews and documentary.', icon: 'Video' },
  { t: 'Audio production', d: 'Recording, podcast sound, mixing and mastering.', icon: 'AudioLines' },
  { t: 'Photo production', d: 'Portraits, products, events and campaign stills.', icon: 'Camera' },
  { t: 'Post-production', d: 'Editing, color, motion graphics, 3D and shorts.', icon: 'Wand2' },
  { t: 'Websites & digital footprint', d: 'Sites for brands and nonprofits, built to be found and funded.', icon: 'MonitorSmartphone' },
  { t: 'Fashion, sketch to runway', d: 'Garment design in 3D, lookbook films and the runway show.', icon: 'Shirt' },
  { t: 'Events & activations', d: 'Stages, sound and lighting for shows that happen in the room.', icon: 'Sparkles' },
];

// our own technology (what it does, never how)
export const SUITE: { k: string; t: string; d: string; img: string }[] = [
  { k: 'Remote production', t: 'Your shoot, run from Los Angeles', img: '/shots/previs-switcher.jpg',
    d: 'Anywhere in the world with an internet connection, we help you build the production and then run it from our offices: camera control, live switching, graphics and recording, as if we were in the room.' },
  { k: 'Private cloud & AI', t: 'Everything in-house. Nothing trains on you.', img: '/shots/vaultos-search.jpg',
    d: 'Our own cloud and our own private AI tools for audio, video and photo production, which clients can work in directly. Your footage stays on our servers, and no AI model ever trains on your data.' },
  { k: 'Virtual production', t: 'Any set, on any budget', img: '/shots/previs-subway.jpg',
    d: 'Live green screen keyed into 3D sets with real lens matching and multi-camera switching, so a small stage can become a subway, a newsroom or an arena.' },
  { k: 'Fashion', t: 'From the first sketch to the runway', img: '/shots/ro3d-studio.jpg',
    d: 'Our own 3D garment design and simulation: draft the pattern, sew it, drape it on a 3D body, render it photoreal and print the tech pack. Then we shoot the lookbook film and produce the runway show.' },
];

export const PROCESS: { t: string; d: string }[] = [
  { t: 'Idea & budget', d: 'Tell us the vision and what you can spend. We shape a plan that fits both.' },
  { t: 'Development', d: 'Format, script, look, set design, casting and the schedule.' },
  { t: 'Production', d: 'Crew, cameras, lighting, sound, virtual sets and live switching.' },
  { t: 'Post', d: 'Edit, color, sound, graphics, 3D and the short-form cuts.' },
  { t: 'Launch & run', d: 'The channel, the website, publishing and every episode after.' },
];

// the network we call on, whatever the scale
export const NETWORK: string[] = ['3D printing & custom props', 'Lighting & grip rentals', 'Stage & studio rentals', 'Casting agencies & extras', 'Camera packages', 'Crew for any size of shoot'];

export const GEAR: { t: string; d: string }[] = [
  { t: 'Cinema cameras', d: 'Panasonic GH6 and BGH1 cinema kits with cine lenses, Blackmagic Cinema Camera' },
  { t: 'Live & streaming', d: 'Blackmagic ATEM switching, capture and multiview with ISO recording' },
  { t: 'Monitoring & recording', d: 'Atomos Ninja V 4K monitor-recorders' },
  { t: 'Audio', d: 'Universal Audio Apollo, 32-bit float field recorders, studio and on-camera mics' },
  { t: 'Movement', d: 'Stabilizer vests, 3-axis gimbals' },
  { t: 'Post', d: 'DaVinci Resolve Studio, virtual production and our in-house suite' },
];

export const BTS: { src: string; t: string }[] = [
  { src: '/photos/bts-pressers-stage.jpg', t: 'The Pressers Draft on the virtual production stage' },
  { src: '/photos/bts-vp-stage.jpg', t: 'Green screen cyc, lighting grid and the live feed' },
  { src: '/photos/bts-multiview.jpg', t: 'Multiview switching with ISO recording' },
  { src: '/photos/bts-namm.jpg', t: 'Working the NAMM Show' },
  { src: '/photos/bts-interview.jpg', t: 'An interview shoot on location' },
  { src: '/photos/bts-monitor.jpg', t: 'The keyed shot, live on the monitor' },
  { src: '/photos/bts-edit-suite.jpg', t: 'In the edit suite' },
];
