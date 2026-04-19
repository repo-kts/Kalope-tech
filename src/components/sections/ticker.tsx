import { Marquee } from "@/components/ui/marquee";

export function Ticker() {
  return (
    <section className="overflow-hidden border-b border-line bg-surface py-10">
      <Marquee
        items={[
          "Web Development",
          "Mobile Apps",
          "UI / UX Design",
          "API Integration",
          "Cloud & DevOps",
          "AI Solutions",
        ]}
      />
    </section>
  );
}
