// src/data/companyList.js
// `key` dipakai untuk mencari terjemahan di src/locales (footer.company_items.<key>)
import AboutCompany from "@/components/icons/AboutCompany.vue";
import CompanyTerms from "@/components/icons/CompanyTerms.vue";
import CompanyPrivacy from "@/components/icons/CompanyPrivacy.vue";
import CompanySecurity from "@/components/icons/CompanySecurity.vue";

export const companyList = [
  {
    url: "/about/company",
    key: "about",
    name: "About",
    icon: AboutCompany,
  },
  {
    url: "/term-and-condition",
    key: "terms",
    name: "Terms",
    icon: CompanyTerms,
  },
  {
    url: "/privacy",
    key: "privacy",
    name: "Privacy",
    icon: CompanyPrivacy,
  },
  {
    url: "/security",
    key: "security",
    name: "Security",
    icon: CompanySecurity,
  },
];
