import { useEffect, useState } from 'react';
import { adminService } from '../services/adminService';
import Card from '../components/ui/Card';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const AdminDashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await adminService.getDashboardStats();
        if (response.success && response.data) {
          setStats(response.data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600">{stats?.totalUsers || 0}</div>
              <div className="text-gray-600 mt-2">Total Users</div>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600">{stats?.totalCourses || 0}</div>
              <div className="text-gray-600 mt-2">Total Courses</div>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">{stats?.totalEnrollments || 0}</div>
              <div className="text-gray-600 mt-2">Enrollments</div>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600">{stats?.totalResources || 0}</div>
              <div className="text-gray-600 mt-2">Resources</div>
            </div>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <h2 className="text-2xl font-bold mb-4">User Breakdown</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Students</span>
                <span className="text-2xl font-bold text-blue-600">{stats?.totalStudents || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Teachers</span>
                <span className="text-2xl font-bold text-green-600">{stats?.totalTeachers || 0}</span>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-2xl font-bold mb-4">Recent Enrollments</h2>
            <div className="space-y-3">
              {stats?.recentEnrollments?.slice(0, 5).map((enrollment: any) => (
                <div key={enrollment._id} className="flex justify-between items-center text-sm border-b pb-2">
                  <span>{enrollment.student?.name || 'Student'}</span>
                  <span className="text-gray-600">{enrollment.course?.title || 'Course'}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
