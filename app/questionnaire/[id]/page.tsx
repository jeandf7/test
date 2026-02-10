"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { questions } from "@/lib/questions";

export default function QuestionnairePage() {
  const params = useParams();
  const router = useRouter();
  const questionId = params.id as string;
  const questionIndex = parseInt(questionId) - 1;
  const question = questions[questionIndex];
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(((questionIndex + 1) / questions.length) * 100);
  }, [questionIndex]);

  if (!question) {
    router.push("/");
    return null;
  }

  const handleNext = () => {
    if (!selectedAnswer) return;

    // Stocker la réponse dans le localStorage
    const existingAnswers = localStorage.getItem("questionnaire_answers");
    const answers = existingAnswers ? JSON.parse(existingAnswers) : {};
    answers[question.id] = selectedAnswer;
    localStorage.setItem("questionnaire_answers", JSON.stringify(answers));

    // Naviguer vers la prochaine question ou l'écran de chargement
    if (questionIndex < questions.length - 1) {
      router.push(`/questionnaire/${parseInt(questionId) + 1}`);
    } else {
      router.push("/loading");
    }
  };

  const handleBack = () => {
    if (questionIndex > 0) {
      router.push(`/questionnaire/${parseInt(questionId) - 1}`);
    } else {
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      {/* Progress bar */}
      <div className="w-full bg-gray-200 h-2">
        <div
          className="bg-blue-600 h-2 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full">
          {/* Question counter */}
          <div className="text-center mb-8">
            <span className="text-sm text-gray-500">
              Question {questionIndex + 1} sur {questions.length}
            </span>
          </div>

          {/* Question */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            {question.question}
          </h2>

          {/* Options */}
          <div className="space-y-4 mb-12">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => setSelectedAnswer(option)}
                className={`w-full p-6 text-left rounded-lg border-2 transition-all duration-200 ${
                  selectedAnswer === option
                    ? "border-blue-600 bg-blue-50 shadow-md"
                    : "border-gray-200 hover:border-blue-300 bg-white"
                }`}
              >
                <span className="text-lg">{option}</span>
              </button>
            ))}
          </div>

          {/* Navigation buttons */}
          <div className="flex justify-between items-center">
            <button
              onClick={handleBack}
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              ← Retour
            </button>
            
            <button
              onClick={handleNext}
              disabled={!selectedAnswer}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
                selectedAnswer
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {questionIndex < questions.length - 1 ? "Suivant" : "Terminer"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
