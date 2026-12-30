import { sitePath } from "../lib/sitePath";
import { existsSync } from "node:fs";
import path from "node:path";
export default function Portrait() {
  const photo = ["jpg", "jpeg", "png", "webp"]
    .map((ext) => "portrait." + ext)
    .find((file) => existsSync(path.join(process.cwd(), "public", file)));
  return (
    <figure className="portrait">
      <div className="portraitFrame">
        <img
          src={sitePath(photo ? "/" + photo : "/avatar.webp")}
          alt={photo ? "Santosh Kumar Paital" : "Illustrated avatar of Santosh"}
          className={photo ? "photo" : ""}
        />
      </div>
      <figcaption>Santosh Kumar Paital</figcaption>
    </figure>
  );
}
