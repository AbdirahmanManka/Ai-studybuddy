import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { CheckCircle2, XCircle, RefreshCcw } from 'lucide-react';

interface QuizComponentProps {
  questions: QuizQuestion[];
  onComplete?: (score: number) => void;
}

const QuizComponent: React.FC<QuizComponentProps> = ({ questions, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const checkAnswer = () => {
    if (selectedOption === null) return;
    
    const isCorrect = selectedOption === currentQuestion.correctAnswerIndex;
    if (isCorrect) {
      setScore(s => s + 1);
    }
    setIsAnswered(true);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
      if (onComplete) onComplete(score + (selectedOption === currentQuestion.correctAnswerIndex ? 1 : 0));
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center animate-fade-in">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Quiz Completed!</h3>
        <div className="text-6xl font-black text-brand-600 mb-4">
          {Math.round((score / questions.length) * 100)}%
        </div>
        <p className="text-gray-600 mb-6">
          You got {score} out of {questions.length} questions correct.
        </p>
        <button
          onClick={resetQuiz}
          className="inline-flex items-center px-6 py-3 rounded-lg bg-brand-600 text-white font-medium hover:bg-brand-700 transition-colors"
        >
          <RefreshCcw className="w-4 h-4 mr-2" />
          Retake Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
        <span className="font-semibold text-gray-700">Question {currentQuestionIndex + 1} of {questions.length}</span>
        <span className="text-sm text-gray-500 font-medium">Score: {score}</span>
      </div>
      
      <div className="p-6">
        <h4 className="text-xl font-medium text-gray-800 mb-6">{currentQuestion.question}</h4>
        
        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            let optionClass = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 flex items-center justify-between ";
            
            if (isAnswered) {
              if (idx === currentQuestion.correctAnswerIndex) {
                optionClass += "border-green-500 bg-green-50 text-green-900";
              } else if (idx === selectedOption) {
                optionClass += "border-red-500 bg-red-50 text-red-900";
              } else {
                optionClass += "border-gray-200 opacity-50";
              }
            } else {
              if (selectedOption === idx) {
                optionClass += "border-brand-500 bg-brand-50 text-brand-900";
              } else {
                optionClass += "border-gray-200 hover:border-brand-200 hover:bg-gray-50 text-gray-700";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(idx)}
                disabled={isAnswered}
                className={optionClass}
              >
                <span>{option}</span>
                {isAnswered && idx === currentQuestion.correctAnswerIndex && (
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                )}
                {isAnswered && idx === selectedOption && idx !== currentQuestion.correctAnswerIndex && (
                  <XCircle className="w-5 h-5 text-red-600" />
                )}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="mt-6 p-4 bg-blue-50 rounded-lg text-blue-900 text-sm">
            <span className="font-bold">Explanation: </span>
            {currentQuestion.explanation}
          </div>
        )}

        <div className="mt-8 flex justify-end">
          {!isAnswered ? (
            <button
              onClick={checkAnswer}
              disabled={selectedOption === null}
              className={`px-6 py-2.5 rounded-lg font-medium transition-colors ${
                selectedOption === null
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-brand-600 text-white hover:bg-brand-700'
              }`}
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              className="px-6 py-2.5 rounded-lg bg-brand-600 text-white font-medium hover:bg-brand-700 transition-colors"
            >
              {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizComponent;
