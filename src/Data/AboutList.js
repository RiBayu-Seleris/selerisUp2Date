// src/data/aboutList.js
// `key` dipakai untuk mencari terjemahan di src/locales (nav.about_items.<key>)
import AboutCompany from "@/components/icons/AboutCompany.vue";
import AboutTeam from "@/components/icons/AboutTeam.vue";
import AboutInnovation from "@/components/icons/AboutInnovation.vue";
import AboutFaq from "@/components/icons/AboutFaq.vue";
import AboutContact from "@/components/icons/AboutContact.vue";
import AboutBlooxia from "@/components/icons/AboutBlooxia.vue";
import ResourceCareer from "@/components/icons/ResourceCareer.vue";
import { NEW_NAV_ENABLED } from "@/Data/NavMenu";

const BLOOXIA_URL = "https://blooxia.ai";

const companyItem = {
  url: "/about/company",
  key: "company",
  name: "Company",
  icon: AboutCompany,
};

const teamItem = {
  url: "/about/teams",
  key: "team",
  name: "Our Team",
  icon: AboutTeam,
};

const innovationItem = {
  url: "/about/innovation",
  key: "innovation",
  name: "Innovations",
  icon: AboutInnovation,
};

const faqItem = {
  url: "/about/frequently-ask-question",
  key: "faq",
  name: "FAQ",
  icon: AboutFaq,
};

const contactItem = {
  url: "/contact",
  key: "contact",
  name: "Contact Us",
  icon: AboutContact,
};

const careerItem = {
  url: "/careers",
  key: "careers",
  icon: ResourceCareer,
};

const blooxiaItem = {
  url: BLOOXIA_URL,
  key: "blooxia",
  icon: AboutBlooxia,
  isExternal: true,
};

export const aboutList = NEW_NAV_ENABLED
  ? [companyItem, teamItem, careerItem, blooxiaItem]
  : [companyItem, teamItem, innovationItem, faqItem, contactItem];
