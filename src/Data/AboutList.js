// src/data/aboutList.js
// `key` dipakai untuk mencari terjemahan di src/locales (nav.about_items.<key>)
import AboutCompany from "@/components/icons/AboutCompany.vue";
import AboutTeam from "@/components/icons/AboutTeam.vue";
import AboutInnovation from "@/components/icons/AboutInnovation.vue";
import AboutFaq from "@/components/icons/AboutFaq.vue";
import AboutContact from "@/components/icons/AboutContact.vue";
import AboutBlooxia from "@/components/icons/AboutBlooxia.vue";
import PartnershipHandshake from "@/components/icons/PartnershipHandshake.vue";
import ResourceCareer from "@/components/icons/ResourceCareer.vue";
import { NEW_NAV_ENABLED } from "@/Data/NavMenu";
import {
  PARTNERSHIP_ENABLED,
  PARTNERSHIP_PAGE_PATH,
} from "@/Data/PartnershipList";

const BLOOXIA_URL = "https://blooxia.ai";

const companyItems = [
  {
    url: "/about/company",
    key: "company",
    name: "Company",
    icon: AboutCompany,
  },
  {
    url: "/about/teams",
    key: "team",
    name: "Our Team",
    icon: AboutTeam,
  },
  {
    url: "/about/innovation",
    key: "innovation",
    name: "Innovations",
    icon: AboutInnovation,
  },
];

const helpItems = [
  {
    url: "/about/frequently-ask-question",
    key: "faq",
    name: "FAQ",
    icon: AboutFaq,
  },
  {
    url: "/contact",
    key: "contact",
    name: "Contact Us",
    icon: AboutContact,
  },
];

const blooxiaItem = {
  url: BLOOXIA_URL,
  key: "blooxia",
  icon: AboutBlooxia,
  isExternal: true,
};

const partnershipItem = {
  url: PARTNERSHIP_PAGE_PATH,
  key: "partnership",
  icon: PartnershipHandshake,
};

const careerItem = {
  url: "/careers",
  key: "careers",
  icon: ResourceCareer,
};

const newNavItems = [
  blooxiaItem,
  ...(PARTNERSHIP_ENABLED ? [partnershipItem] : []),
  careerItem,
];

export const aboutList = NEW_NAV_ENABLED
  ? [...companyItems, ...newNavItems, ...helpItems]
  : [...companyItems, ...helpItems];
