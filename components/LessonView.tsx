import React, { useEffect, useState, useRef } from 'react';
import { Course, Module, LessonContent } from '../types';
import { generateLesson } from '../services/geminiService';
import { BookOpen, AlertCircle, Loader2, ArrowRight, Lightbulb, ChevronRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import QuizComponent from './QuizComponent';

interface LessonViewProps {
  course: Course;
  module: Module;
  topic: string;
  onBack: () => void;
  onTopicComplete: () => void;
}

const LessonView: React.FC<LessonViewProps> = ({ course, module, topic, onBack, onTopicComplete }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lesson, setLesson] = useState<LessonContent | null>(null);
  const hasFetched = useRef(false);

  useEffect(() => {
    // Prevent double fetch in strict mode
    if (hasFetched.current) return;
    hasFetched.current = true;

    const fetchLesson = async () => {
      try {
        setLoading(true);
        setError(null);
        const content = await generateLesson(course.title, module.title, topic);
        setLesson(content);
      } catch (err: any) {
        setError(err.message || "Failed to generate lesson. Please check your API key.");
      } finally {
        setLoading(false);
      }
    };

    fetchLesson();
  }, [course.title, module.title, topic]);

  const handleRetry = () => {
    hasFetched.current = false;
    // Force re-render/re-effect
    const fetchLesson = async () => {
      try {
        setLoading(true);
        setError(null);
        const content = await generateLesson(course.title, module.title, topic);
        setLesson(content);
      } catch (err: any) {
        setError(err.message || "Failed to generate lesson.");
      } finally {
        setLoading(false);
      }
    };
    fetchLesson();
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center p-8">
        <div className="relative">
          <div className="absolute inset-0 bg-brand-200 rounded-full animate-ping opacity-75"></div>
          <div className="relative bg-white p-4 rounded-full shadow-lg border border-brand-100">
            <Loader2 className="w-8 h-8 text-brand-600 animate-spin" />
          </div>
        </div>
        <h3 className="mt-8 text-xl font-semibold text-gray-800">Generating Your Lesson...</h3>
        <p className="mt-2 text-gray-500 max-w-md">
          Our AI Tutor is crafting a custom lesson on <span className="font-medium text-brand-600">{topic}</span> just for you.
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center p-8">
        <div className="bg-red-50 p-4 rounded-full mb-6">
          <AlertCircle className="w-10 h-10 text-red-500" />
        </div>
        <h3 className="text-xl font-semibold text-gray-800">Oops! Something went wrong.</h3>
        <p className="mt-2 text-gray-500 max-w-md mb-8">{error}</p>
        <button
          onClick={handleRetry}
          className="px-6 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors font-medium"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!lesson) return null;

  return (
    <div className="max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <button onClick={onBack} className="hover:text-brand-600 transition-colors">
            {course.title}
          </button>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="hidden sm:inline">{module.title}</span>
          <ChevronRight className="w-4 h-4 mx-2 hidden sm:inline" />
          <span className="text-gray-900 font-medium truncate">{topic}</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{lesson.title}</h1>
        <div className="p-4 bg-brand-50 border border-brand-100 rounded-xl text-brand-900">
          <p className="text-lg leading-relaxed">{lesson.overview}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8 mb-8 prose prose-blue max-w-none">
        <div className="flex items-center mb-6">
          <BookOpen className="w-6 h-6 text-brand-600 mr-3" />
          <h2 className="text-2xl font-bold text-gray-800 m-0">Lesson Material</h2>
        </div>
        <ReactMarkdown>{lesson.contentMarkdown}</ReactMarkdown>
      </div>

      {/* Examples */}
      <div className="grid gap-6 mb-12">
        <h3 className="text-xl font-bold text-gray-800 flex items-center">
          <Lightbulb className="w-5 h-5 text-yellow-500 mr-2" />
          Key Examples
        </h3>
        {lesson.examples.map((example, idx) => (
          <div key={idx} className="bg-gray-50 rounded-xl p-6 border-l-4 border-brand-500 shadow-sm">
             <ReactMarkdown>{example}</ReactMarkdown>
          </div>
        ))}
      </div>

      {/* Quiz */}
      <div className="mb-12">
        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
          <Loader2 className="w-5 h-5 text-green-500 mr-2" />
          Knowledge Check
        </h3>
        <QuizComponent questions={lesson.quiz} onComplete={onTopicComplete} />
      </div>

      {/* Next Step */}
      {lesson.nextSuggestedTopic && (
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-8 text-white flex flex-col sm:flex-row items-center justify-between shadow-lg">
          <div>
            <h4 className="text-lg font-semibold text-gray-200 mb-1">Up Next</h4>
            <p className="text-2xl font-bold">{lesson.nextSuggestedTopic}</p>
          </div>
          <button 
            onClick={onBack}
            className="mt-4 sm:mt-0 px-6 py-3 bg-white text-gray-900 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center"
          >
            Continue Learning
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      )}
    </div>
  );
};

export default LessonView;
