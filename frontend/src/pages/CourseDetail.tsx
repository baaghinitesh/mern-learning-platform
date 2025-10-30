import { useParams } from 'react-router-dom';
import { useCourse } from '../hooks/useCourses';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Button from '../components/ui/Button';
import { formatCurrency } from '../utils/helpers';

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { course, loading } = useCourse(id!);

  if (loading) return <LoadingSpinner fullScreen />;
  if (!course) return <div className="text-center py-20">Course not found</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-700 to-secondary-700 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
          <p className="text-xl mb-6">{course.description}</p>
          <div className="flex items-center space-x-4">
            <span className="text-3xl font-bold">{formatCurrency(course.price)}</span>
            <Button variant="secondary">Enroll Now</Button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4">What you'll learn</h2>
              <ul className="space-y-2">
                {course.whatYouWillLearn.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
          
          <div>
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h3 className="text-xl font-bold mb-4">Course Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Level:</span>
                  <span className="font-semibold">{course.level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-semibold">{course.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Students:</span>
                  <span className="font-semibold">{course.enrolledStudents.length}</span>
                </div>
              </div>
              <Button className="mt-6" fullWidth>Enroll Now</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
