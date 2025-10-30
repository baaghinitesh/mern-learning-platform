import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { enrollmentService } from '../services/enrollmentService';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        const response = await enrollmentService.getMyEnrollments();
        if (response.success && response.data) {
          setEnrollments(response.data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchEnrollments();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Welcome, {user?.name}!</h1>
          <p className="text-gray-600 mt-2">Continue your learning journey</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600">{enrollments.length}</div>
              <div className="text-gray-600 mt-2">Enrolled Courses</div>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600">
                {enrollments.filter(e => e.status === 'completed').length}
              </div>
              <div className="text-gray-600 mt-2">Completed</div>
            </div>
          </Card>
        </div>

        <h2 className="text-2xl font-bold mb-6">My Courses</h2>
        {loading ? (
          <LoadingSpinner size="lg" />
        ) : enrollments.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">You haven't enrolled in any courses yet</p>
              <Link to="/courses" className="text-primary-600 font-semibold">
                Explore Courses →
              </Link>
            </div>
          </Card>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {enrollments.map((enrollment) => (
              <Card key={enrollment._id} hover>
                <h3 className="text-lg font-bold mb-2">
                  {typeof enrollment.course === 'object' ? enrollment.course.title : 'Course'}
                </h3>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progress</span>
                    <span>{enrollment.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${enrollment.progress}%` }}
                    />
                  </div>
                </div>
                <Link
                  to={`/courses/${typeof enrollment.course === 'object' ? enrollment.course._id : enrollment.course}`}
                  className="text-primary-600 font-semibold"
                >
                  Continue Learning →
                </Link>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
