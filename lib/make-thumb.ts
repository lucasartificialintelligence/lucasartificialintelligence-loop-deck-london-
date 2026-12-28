/**
 * The first page of a cut-and-make piece as a standalone SVG (28 Dec): the index shows these as light, lazy-loaded
 * images instead of drawing every sheet into one page. Written to public/make/thumbs by scripts/gen-make-thumbs.ts;
 * a test checks they're up to date. Not imported by the app (react-dom/server stays out of the pages).
 */
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { courseOfPrintable, type Printable } from "@/content/printables";
import MakeSheet from "@/components/MakeSheet";

export function thumbSvg(p: Printable): string {
  const ui = courseOfPrintable(p.id) === "es" ? "en" : "es";
  const html = renderToStaticMarkup(createElement(MakeSheet, { p, ui }));
  return html.slice(0, html.indexOf("</svg>") + 6) + "\n";
}
