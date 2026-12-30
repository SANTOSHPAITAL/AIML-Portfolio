import { sitePath } from "../lib/sitePath";
const names: Record<string, string> = {
  vision: "Computer vision",
  python: "Python",
  redis: "Redis",
  postgresql: "PostgreSQL",
  streamlit: "Streamlit",
  plotly: "Plotly",
  pytest: "pytest",
  scikitlearn: "scikit-learn",
  java: "Java",
  tensorflow: "TensorFlow",
  pytorch: "PyTorch",
  react: "React",
  typescript: "TypeScript",
  nextjs: "Next.js",
  git: "Git",
  numpy: "NumPy",
  pandas: "pandas",
  opencv: "OpenCV",
  docker: "Docker",
  fastapi: "FastAPI",
};
export const toolkit = [
  "python",
  "java",
  "tensorflow",
  "pytorch",
  "postgresql",
  "docker",
  "git",
];
export default function Tools({
  items,
  label = "Tools",
}: {
  items: string[];
  label?: string;
}) {
  if (!items.length) return null;
  return (
    <div className="tools">
      {label && <small>{label}</small>}
      {items.map((id) => (
        <span key={id}>
          <img src={sitePath("/tools/" + id + ".svg")} width={28} height={28} alt="" />
          {names[id]}
        </span>
      ))}
    </div>
  );
}
