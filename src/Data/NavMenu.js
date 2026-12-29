import AboutContact from "@/components/icons/AboutContact.vue";
import AboutInnovation from "@/components/icons/AboutInnovation.vue";
import PartnershipLicense from "@/components/icons/PartnershipLicense.vue";
import {
  LICENSING_SOLUTION_PATH,
  PARTNERSHIP_ENABLED,
  apiServicesItem,
  partnerProgramItem,
  partnershipList,
} from "@/Data/PartnershipList";
import { SolutionLists } from "@/Data/SolutionLists";
import { technologyList } from "@/Data/TechnologyList";
import { IS_PREVIEW_HOST } from "@/utils/previewHost";

export const NEW_NAV_ENABLED = IS_PREVIEW_HOST;

export const PLATFORM_LABEL_KEY = NEW_NAV_ENABLED
  ? "nav.platform"
  : "nav.technology";

const innovationItem = {
  url: "/about/innovation",
  key: "innovation",
  icon: AboutInnovation,
};

export const platformList = NEW_NAV_ENABLED
  ? [...technologyList, innovationItem]
  : technologyList;

export const solutionMenuList = NEW_NAV_ENABLED
  ? SolutionLists.filter((solution) => solution.url !== LICENSING_SOLUTION_PATH)
  : SolutionLists;

const licensingItem = {
  key: "licensing",
  url: LICENSING_SOLUTION_PATH,
  icon: PartnershipLicense,
  isNew: false,
};

const contactItem = {
  key: "contact",
  url: "/contact",
  icon: AboutContact,
  isNew: false,
};

export const PARTNERSHIP_MENU_ENABLED = NEW_NAV_ENABLED || PARTNERSHIP_ENABLED;

export const partnershipMenuList = NEW_NAV_ENABLED
  ? [
      apiServicesItem,
      licensingItem,
      ...(PARTNERSHIP_ENABLED ? [partnerProgramItem] : []),
      contactItem,
    ]
  : partnershipList;
