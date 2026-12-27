import { AlertHost } from "@calumet/elise-alerts";
import { I18nProvider } from "@calumet/elise-i18n";
import { Toaster } from "@calumet/elise-toasts";

import { i18nConfig } from "./config";
import { messages } from "./i18n";
import { Showcase } from "./pages/Showcase";
import { useRoute } from "./router";

const App = () => {
  const route = useRoute();
  return (
    <I18nProvider
      defaultLocale={i18nConfig.defaultLocale}
      fallbackLocale={i18nConfig.fallbackLocale}
      messages={messages}
    >
      <Showcase route={route} />
      <Toaster />
      <AlertHost />
    </I18nProvider>
  );
};

export default App;
