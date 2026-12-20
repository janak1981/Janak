import type { PortfolioEntry, PortfolioPage } from "@/lib/content";

/** Saved content with this number already has the menu below. */
export const MENU_VERSION = 3;

const articles: PortfolioEntry[] = [
  {
    title: "पाठ्यक्रम विकास केन्द्रले बुझ्नै नसकेको कर्णाली",
    meta: "16 September 2026",
    description: "Onlinekhabar. In English: The Curriculum Development Center still doesn’t understand Karnali.",
    href: "https://www.onlinekhabar.com/2026/09/2018025/the-curriculum-development-center-still-doesnt-understand-karnali",
  },
  {
    title: "In the aftermath of Nepal’s natural disaster",
    meta: "10 September 2026",
    description: "Christian Daily International",
    href: "https://www.christiandaily.com/news/in-the-aftermath-of-nepal-s-natural-disaster",
  },
  {
    title: "How Beautiful We Were: Postcolonial Reflections on Eco-Colonialism in Nepal’s Tiger Conservation",
    meta: "2026",
    description: "International Journal of Research and Innovation in Social Science, 10(8)",
    href: "https://doi.org/10.47772/IJRISS.2026.100800711",
  },
  {
    title: "Parents and students’ perceptions of homework practices in Nepali school: A narrative inquiry",
    meta: "2022",
    description: "Journal of NELTA Surkhet, 6(2), 16–27",
    href: "",
  },
  {
    title: "Need of educational shift in Nepal: Are we willing to change?",
    meta: "10 December 2021",
    description: "The Himalayan Times",
    href: "https://thehimalayantimes.com/opinion/need-of-educational-shift-in-nepal-are-we-willing-to-change",
  },
  {
    title: "Politics and Post-truth; Where are we heading to?",
    meta: "2019",
    description: "Mid-West Journal of Academic Research, 2(1), 34–40",
    href: "",
  },
];

const literature: PortfolioEntry[] = [
  {
    title: "How Beautiful We Were: Postcolonial Reflection on Eco-Colonialism in Nepal’s Tiger Conservation",
    meta: "April 24–26, 2026",
    description:
      "Paper presented at the International Conference on Interdisciplinary Synergies for a Sustainable Future in the Age of AI and Digital Transformation, Mid-West University, Nepal, and Birla Global University, India.",
    href: "",
  },
  {
    title: "A journey to Diaspora (Parvas ko Yatra)",
    meta: "2014",
    description: "Published by Shalom Community, New Delhi.",
    href: "",
  },
  {
    title: "Nathaniel Hawthorne’s The Scarlet Letter and Its Application in Nepali Society",
    meta: "MA dissertation",
    description: "Tribhuvan University, 90 pages.",
    href: "",
  },
];

const introductionPage: PortfolioPage = {
  id: "introduction",
  slug: "introduction",
  title: "Introduction",
  navLabel: "Introduction",
  eyebrow: "",
  description: "Educator, researcher and writer in Surkhet, Karnali, Nepal.",
  kind: "prose",
  inMenu: true,
  entries: [],
};

const literaturePage: PortfolioPage = {
  id: "literature",
  slug: "literature",
  title: "Literature",
  navLabel: "Literature",
  eyebrow: "",
  description: "Literary writing, research, and criticism.",
  kind: "cards",
  inMenu: true,
  entries: literature,
};

const menuOrder = ["introduction", "writing", "literature", "books"];

/** The CV comes last, next to Contact. */
function orderMenu(pages: PortfolioPage[]) {
  const place = (page: PortfolioPage) => {
    if (page.id === "cv") return menuOrder.length + 1;
    const index = menuOrder.indexOf(page.id);
    return index < 0 ? menuOrder.length : index;
  };
  return [...pages].sort((a, b) => place(a) - place(b));
}

/** Moves pages saved under the earlier menu to the current one. Runs until the first save. */
export function updateMenu(saved: PortfolioPage[], savedVersion?: number): PortfolioPage[] {
  // Version 2 differs only in where the CV sits.
  if (savedVersion === 2) return orderMenu(saved);
  const free = (slug: string, id: string) => !saved.some((page) => page.slug === slug && page.id !== id);
  const pages = saved.map((page): PortfolioPage => {
    if (page.id === "experience") return { ...page, inMenu: false };
    if (page.id === "writing" && free("articles", page.id)) {
      return {
        ...page,
        slug: "articles",
        title: "Articles",
        navLabel: "Articles",
        description: "Journal articles and opinion writing.",
        inMenu: true,
        entries: page.entries.length ? page.entries : articles,
      };
    }
    if (page.id === "books" && free("reading", page.id)) {
      return { ...page, slug: "reading", title: "Reading", navLabel: "Reading", inMenu: true };
    }
    return page;
  });
  for (const page of [introductionPage, literaturePage]) {
    if (!pages.some((item) => item.id === page.id || item.slug === page.slug)) pages.push(page);
  }
  return orderMenu(pages);
}
