import * as React from "react";

export type Route = { page: "home" } | { page: "component"; slug: string; overlay: boolean };

const OVERLAY = "?overlay";

export const HOME_PATH: string = import.meta.env.BASE_URL;

const subscribe = (notify: () => void) => {
  window.addEventListener("popstate", notify);
  return () => window.removeEventListener("popstate", notify);
};

const read = (): string =>
  window.location.pathname + (window.history.state?.overlay === true ? OVERLAY : "");

const parse = (key: string): Route => {
  const overlay = key.endsWith(OVERLAY);
  const path = overlay ? key.slice(0, -OVERLAY.length) : key;
  const slug = /^\/c\/([\w-]+)\/?$/.exec(path.slice(HOME_PATH.length - 1))?.[1];
  return slug ? { page: "component", slug, overlay } : { page: "home" };
};

export const useRoute = (): Route => {
  const key = React.useSyncExternalStore(subscribe, read);
  return React.useMemo(() => parse(key), [key]);
};

export const navigate = (to: string, overlay = false): void => {
  window.history.pushState(overlay ? { overlay: true } : null, "", to);
  window.dispatchEvent(new PopStateEvent("popstate"));
};

export const componentPath = (slug: string): string => `${HOME_PATH}c/${slug}`;

export const isPlainClick = (event: React.MouseEvent): boolean =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
