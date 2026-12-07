/**
 * The team, as shown on `/about-us/team` (see `TeamPage`). Each person
 * has a finished trading card from the studio's designer, in their own
 * Pokémon-, Magic- or Yu-Gi-Oh!-style frame:
 *
 *   card — the card front
 *   back — the back it flips to: the back for its frame style. Pokémon
 *          cards alternate between the two Pokémon backs.
 *
 * Both live in public/assets/img/team/. Paths are written out in full, not
 * built from the slug, so the build's broken-reference check
 * (scripts/check-built-site.mjs) can see and verify each one.
 *
 * The card art already carries each person's name, title and bio. The text
 * fields here feed the caption under the card and the image's alt text, so
 * keep them in step with the art when a card changes.
 *
 * Ported from the sandbox's `/studio-bios-designed` page.
 */

// Teams, in the order the page lists them.
export const TEAMS = [
  { slug: 'studio', label: 'Studio' },
  { slug: 'usb', label: 'Universal Serial Blade' },
  { slug: 'last-light', label: 'Last Light' },
  { slug: 'bbcu', label: 'Big Boss Cleanup' },
]

export const team = [
  {
    slug: "terry-teng",
    card: "/assets/img/team/terry-teng.webp",
    name: "Terry Teng",
    role: "Founder & CEO",
    team: "studio",
    style: "magic",
    back: "/assets/img/team/back-magic.webp",
    bio: "With over 13 years in tech and gaming, Terry has made it his mission to change the culture and landscape of the current video game industry. Previous work experience at Google, Meta/Facebook, Riot Games, Xsolla, etc.",
  },
  {
    slug: "ana-helena-vieira",
    card: "/assets/img/team/ana-helena-vieira.webp",
    name: "Ana Helena Vieira (Intern)",
    role: "Developer",
    team: "usb",
    style: "pokemon",
    back: "/assets/img/team/back-pokemon-1.webp",
    bio: "Someone that fixes bugs",
  },
  {
    slug: "george-wang",
    card: "/assets/img/team/george-wang.webp",
    name: "George Wang",
    role: "BBCU Game Dev",
    team: "bbcu",
    style: "magic",
    back: "/assets/img/team/back-magic.webp",
    bio: "",
  },
  {
    slug: "sophia-jones",
    card: "/assets/img/team/sophia-jones.webp",
    name: "Sophia Jones",
    role: "BBCU Game Dev",
    team: "bbcu",
    style: "magic",
    back: "/assets/img/team/back-magic.webp",
    bio: "",
  },
  {
    slug: "keolani",
    card: "/assets/img/team/keolani.webp",
    name: "Keolani",
    role: "2D Artist",
    team: "usb",
    style: "pokemon",
    back: "/assets/img/team/back-pokemon-2.webp",
    bio: "2D artist and general visuals.",
  },
  {
    slug: "pride",
    card: "/assets/img/team/pride.webp",
    name: "Pride",
    role: "2D and 3D Artist",
    team: "usb",
    style: "pokemon",
    back: "/assets/img/team/back-pokemon-1.webp",
    bio: "Long time game designer, both tabletop and digital. Loves classic games and old-school vibes.",
  },
  {
    slug: "justin-n",
    card: "/assets/img/team/justin-n.webp",
    name: "Justin N",
    role: "Art Lead / 3D Lead",
    team: "bbcu",
    style: "magic",
    back: "/assets/img/team/back-magic.webp",
    bio: "3D Artist with over 10 years of experience in the games and film industry with a focus on building fascinating and unique environments.",
  },
  {
    slug: "hailey-h",
    card: "/assets/img/team/hailey-h.webp",
    name: "Hailey H",
    role: "Art director / Lead concept artist",
    team: "usb",
    style: "pokemon",
    back: "/assets/img/team/back-pokemon-2.webp",
    bio: "2D and general visuals.",
  },
  {
    slug: "ian-r",
    card: "/assets/img/team/ian-r.webp",
    name: "Ian R",
    role: "Audio Designer",
    team: "bbcu",
    style: "pokemon",
    back: "/assets/img/team/back-pokemon-1.webp",
    bio: "Music and audio professional based in San Francisco, California whose compositions and arrangements for film, installation, and stage have been performed throughout the United States and Europe. As an emerging game audio professional, Ian's music and audio design have also been featured on several new indie projects. Ian holds a Master of Music in Technology and Applied Composition from the San Francisco Conservatory of Music and enjoys singing dumb songs to his cat.",
  },
  {
    slug: "katie-l",
    card: "/assets/img/team/katie-l.webp",
    name: "Katie L",
    role: "Graphic Design and UI/UX Intern",
    team: "studio",
    style: "pokemon",
    back: "/assets/img/team/back-pokemon-2.webp",
    bio: "Graphic design and UI/UX intern. Social media.",
  },
  {
    slug: "lindsay-w",
    card: "/assets/img/team/lindsay-w.webp",
    name: "Lindsay W",
    role: "2D Artist and Animator",
    team: "usb",
    style: "pokemon",
    back: "/assets/img/team/back-pokemon-1.webp",
    bio: "2D animator and artist.",
  },
  {
    slug: "rhianna",
    card: "/assets/img/team/rhianna.webp",
    name: "Rhianna",
    role: "Game Development and Design",
    team: "usb",
    style: "pokemon",
    back: "/assets/img/team/back-pokemon-2.webp",
    bio: "Game development and design. General visuals.",
  },
  {
    slug: "liz-polilli",
    card: "/assets/img/team/liz-polilli.webp",
    name: "Liz Polilli",
    role: "2D Artist",
    team: "usb",
    style: "pokemon",
    back: "/assets/img/team/back-pokemon-1.webp",
    bio: "2D artist and general visuals.",
  },
  {
    slug: "ryan-folk",
    card: "/assets/img/team/ryan-folk.webp",
    name: "Ryan Folk",
    role: "Level Designer",
    team: "usb",
    style: "yugioh",
    back: "/assets/img/team/back-yugioh.webp",
    bio: "[Level/Design] All Digital Assets on the field can be manipulated and placed by this card. Using this effect in the Opponent's Standby Phase adds 1500 ATK and DEF Points to every monster on the player's side of the field.",
  },
  {
    slug: "marcus-gordon",
    card: "/assets/img/team/marcus-gordon.webp",
    name: "Marcus Gordon",
    role: "General Artist",
    team: "last-light",
    style: "pokemon",
    back: "/assets/img/team/back-pokemon-2.webp",
    bio: "Graduate from the University of Southern California (USC) Computer Science Games Major; a world-leading joint program between the Viterbi School of Engineering and the School of Cinematic Arts. Over 12 years of experience in a variety of fields of game design including 3D artist, programmer, and musical composer. Achieved rare honor of supporting two Senior Capstone Game Design projects as a Freshman. Competitively selected for both USC's National Honors Society and the initial student group for a new joint Microsoft Games and USC Computer Science Games development program.",
  },
  {
    slug: "matthew-pablo",
    card: "/assets/img/team/matthew-pablo.webp",
    name: "Matthew Pablo",
    role: "Audio Designer",
    team: "usb",
    style: "pokemon",
    back: "/assets/img/team/back-pokemon-1.webp",
    bio: "An industry audio leader with over 14 years of experience in games, music, and entertainment, Matthew has led audio alongside legendary game designer Warren Spector and created music and sound for Disney, Pokémon, Marvel, AMC, and collaborated with artists such as deadmau5. A Berklee College of Music graduate, his work spans audio direction, sound design, composition, technical audio, music supervision, and music production.",
  },
  {
    slug: "desiree-ott",
    card: "/assets/img/team/desiree-ott.webp",
    name: "Desiree Ott (Intern)",
    role: "Game Design Intern",
    team: "studio",
    style: "magic",
    back: "/assets/img/team/back-magic.webp",
    bio: "Game Design student, former competitive esports player, and current Game Design Intern.\n\nRemove three Iteration counters: Untap all Designers you control. They gain “The players will figure it out” until end of turn.",
  },
  {
    slug: "ashlee-w",
    card: "/assets/img/team/ashlee-w.webp",
    name: "Ashlee W",
    role: "Graphic Design Intern",
    team: "studio",
    style: "magic",
    back: "/assets/img/team/back-magic.webp",
    bio: "Graphic design intern from Houston, Texas. Undergrad student at UHCL.",
  },
  {
    slug: "ryan-kenfield",
    card: "/assets/img/team/ryan-kenfield.webp",
    name: "Ryan Kenfield",
    role: "Game Designer",
    team: "last-light",
    style: "magic",
    back: "/assets/img/team/back-magic.webp",
    bio: "Technical Designer with 5+ years in game development. Ryan has worked with companies like Disney Imagineering and Formula 1 creating games and interactives for their parks. Has created shows for Adult Swim Smalls and is always working on his own animated sitcom. Fun fact Ryan also is a Cannes award winning actor.",
  },
  {
    slug: "kit-hannay",
    card: "/assets/img/team/kit-hannay.webp",
    name: "Kit Hannay",
    role: "2D Artist",
    team: "last-light",
    style: "pokemon",
    back: "/assets/img/team/back-pokemon-2.webp",
    bio: "Kit is a comic artist, illustrator, and solo game developer from upstate NY. When she's not doodling, she can be found in a dark corner curled up with a book.",
  },
]

// People grouped into `TEAMS` order: [{ slug, label, people }], skipping
// empty teams.
export function getTeamsWithPeople(people = team) {
  return TEAMS.map((t) => ({ ...t, people: people.filter((p) => p.team === t.slug) })).filter(
    (t) => t.people.length,
  )
}
