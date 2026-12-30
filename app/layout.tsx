import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "@fontsource/noto-sans-oriya/oriya-600.css";
import "@fontsource/noto-sans-devanagari/devanagari-600.css";
import "./style.css";
import Experience from "../components/Experience";
import "./extras.css";
import "./projects.css";
import Header from "../components/Header";
export const metadata = {
  title: "Santosh Kumar Paital • AI/ML & Software Engineer",
  description:
    "Explore my projects in applied AI, computer vision and machine learning, and experiment with an interactive AI lab.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Experience>
          <Header />
          {children}
        </Experience>
      </body>
    </html>
  );
}
