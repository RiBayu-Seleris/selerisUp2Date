// src/data/aboutList.js
// `key` dipakai untuk mencari terjemahan di src/locales (nav.about_items.<key>)
import AboutCompany from "@/components/icons/AboutCompany.vue";
import AboutTeam from "@/components/icons/AboutTeam.vue";
import AboutInnovation from "@/components/icons/AboutInnovation.vue";
import AboutFaq from "@/components/icons/AboutFaq.vue";
import AboutContact from "@/components/icons/AboutContact.vue";

export const aboutList = [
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
