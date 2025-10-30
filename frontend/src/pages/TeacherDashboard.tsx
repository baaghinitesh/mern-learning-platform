import { useEffect, useState } from 'react';
import { courseService } from '../services/courseService';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const TeacherDashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await courseService.getInstructorCourses();
        if (response.success && response.data) {
          setCourses(response.data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">Teacher Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage your courses</p>
          </div>
          <Button>Create New Course</Button>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600">{courses.length}</div>
              <div className="text-gray-600 mt-2">Total Courses</div>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600">
                {courses.filter(c => c.isPublished).length}
              </div>
              <div className="text-gray-600 mt-2">Published</div>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">
                {courses.reduce((sum, c) => sum + c.enrolledStudents.length, 0)}
              </div>
              <div className="text-gray-600 mt-2">Total Students</div>
            </div>
          </Card>
        </div>

        <h2 className="text-2xl font-bold mb-6">My Courses</h2>
        {loading ? (
          <LoadingSpinner size="lg" />
        ) : courses.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">You haven't created any courses yet</p>
              <Button>Create Your First Course</Button>
            </div>
          </Card>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course._id} hover>
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <h3 className="text-lg font-bold mb-2">{course.title}</h3>
                <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
                  <span>{course.enrolledStudents.length} students</span>
                  <span className={course.isPublished ? 'text-green-600' : 'text-yellow-600'}>
                    {course.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1">Edit</Button>
                  <Button size="sm" variant="outline" className="flex-1">View</Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherDashboard;
