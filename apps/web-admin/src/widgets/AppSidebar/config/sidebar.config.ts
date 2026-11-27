import { LayoutDashboardIcon, UsersIcon, ShieldCheckIcon, KeyRoundIcon } from "@org/ui";
import { SidebarGroup } from "../model/sidebar.types";
import { routeConfig } from "@app/routing";
import { TFunction } from "i18next";

export const sidebarConfig = (t: TFunction): SidebarGroup[] => [
  {
    items: [
      {
        title: t((w) => w.menus.dashboard, { ns: "common" }),
        icon: LayoutDashboardIcon,
        url: routeConfig.dashboard.url,
        permission: routeConfig.dashboard.permission,
      },
    ],
  },
  {
    title: t((w) => w.menus.accessControl, { ns: "common" }),
    items: [
      {
        title: t((w) => w.menus.users, { ns: "common" }),
        icon: UsersIcon,
        url: routeConfig.users.url,
        permission: routeConfig.users.permission,
      },
      {
        title: t((w) => w.menus.roles, { ns: "common" }),
        icon: ShieldCheckIcon,
        url: routeConfig.roles.url,
        permission: routeConfig.roles.permission,
      },
      {
        title: t((w) => w.menus.permissions, { ns: "common" }),
        icon: KeyRoundIcon,
        url: routeConfig.permissions.url,
        permission: routeConfig.permissions.permission,
      },
    ],
  },
];
