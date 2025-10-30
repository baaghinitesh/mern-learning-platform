import { useState, useEffect } from 'react';
import { resourceService } from '../services/resourceService';
import { CLASS_LEVELS, SUBJECTS } from '../types';
import Card from '../components/ui/Card';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const Learning = () => {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [resources, setResources] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchResources = async () => {
      if (selectedClass && selectedSubject) {
        setLoading(true);
        try {
          const response = await resourceService.getAllResources({
            class: selectedClass,
            subject: selectedSubject,
          });
          if (response.success && response.data) {
            setResources(response.data);
          }
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchResources();
  }, [selectedClass, selectedSubject]);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Learning Resources</h1>
        
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="">Select Class</option>
            {CLASS_LEVELS.map((cls) => (
              <option key={cls} value={cls}>Class {cls}</option>
            ))}
          </select>
          
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
            disabled={!selectedClass}
          >
            <option value="">Select Subject</option>
            {SUBJECTS.map((subject) => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <LoadingSpinner size="lg" />
        ) : resources.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {resources.map((resource) => (
              <Card key={resource._id} hover>
                <h3 className="text-lg font-bold mb-2">{resource.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{resource.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">{resource.resourceType}</span>
                  <button className="text-primary-600 font-semibold">Download</button>
                </div>
              </Card>
            ))}
          </div>
        ) : selectedClass && selectedSubject ? (
          <div className="text-center text-gray-600">No resources found</div>
        ) : (
          <div className="text-center text-gray-600">Select class and subject to view resources</div>
        )}
      </div>
    </div>
  );
};

export default Learning;
