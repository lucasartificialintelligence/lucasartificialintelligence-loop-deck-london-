/**
 * The hack's animated scene, at the top of the hack where nobody can miss it (the owner, 17 Dec: "I can't find that
 * video anymore… hundreds of boxes"). Links to /roleplay/<scene>.
 */
import type { RolePlay } from "@/content/roleplays-types";

const PLACE: Record<string, string> = { restaurant: "🍽️", cafe: "☕", pub: "🍺", home: "🏠", park: "🌳", party: "🎉" };

export default function SceneBanner({ scene, ui }: { scene: RolePlay; ui: "en" | "es" }) {
  const es = ui === "es";
  return (
    <a className="scenebanner" href={`/roleplay/${scene.id}`}>
      <span className="scenebanner-art" aria-hidden="true">
        🎬<small>{PLACE[scene.setting ?? "restaurant"]}</small>
      </span>
      <span className="scenebanner-body">
        <small>{es ? `Escena animada · ${scene.where} · ${scene.minutes} min` : `Animated scene · ${scene.where} · ${scene.minutes} min`}</small>
        <strong>{es ? "Mira y habla: este truco en una escena" : "Watch and speak: this hack in a scene"}</strong>
        <span>{scene.title.replace(/^(En escena|In scene): /, "")}</span>
      </span>
      <span className="scenebanner-go" aria-hidden="true">
        ▶
      </span>
    </a>
  );
}
