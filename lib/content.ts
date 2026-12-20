import { cvEntries } from "@/lib/cv";
import { MENU_VERSION, updateMenu } from "@/lib/menu-pages";
import { completeDesign, defaultDesign, type SiteDesign } from "@/lib/design";

export type PortfolioEntry = {
  /** Heading this entry sits under. Blank continues the section above. Used on the CV. */
  section?: string;
  title: string;
  meta: string;
  description: string;
  href: string;
};

export type PortfolioPage = {
  id: string;
  slug: string;
  title: string;
  navLabel: string;
  eyebrow: string;
  description: string;
  kind: "timeline" | "cards" | "prose" | "links";
  /** Whether the site menu lists the page. When unset, it does once the page has an entry. */
  inMenu?: boolean;
  entries: PortfolioEntry[];
};

export type PortfolioSettings = {
  name: string;
  role: string;
  location: string;
  email: string;
  introduction: string;
  about: string;
  initials: string;
  availability: string;
  social: { label: string; href: string }[];
};

export type StatementNote = { phrase: string; text: string };

export type PortfolioHome = {
  headline: string;
  tagline: string;
  portraitUrl: string;
  /** Phrases in [square brackets] become selectable and open their note. */
  statement: string;
  notes: StatementNote[];
  researchHeading: string;
  researchText: string;
  /** Comma-separated. */
  researchThemes: string;
  experienceHeading: string;
  aboutHeading: string;
  contactHeading: string;
};

export type PortfolioContent = {
  settings: PortfolioSettings;
  pages: PortfolioPage[];
  home?: PortfolioHome;
  design?: SiteDesign;
  menuVersion?: number;
};

export type CompletePortfolioContent = PortfolioContent & { home: PortfolioHome; design: SiteDesign };

const starterHome: PortfolioHome = {
  headline: "Ideas deserve room to grow.",
  tagline: "Educator, researcher and writer in Surkhet, Karnali, Nepal.",
  portraitUrl: "",
  statement:
    "My work crosses [English literature], [STEAM education] and theology. I train [schoolteachers] and [church leaders], and I study how [Nepali churches] interpret the Bible.",
  notes: [
    {
      phrase: "English literature",
      text: "I studied it at Tribhuvan University (BA) and Kathmandu University (MA). I’m interested in how literature and interpretation shape people’s worldviews and influence communities.",
    },
    {
      phrase: "STEAM education",
      text: "My M.Ed. is from Kathmandu University. It feeds my interest in competency-based education, where learners apply what they know.",
    },
    {
      phrase: "schoolteachers",
      text: "I enjoy training schoolteachers. Meaningful education can equip people to think critically, engage with their contexts and contribute to society.",
    },
    {
      phrase: "church leaders",
      text: "I have a leadership role in theological education with Veritas Nepal. I studied Mission Studies at Union Biblical Seminary in Pune, India, and I mentor leaders in other organizations.",
    },
    {
      phrase: "Nepali churches",
      text: "My PhD research at Mid-West University looks at the cultural, linguistic, social and theological contexts that shape how churches understand biblical literature.",
    },
  ],
  researchHeading: "What makes biblical literature hard to interpret in Nepali churches?",
  researchText:
    "This is the question behind my PhD at Mid-West University, Nepal. I look at the hermeneutical challenges churches face in understanding biblical literature, and at the contexts that shape how it is read and applied in church life.",
  researchThemes: "Cultural, Linguistic, Social, Theological",
  experienceHeading: "Experience in Nepal and India",
  aboutHeading: "Teaching should leave people able to do something",
  contactHeading: "Let’s start a conversation",
};

export const starterContent: CompletePortfolioContent = {
  menuVersion: MENU_VERSION,
  home: starterHome,
  design: defaultDesign,
  settings: {
    name: "Janak BC",
    role: "Educator · Researcher · Writer",
    location: "Birendranagar-10, Surkhet, Karnali",
    email: "janakbc@gmail.com",
    introduction:
      "Janak BC is an educator, theological educator, researcher, and organizational leader whose work spans English literature, STEAM education, theological studies, mission, and community development.",
    about:
      "Janak BC is passionate about education that equips people with practical skills, critical thinking, and the ability to apply knowledge meaningfully in their contexts.",
    initials: "J",
    availability: "Open to thoughtful conversations",
    social: [],
  },
  pages: updateMenu([
    {
      id: "experience",
      slug: "experience",
      title: "Experience",
      navLabel: "Experience",
      eyebrow: "The work",
      description: "A record of roles, collaborations, and work in progress.",
      kind: "timeline",
      entries: [
        {
          title: "Veritas Nepal",
          meta: "Nepal, now",
          description: "Leadership role in theological education, developing learning opportunities in Nepal.",
          href: "",
        },
        {
          title: "Friends Nepal",
          meta: "Nepal",
          description: "Community Health Evangelism programme, using community-based approaches to holistic development.",
          href: "",
        },
        {
          title: "International Nepal Fellowship",
          meta: "India, 2012–2016",
          description: "Work among Nepali migrant communities in India.",
          href: "",
        },
        {
          title: "Literacy International",
          meta: "Odisha, India",
          description: "Kui-language typing for a literacy primer.",
          href: "",
        },
      ],
    },
    {
      id: "writing",
      slug: "writing",
      title: "Writing & research",
      navLabel: "Writing",
      eyebrow: "The ideas",
      description: "Research, publications, essays, and notes worth sharing.",
      kind: "cards",
      entries: [],
    },
    {
      id: "books",
      slug: "books",
      title: "Bookshelf",
      navLabel: "Books",
      eyebrow: "The reading",
      description: "Books that have stayed with me, and what they made me think.",
      kind: "cards",
      entries: [],
    },
    {
      id: "media",
      slug: "media",
      title: "In the media",
      navLabel: "Media",
      eyebrow: "The conversation",
      description: "Interviews, talks, lectures, and other public conversations.",
      kind: "links",
      entries: [],
    },
    {
      id: "cv",
      slug: "cv",
      title: "Curriculum vitae",
      navLabel: "CV",
      eyebrow: "The details",
      description: "Education, appointments, research interests, and selected work.",
      kind: "timeline",
      entries: cvEntries,
    },
  ]),
};

