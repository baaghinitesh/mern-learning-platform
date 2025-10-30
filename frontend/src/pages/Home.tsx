import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

interface Course {
  _id: string;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  instructor: {
    name: string;
    avatar: string;
  };
  rating: number;
  enrolledStudents: string[];
}

const Home = () => {
  const [featuredCourses, setFeaturedCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedCourses = async () => {
      try {
        const response = await api.get('/courses/featured');
        if (response.data.success) {
          setFeaturedCourses(response.data.data);
        }
      } catch (error) {
        console.error('Error fetching featured courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedCourses();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Learn Without Limits
              </h1>
              <p className="text-xl text-blue-100">
                Join thousands of students learning from world-class educators. 
                Access courses, resources, and study materials all in one place.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/register"
                  className="bg-white text-primary-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow-lg"
                >
                  Start Learning Now
                </Link>
                <Link
                  to="/courses"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-primary-600 transition"
                >
                  Explore Courses
                </Link>
              </div>
              <div className="flex items-center space-x-8 pt-4">
                <div>
                  <p className="text-3xl font-bold">10K+</p>
                  <p className="text-blue-100">Students</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">500+</p>
                  <p className="text-blue-100">Courses</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">100+</p>
                  <p className="text-blue-100">Educators</p>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600"
                alt="Students learning"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose LearningHub?</h2>
            <p className="text-xl text-gray-600">Everything you need to excel in your education journey</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <div className="bg-primary-600 text-white w-16 h-16 rounded-full flex items-center justify-center mb-4 text-2xl">
                📚
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Comprehensive Courses</h3>
              <p className="text-gray-600">
                Access courses from Class 6 to Professional level with expert instructors and structured curriculum.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <div className="bg-secondary-600 text-white w-16 h-16 rounded-full flex items-center justify-center mb-4 text-2xl">
                📖
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Learning Resources</h3>
              <p className="text-gray-600">
                Download PDFs, notes, and study materials organized by class, subject, and topic.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <div className="bg-purple-600 text-white w-16 h-16 rounded-full flex items-center justify-center mb-4 text-2xl">
                ⭐
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Expert Instructors</h3>
              <p className="text-gray-600">
                Learn from experienced educators who are passionate about teaching and student success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-2">Featured Courses</h2>
              <p className="text-xl text-gray-600">Popular courses loved by students</p>
            </div>
            <Link
              to="/courses"
              className="text-primary-600 font-bold hover:text-primary-700 flex items-center space-x-2"
            >
              <span>View All</span>
              <span>→</span>
            </Link>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
                  <div className="h-48 bg-gray-300"></div>
                  <div className="p-6 space-y-3">
                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-300 rounded"></div>
                    <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {featuredCourses.map((course) => (
                <Link
                  key={course._id}
                  to={`/courses/${course._id}`}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full font-bold text-primary-600">
                      ₹{course.price}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-primary-600 transition">
                      {course.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{course.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <img
                          src={course.instructor?.avatar || 'https://via.placeholder.com/32'}
                          alt={course.instructor?.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <span className="text-sm text-gray-600">{course.instructor?.name}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-yellow-500">⭐</span>
                        <span className="font-bold text-gray-700">{course.rating.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Learning Journey?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join our community of learners and educators today. Get access to premium courses and resources.
          </p>
          <Link
            to="/register"
            className="bg-white text-primary-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow-lg inline-block"
          >
            Sign Up For Free
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
