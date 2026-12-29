import PartnerGrowth from "@/components/icons/PartnerGrowth.vue";
import PartnerMarketing from "@/components/icons/PartnerMarketing.vue";
import PartnerReferral from "@/components/icons/PartnerReferral.vue";
import PartnerReseller from "@/components/icons/PartnerReseller.vue";
import PartnerSolution from "@/components/icons/PartnerSolution.vue";
import PartnerSupport from "@/components/icons/PartnerSupport.vue";
import PartnershipApi from "@/components/icons/PartnershipApi.vue";
import PartnershipHandshake from "@/components/icons/PartnershipHandshake.vue";
import PartnershipLicense from "@/components/icons/PartnershipLicense.vue";
import { IS_PREVIEW_HOST } from "@/utils/previewHost";

export const PARTNERSHIP_ENABLED = IS_PREVIEW_HOST;

export const PARTNER_REGISTER_URL = "https://selerishub.com/register";

export const PARTNERSHIP_PAGE_PATH = "/kemitraan";

export const PARTNER_PATHS_SECTION_ID = "jalur-kemitraan";

export const LICENSING_SOLUTION_PATH = "/solution/b2b-partnership";

export const apiServicesItem = {
  key: "services",
  url: "/services",
  icon: PartnershipApi,
  isNew: false,
};

export const partnerProgramItem = {
  key: "partnership",
  url: PARTNERSHIP_PAGE_PATH,
  icon: PartnershipHandshake,
  isNew: true,
};

export const partnershipList = [apiServicesItem, partnerProgramItem];

export const partnerPaths = [
  { key: "referral", icon: PartnerReferral },
  { key: "reseller", icon: PartnerReseller },
  { key: "solution", icon: PartnerSolution },
];

export const partnerBenefits = [
  { key: "revenue", icon: PartnerGrowth, isFeatured: true },
  { key: "support", icon: PartnerSupport, isFeatured: false },
  { key: "marketing", icon: PartnerMarketing, isFeatured: false },
];

export const joinSteps = ["register", "onboarding", "partnering"];

export const otherPartnershipOptions = [
  {
    key: "licensing",
    url: LICENSING_SOLUTION_PATH,
    icon: PartnershipLicense,
  },
  { key: "api", url: "/services", icon: PartnershipApi },
];

export const isPartnershipItemActive = (item, path) =>
  path === item.url || path.startsWith(`${item.url}/`);