// Instructions that earlier versions saved as if they were real entries.
// They were written for the site owner and must never be shown to visitors.
const placeholderDescriptions = new Set([
  "Use the portfolio editor to add positions, dates, and a short note about each role.",
  "Add articles, working papers, conference contributions, or essays here.",
  "Share a recommendation, a reading list, or a few words about a book.",
  "Add a link to a lecture, interview, podcast, or media appearance.",
  "Add education, appointments, awards, and selected publications—or link to a downloadable CV.",
]);

function completeHome(home: unknown): PortfolioHome {
  if (!home || typeof home !== "object") return starterHome;
  const saved = home as Partial<PortfolioHome>;
  const text = (key: Exclude<keyof PortfolioHome, "notes">) =>
    typeof saved[key] === "string" ? saved[key] : starterHome[key];
  return {
    headline: text("headline"),
    tagline: text("tagline"),
    portraitUrl: text("portraitUrl"),
    statement: text("statement"),
    notes: Array.isArray(saved.notes)
      ? saved.notes.filter((note) => typeof note?.phrase === "string" && typeof note?.text === "string")
      : starterHome.notes,
    researchHeading: text("researchHeading"),
    researchText: text("researchText"),
    researchThemes: text("researchThemes"),
    experienceHeading: text("experienceHeading"),
    aboutHeading: text("aboutHeading"),
    contactHeading: text("contactHeading"),
  };
}

// The education-only list the CV page started with. Saved content that still
// holds it gets the full CV; a CV that has been edited is left alone.
const shortCvTitles = ["PhD", "Mission Studies", "M.Ed. in STEAM Education", "MA in English Literature", "BA in English Literature"];

function isShortCv(entries: PortfolioEntry[]) {
  return entries.length === shortCvTitles.length && entries.every((entry, index) => entry.title === shortCvTitles[index]);
}

/** Fills in anything saved content predates, and drops leftover placeholders. */
export function completeContent(content: PortfolioContent): CompletePortfolioContent {
  const pages = content.pages.map((page) => {
    if (page.id === "cv" && isShortCv(page.entries)) return { ...page, entries: cvEntries };
    const entries = page.entries.filter((entry) => !placeholderDescriptions.has(entry.description));
    if (entries.length === page.entries.length) return page;
    const starter = starterContent.pages.find((item) => item.id === page.id);
    return { ...page, entries: entries.length ? entries : starter?.entries ?? [] };
  });
  return {
    ...content,
    menuVersion: MENU_VERSION,
    home: completeHome(content.home),
    design: completeDesign(content.design),
    pages: content.menuVersion === MENU_VERSION ? pages : updateMenu(pages, content.menuVersion),
  };
}

export function isPortfolioContent(value: unknown): value is PortfolioContent {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<PortfolioContent>;
  return (
    !!candidate.settings &&
    typeof candidate.settings.name === "string" &&
    typeof candidate.settings.role === "string" &&
    typeof candidate.settings.location === "string" &&
    typeof candidate.settings.email === "string" &&
    typeof candidate.settings.introduction === "string" &&
    typeof candidate.settings.about === "string" &&
    typeof candidate.settings.initials === "string" &&
    typeof candidate.settings.availability === "string" &&
    Array.isArray(candidate.settings.social) &&
    candidate.settings.social.every(
      (item) => typeof item.label === "string" && typeof item.href === "string",
    ) &&
    Array.isArray(candidate.pages) &&
    candidate.pages.every(
      (page) =>
        typeof page.slug === "string" &&
        typeof page.title === "string" &&
        typeof page.id === "string" &&
        typeof page.navLabel === "string" &&
        typeof page.eyebrow === "string" &&
        typeof page.description === "string" &&
        ["timeline", "cards", "prose", "links"].includes(page.kind) &&
        Array.isArray(page.entries) &&
        page.entries.every(
          (entry) =>
            (entry.section === undefined || typeof entry.section === "string") &&
            typeof entry.title === "string" &&
            typeof entry.meta === "string" &&
            typeof entry.description === "string" &&
            typeof entry.href === "string",
        ),
    )
  );
}

export function normalizeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
