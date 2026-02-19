const courses = [
  {
    id: 1,
    title: 'Beginner Trekking Bootcamp',
    duration: '3 Days',
    level: 'Beginner',
    description: 'Essential trekking skills, fitness prep, and packing checklist.'
  },
  {
    id: 2,
    title: 'High-Altitude Safety Course',
    duration: '5 Days',
    level: 'Intermediate',
    description: 'Altitude acclimatization, AMS prevention, and rescue basics.'
  },
  {
    id: 3,
    title: 'Navigation & Survival Skills',
    duration: '4 Days',
    level: 'Intermediate',
    description: 'Map reading, route planning, and wilderness survival practices.'
  },
  {
    id: 4,
    title: 'Advanced Expedition Training',
    duration: '7 Days',
    level: 'Advanced',
    description: 'Team leadership, expedition logistics, and technical trekking.'
  }
];

export default function TrekkingCourses() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">Trekking Courses</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Skill up with expert-led training before you hit the trails
          </p>
          <div className="w-24 h-1 bg-linear-to-r from-emerald-400 to-lime-500 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{course.title}</h3>
                <span className="text-xs font-semibold bg-emerald-100 dark:bg-gray-700 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full">
                  {course.level}
                </span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mt-3">{course.description}</p>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">⏱ {course.duration}</span>
                <button className="px-5 py-2 bg-linear-to-r from-emerald-400 to-lime-500 text-white rounded-full font-semibold hover:from-emerald-500 hover:to-lime-600">
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
