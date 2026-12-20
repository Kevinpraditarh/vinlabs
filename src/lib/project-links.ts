export interface ProjectExternalLink {
  label: string;
  href: string;
  kind: "playstore" | "appstore" | "web";
}

export interface ProjectLinkMeta {
  isPrivateOnly?: boolean;
  links: ProjectExternalLink[];
}

export const PROJECT_LINKS_BY_SLUG: Record<string, ProjectLinkMeta> = {
  "simrs-rumah-sakit-mata-undaan": {
    isPrivateOnly: true,
    links: [],
  },
  "bersamamu-hospital-customer-app": {
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.rsmataundaan.rsmueyecare_v2&hl=id",
        kind: "playstore",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/id/app/bersamamu/id6451918321",
        kind: "appstore",
      },
    ],
  },
  "evohris-web-rsmu": {
    isPrivateOnly: true,
    links: [],
  },
  "esdm-rsmu-hris-employee-app": {
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/id/app/e-sdmmu/id6472558613",
        kind: "appstore",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.evotek.evoabsensirsmu&hl=en",
        kind: "playstore",
      },
    ],
  },
  "mini-erp-sales-management-bgtech": {
    links: [
      {
        label: "Web Portal",
        href: "https://mobile.bgtech.id/",
        kind: "web",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.bgtech.bgtecch_app&hl=en",
        kind: "playstore",
      },
    ],
  },
  "mobile-e-office-onfarm-ptpn1": {
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.ptpn1.nadine&hl=id",
        kind: "playstore",
      },
    ],
  },
};
