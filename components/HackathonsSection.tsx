import Container from "./Container";
import HackathonCard from "./HackathonCard";
import { hackathons } from "@/data/hackathons";

export default function HackathonsSection() {
  return (
    <section id="hackathons" className="py-16">
      <Container>
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">Experience</p>
          <h2 className="text-2xl font-semibold">Hackathons</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hackathons.map((hackathon, index) => (
            <HackathonCard key={hackathon.slug} hackathon={hackathon} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
