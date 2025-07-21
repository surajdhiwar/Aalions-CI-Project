
import { notFound } from "next/navigation";
import { courses } from "~/app/_components/joc-home-page/courses"; 
import Navigation from "~/app/_components/Navigation";
import Footer from "~/app/_components/Footer";
import Link from "next/link";
type Props = {
  params: { id: string };
};

const CourseDetailPage = ({ params }: Props) => {
  const course = courses.find((c) => c.id === Number(params.id));

  if (!course) return notFound();

  return (
<>
    <Navigation />
    <section className="py-16 px-6 max-w-4xl mx-auto">
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-64 object-cover rounded-2xl mb-8"
      />
      <h1 className="text-4xl font-bold text-blue-900 mb-4">{course.title}</h1>
      <p className="text-lg text-gray-800 mb-6">{course.description}</p>
      <p className="text-gray-600 italic mb-6">{course.details}</p>

      <ul className="list-disc list-inside text-gray-700 mb-6">
        {course.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <div className="flex items-center gap-6 mb-6">
        <span className="text-sm font-medium text-gray-600">Duration: {course.duration}</span>
        <span className="text-sm font-medium text-yellow-600">Rating: {course.rating}★</span>
        <span className="text-sm font-medium text-gray-600">Students: {course.students}</span>
      </div>

      <div className="text-2xl font-bold text-blue-700 mb-4">{course.price}</div>
         <Link href="/enrollment">
      <button className="bg-blue-700 hover:bg-blue-900 text-white rounded-full px-8 py-3 font-semibold shadow hover:scale-105 transition">
        Enroll Now
      </button>
      </Link>
    </section>
    <Footer />
</>
  );
};

export default CourseDetailPage;
