import PartnershipApi from "@/components/icons/PartnershipApi.vue";
import { technologyList } from "@/Data/TechnologyList";
import { IS_PREVIEW_HOST } from "@/utils/previewHost";

export const NEW_NAV_ENABLED = IS_PREVIEW_HOST;

export const PLATFORM_LABEL_KEY = NEW_NAV_ENABLED
  ? "nav.platform"
  : "nav.technology";

const apiServicesItem = {
  url: "/services",
  key: "services",
  icon: PartnershipApi,
};

export const platformList = NEW_NAV_ENABLED
  ? [...technologyList, apiServicesItem]
  : technologyList;
