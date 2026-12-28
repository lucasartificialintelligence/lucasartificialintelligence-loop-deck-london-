// The one react-dom/server function the cut-and-make thumbnails use (no @types/react-dom in this project).
declare module "react-dom/server" {
  export function renderToStaticMarkup(element: import("react").ReactElement): string;
}
