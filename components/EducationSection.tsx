import Container from "./Container";

export default function EducationSection() {
  return (
    <section id="education" className="py-16">
      <Container>
        <h2 className="text-2xl font-semibold mb-6">Education</h2>

        <div className="grid grid-cols-1 gap-6">
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-5">
            <h3 className="text-lg font-medium">Jaypee University of Engineering and Technology</h3>
            <p className="text-sm text-gray-500">BTech in Electronics and Communication, 2023-2027</p>
            <p className="text-sm text-gray-500">CGPA: 7.46</p>
            <p className="mt-3 text-sm text-gray-600">Led ISF (IETE Students Forum) Technical Group. Focused on emerging technologies and technical excellence.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
