import { useState, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Clock, AlertCircle, ChevronRight, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MockTest = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(10).fill(null));
  const [timeRemaining, setTimeRemaining] = useState(1800); // 30 minutes in seconds

  // Mock questions data
  const questions = [
    {
      id: 1,
      question: "What is the SI unit of force?",
      options: ["Joule", "Newton", "Watt", "Pascal"],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Which organelle is known as the powerhouse of the cell?",
      options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Apparatus"],
      correctAnswer: 2,
    },
    // Add more questions as needed...
  ];

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleAnswerSelect = (optionIndex: number) => {
    setSelectedAnswer(optionIndex);
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(answers[currentQuestion + 1]);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[currentQuestion - 1]);
    }
  };

  const handleSubmit = () => {
    // Navigate to results or analytics
    navigate("/analytics");
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      
      <main className="flex-1 ml-64 px-8 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header with Timer */}
          <div className="glass-strong rounded-2xl p-6 mb-6 flex items-center justify-between animate-fade-in">
            <div>
              <h1 className="text-2xl font-bold mb-1">JEE Physics Mock Test</h1>
              <p className="text-muted-foreground">Question {currentQuestion + 1} of {questions.length}</p>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <div className="text-sm text-muted-foreground mb-1">Time Remaining</div>
                <div className="text-2xl font-bold flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  {formatTime(timeRemaining)}
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Question Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* Question Card */}
              <div className="glass-strong rounded-2xl p-8 animate-fade-in">
                <div className="mb-6">
                  <span className="text-sm text-muted-foreground">Question {currentQuestion + 1}</span>
                  <h2 className="text-2xl font-semibold mt-2">
                    {questions[currentQuestion]?.question}
                  </h2>
                </div>

                {/* Options */}
                <div className="space-y-4">
                  {questions[currentQuestion]?.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      className={`w-full premium-card p-5 text-left interactive ${
                        selectedAnswer === index 
                          ? "ring-2 ring-primary bg-primary/5" 
                          : ""
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selectedAnswer === index 
                            ? "border-primary bg-primary" 
                            : "border-border"
                        }`}>
                          {selectedAnswer === index && (
                            <div className="w-2 h-2 rounded-full bg-primary-foreground"></div>
                          )}
                        </div>
                        <span className="flex-1">{option}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between">
                <Button 
                  variant="outline" 
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className="interactive rounded-xl glass"
                >
                  Previous
                </Button>
                
                {currentQuestion === questions.length - 1 ? (
                  <Button 
                    onClick={handleSubmit}
                    className="interactive rounded-xl"
                  >
                    Submit Test
                  </Button>
                ) : (
                  <Button 
                    onClick={handleNext}
                    className="interactive rounded-xl"
                  >
                    Next <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                )}
              </div>
            </div>

            {/* Sidebar - Question Navigator */}
            <div className="space-y-6">
              <div className="glass-strong rounded-2xl p-6 sticky top-24">
                <h3 className="font-semibold mb-4">Question Navigator</h3>
                <div className="grid grid-cols-5 gap-2 mb-6">
                  {questions.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentQuestion(index);
                        setSelectedAnswer(answers[index]);
                      }}
                      className={`aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-all ${
                        currentQuestion === index
                          ? "bg-primary text-primary-foreground"
                          : answers[index] !== null
                          ? "bg-primary/20 text-primary"
                          : "bg-muted hover:bg-muted/80"
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded bg-primary/20"></div>
                    <span className="text-muted-foreground">Answered: {answers.filter(a => a !== null).length}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded bg-muted"></div>
                    <span className="text-muted-foreground">Not Answered: {answers.filter(a => a === null).length}</span>
                  </div>
                </div>

                <div className="mt-6 p-4 rounded-xl bg-muted/50 flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-muted-foreground">
                    Make sure to review all questions before submitting
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MockTest;
