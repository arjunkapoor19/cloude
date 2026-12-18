import { resume } from "./Answer";
import { Icon } from "./Icon";

export default function ResumeLink() {
  return (
    <a className="resume" href={resume} target="_blank" rel="noreferrer"><Icon name="file" />Résumé</a>
  );
}
