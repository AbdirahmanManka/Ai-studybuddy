import React, { useState } from 'react';
import { COURSES } from './constants';
import { Course, Module, AppView } from './types';
import LessonView from './components/LessonView';
import { GraduationCap, Book, ChevronRight, Menu, X, Code2, BrainCircuit, Monitor, Laptop } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.DASHBOARD);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(new Set());

  // Helper to get icon component based on course ID
  const getCourseIcon = (id: string) => {
    switch (id) {
      case 'digital-literacy': return <Laptop className="w-6 h-6" />;
      case 'computer-studies': return <Monitor className="w-6 h-6" />;
      case 'intro-coding': return <Code2 className="w-6 h-6" />;
      case 'ai-literacy': return <BrainCircuit className="w-6 h-6" />;
      default: return <Book className="w-6 h-6" />;
    }
  };

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
    setView(AppView.COURSE);
    window.scrollTo(0, 0);
  };

  const handleTopicSelect = (module: Module, topic: string) => {
    setSelectedModule(module);
    setSelectedTopic(topic);
    setView(AppView.LESSON);
    setSidebarOpen(false); // Close mobile sidebar on select
    window.scrollTo(0, 0);
  };

  const handleBackToDashboard = () => {
    setView(AppView.DASHBOARD);
    setSelectedCourse(null);
    setSelectedModule(null);
    setSelectedTopic(null);
  };

  const handleBackToCourse = () => {
    setView(AppView.COURSE);
    setSelectedModule(null);
    setSelectedTopic(null);
  };

  const markTopicComplete = () => {
    if (selectedTopic) {
      setCompletedTopics(prev => new Set(prev).add(selectedTopic));
    }
  };

  const renderDashboard = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
          AI Study Buddy
        </h1>
        <p className="mt-5 max-w-xl mx-auto text-xl text-gray-500">
          Master Digital Literacy, Computer Science, Coding, and AI with your personalized intelligent tutor.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {COURSES.map(course => (
          <button
            key={course.id}
            onClick={() => handleCourseSelect(course)}
            className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden text-left p-8"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <div className="transform scale-150 text-brand-900">
                {getCourseIcon(course.id)}
              </div>
            </div>
            
            <div className="flex items-center mb-4">
              <div className="p-3 bg-brand-50 rounded-lg text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                {getCourseIcon(course.id)}
              </div>
              <h2 className="ml-4 text-2xl font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
                {course.title}
              </h2>
            </div>
            
            <p className="text-gray-500 mb-6 line-clamp-2">
              Explore {course.modules.length} modules covering comprehensive topics in {course.title}.
            </p>

            <div className="flex items-center text-brand-600 font-medium">
              Start Learning <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderCourseView = () => {
    if (!selectedCourse) return null;

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={handleBackToDashboard}
          className="mb-8 flex items-center text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ChevronRight className="w-4 h-4 rotate-180 mr-1" /> Back to Dashboard
        </button>

        <div className="flex items-center mb-10">
          <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100 mr-6">
            <div className="text-brand-600 scale-125">
              {getCourseIcon(selectedCourse.id)}
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{selectedCourse.title}</h1>
            <p className="text-gray-500 mt-1">{selectedCourse.modules.length} Modules</p>
          </div>
        </div>

        <div className="grid gap-6">
          {selectedCourse.modules.map(module => (
            <div key={module.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">{module.title}</h3>
              </div>
              <div className="p-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {module.topics.map((topic, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleTopicSelect(module, topic)}
                      className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-between group ${
                        completedTopics.has(topic)
                          ? 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-100'
                          : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-300 hover:shadow-sm hover:text-brand-600'
                      }`}
                    >
                      <span className="truncate pr-2">{topic}</span>
                      {completedTopics.has(topic) ? (
                         <div className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                      ) : (
                         <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-brand-400 flex-shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center">
            {view !== AppView.DASHBOARD && (
              <button 
                onClick={() => setSidebarOpen(true)}
                className="mr-4 p-2 rounded-md hover:bg-gray-100 lg:hidden"
              >
                <Menu className="w-6 h-6 text-gray-600" />
              </button>
            )}
            <div 
              className="flex items-center cursor-pointer"
              onClick={handleBackToDashboard}
            >
              <div className="bg-brand-600 text-white p-1.5 rounded-lg mr-2">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">AI Study Buddy</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
             {/* Progress indicator could go here */}
             <div className="hidden sm:flex items-center text-sm font-medium text-gray-500">
                <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                {completedTopics.size} Topics Mastered
             </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto relative">
        {view === AppView.DASHBOARD && renderDashboard()}
        {view === AppView.COURSE && renderCourseView()}
        {view === AppView.LESSON && selectedCourse && selectedModule && selectedTopic && (
          <div className="flex h-full">
            {/* Sidebar for Desktop */}
            <div className="hidden lg:block w-80 bg-white border-r border-gray-200 overflow-y-auto h-full p-6">
              <button onClick={handleBackToCourse} className="mb-6 text-sm font-medium text-gray-500 hover:text-brand-600 flex items-center">
                <ChevronRight className="w-4 h-4 rotate-180 mr-1"/> Back to Course
              </button>
              <h3 className="font-bold text-gray-900 mb-4">{selectedCourse.title}</h3>
              <div className="space-y-6">
                {selectedCourse.modules.map(mod => (
                  <div key={mod.id}>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{mod.title}</h4>
                    <div className="space-y-1">
                      {mod.topics.map(topic => (
                        <button
                          key={topic}
                          onClick={() => handleTopicSelect(mod, topic)}
                          className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors flex items-center justify-between ${
                            selectedTopic === topic
                              ? 'bg-brand-50 text-brand-700 font-medium'
                              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                          }`}
                        >
                          <span className="truncate">{topic}</span>
                          {completedTopics.has(topic) && (
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 ml-2"></div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto bg-white sm:bg-gray-50">
              <div className="p-4 sm:p-8 lg:p-12">
                <LessonView
                  course={selectedCourse}
                  module={selectedModule}
                  topic={selectedTopic}
                  onBack={handleBackToCourse}
                  onTopicComplete={markTopicComplete}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && view === AppView.LESSON && selectedCourse && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-3/4 max-w-xs bg-white shadow-2xl p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <span className="font-bold text-lg text-gray-900">{selectedCourse.title}</span>
              <button onClick={() => setSidebarOpen(false)}>
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            <div className="space-y-6">
              <button onClick={handleBackToCourse} className="w-full text-left px-4 py-3 bg-gray-100 rounded-lg text-sm font-medium mb-4">
                Back to Course Overview
              </button>
              {selectedCourse.modules.map(mod => (
                <div key={mod.id}>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{mod.title}</h4>
                  <div className="space-y-1">
                    {mod.topics.map(topic => (
                      <button
                        key={topic}
                        onClick={() => handleTopicSelect(mod, topic)}
                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                          selectedTopic === topic
                            ? 'bg-brand-50 text-brand-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
