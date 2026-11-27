import "./theme/theme.css";
import "./i18n/config/config";

import { Toaster } from "@org/ui";
import { StrictMode } from "react";

import { SessionProvider } from "./providers/session-provider";
import { SettingsProvider } from "./providers/settings-provider";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "./routing";
import { AppDataGridConfigProvider } from "@shared/lib/data-grid";

export const App = () => {
  return (
    <StrictMode>
      <SettingsProvider>
        <SessionProvider>
          <AppDataGridConfigProvider>
            <RouterProvider router={router} />
            <Toaster position={"top-center"} />
          </AppDataGridConfigProvider>
        </SessionProvider>
      </SettingsProvider>
    </StrictMode>
  );
};
