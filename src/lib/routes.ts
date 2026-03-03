import { HomePage } from "@/components/pages/home.page";
import { ErrorPage } from "@/components/pages/error.page";
import { RootLayoutOutlet } from "@/layouts/root.layout";
import { createHashRouter } from "react-router";
import { CyberProfilesPage } from "@/components/pages/cyber/profiles.page";
import { CyberWriteupsPage } from "@/components/pages/cyber/writeups.page";
import { CyberChallengesPage } from "@/components/pages/cyber/challenges.page";

export const routes = createHashRouter([
  {
    Component: RootLayoutOutlet,
    ErrorBoundary: ErrorPage,
    children: [
      {
        path: "/",
        Component: HomePage,
      },
      {
        path: "/cyber",
        children: [
          {
            path: "profile",
            Component: CyberProfilesPage,
          },
          {
            path: "writeups",
            Component: CyberWriteupsPage,
          },
          {
            path: "challenges",
            Component: CyberChallengesPage,
          },
        ],
      },
    ],
  },
]);
