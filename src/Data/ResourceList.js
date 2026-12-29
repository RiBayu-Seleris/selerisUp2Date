import { computed } from "vue";
import ResourceBlog from "@/components/icons/ResourceBlog.vue";
import ResourceCareer from "@/components/icons/ResourceCareer.vue";
import ResourceCustomerStories from "@/components/icons/ResourceCustomerStories.vue";
import ResourceWorkshop from "@/components/icons/ResourceWorkshop.vue";
import { NEW_NAV_ENABLED } from "@/Data/NavMenu";
import { WORKSHOP_DYNAMIC, WORKSHOP_LIST_PATH } from "@/Data/workshops";
import { sentrisWorkshops } from "@/consumeAPI/workshopsApi";
import { workshopStatus } from "@/utils/workshopStatus";

const blogItem = {
  key: "blogs",
  url: "/blogs",
  icon: ResourceBlog,
  isNew: false,
};

const careerItem = {
  key: "careers",
  url: "/careers",
  icon: ResourceCareer,
  isNew: false,
};

const customerStoriesItem = {
  key: "customerStories",
  icon: ResourceCustomerStories,
  isNew: false,
  isComingSoon: true,
};

export const resourceList = computed(() => {
  const workshops = WORKSHOP_DYNAMIC ? sentrisWorkshops.value || [] : [];
  const workshopItem = {
    key: NEW_NAV_ENABLED ? "events" : "workshops",
    url: WORKSHOP_LIST_PATH,
    activePrefix: "/workshop",
    icon: ResourceWorkshop,
    isNew: workshops.some((item) => workshopStatus(item) === "open"),
  };
  if (NEW_NAV_ENABLED) return [blogItem, customerStoriesItem, workshopItem];
  return [blogItem, careerItem, workshopItem];
});
