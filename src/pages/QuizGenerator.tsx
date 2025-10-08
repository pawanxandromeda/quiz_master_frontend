import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Brain, Plus, Settings2, Sparkles, Lightbulb, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LoadingSpinner } from "@/components/LoadingSpinner";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const QuizGenerator = () => {
  const navigate = useNavigate();
  const [topic, setTopic] = useState("");
  const [examType, setExamType] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [questionCount, setQuestionCount] = useState("10");
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentMessage, setCurrentMessage] = useState(0);

  const loadingMessages = [
    "Analyzing your topic...",
    "Crafting intelligent questions...",
    "Optimizing difficulty level...",
    "Generating best questions...",
    "Finalizing your quiz...",
  ];

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);

    const messageInterval = setInterval(() => {
      setCurrentMessage((prev) => {
        if (prev < loadingMessages.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1000);

    setTimeout(() => {
      clearInterval(messageInterval);
      navigate("/quiz/test");
    }, 5000);
  };

  return (
    <AppLayout>
      <main className="px-6 lg:px-12 py-8 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-center justify-center min-h-[60vh]"
              >
                <div className="text-center space-y-6">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-20 h-20 mx-auto rounded-2xl bg-blue-accent-light flex items-center justify-center"
                  >
                    <Brain className="w-10 h-10 text-blue-accent" />
                  </motion.div>
                  <motion.div
                    key={currentMessage}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-3"
                  >
                    <h2 className="text-2xl font-bold">
                      {loadingMessages[currentMessage]}
                    </h2>
                    <p className="text-muted-foreground">
                      Our AI is creating the perfect quiz for you
                    </p>
                  </motion.div>
                  <div className="flex items-center justify-center space-x-2 pt-4">
                    {loadingMessages.map((_, index) => (
                      <motion.div
                        key={index}
                        className={`w-2 h-2 rounded-full ${
                          index <= currentMessage ? 'bg-blue-accent' : 'bg-border'
                        }`}
                        animate={index === currentMessage ? { scale: [1, 1.3, 1] } : {}}
                        transition={{ duration: 0.6, repeat: index === currentMessage ? Infinity : 0 }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="space-y-8"
              >
                <motion.div
                  variants={fadeIn}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-2">
                        Generate Quiz
                      </h1>
                      <p className="text-muted-foreground text-lg">
                        Create personalized practice quizzes powered by AI
                      </p>
                    </div>
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-16 h-16 rounded-2xl bg-blue-accent-light flex items-center justify-center"
                    >
                      <Brain className="w-8 h-8 text-blue-accent" />
                    </motion.div>
                  </div>

                  <motion.div
                    variants={fadeIn}
                    className="glass-strong rounded-2xl p-6 border-2 border-blue-accent/20 bg-gradient-to-br from-blue-accent-light/20 to-background"
                  >
                    <div className="flex items-start space-x-3">
                      <Lightbulb className="w-5 h-5 text-blue-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-1">Pro Tip</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          For best results, study the topic thoroughly before generating a quiz.
                          Testing yourself after learning reinforces memory and improves retention.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>

                <motion.div
                  variants={fadeIn}
                  className="premium-card p-8 border-2 border-border/50"
                >
                  <form onSubmit={handleGenerate} className="space-y-8">
                    <div className="space-y-3">
                      <Label htmlFor="topic" className="text-base font-semibold">Topic</Label>
                      <Input
                        id="topic"
                        placeholder="e.g., Mechanics, Cell Biology, Data Structures"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        required
                        className="rounded-xl bg-background/50 border-2 border-border/50 focus:border-blue-accent transition-all h-12 text-base"
                      />
                      <p className="text-sm text-muted-foreground">What would you like to practice?</p>
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="examType" className="text-base font-semibold">Exam Type</Label>
                      <Select value={examType} onValueChange={setExamType} required>
                        <SelectTrigger className="rounded-xl bg-background/50 border-2 border-border/50 focus:border-blue-accent transition-all h-12">
                          <SelectValue placeholder="Select exam type" />
                        </SelectTrigger>
                        <SelectContent className="glass rounded-xl">
                          <SelectItem value="jee">JEE (Engineering)</SelectItem>
                          <SelectItem value="neet">NEET (Medical)</SelectItem>
                          <SelectItem value="coding">Coding Interview</SelectItem>
                          <SelectItem value="maths">General Mathematics</SelectItem>
                          <SelectItem value="sat">SAT</SelectItem>
                          <SelectItem value="upsc">UPSC</SelectItem>
                          <SelectItem value="banking">Banking Exams</SelectItem>
                          <SelectItem value="custom">Custom Topic</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-sm text-muted-foreground">Choose the exam pattern</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <Label htmlFor="difficulty" className="text-base font-semibold">Difficulty</Label>
                        <Select value={difficulty} onValueChange={setDifficulty} required>
                          <SelectTrigger className="rounded-xl bg-background/50 border-2 border-border/50 focus:border-blue-accent transition-all h-12">
                            <SelectValue placeholder="Select difficulty" />
                          </SelectTrigger>
                          <SelectContent className="glass rounded-xl">
                            <SelectItem value="easy">Easy</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="hard">Hard</SelectItem>
                            <SelectItem value="expert">Expert</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <Label htmlFor="questionCount" className="text-base font-semibold">Questions</Label>
                        <Select value={questionCount} onValueChange={setQuestionCount}>
                          <SelectTrigger className="rounded-xl bg-background/50 border-2 border-border/50 focus:border-blue-accent transition-all h-12">
                            <SelectValue placeholder="Number of questions" />
                          </SelectTrigger>
                          <SelectContent className="glass rounded-xl">
                            <SelectItem value="5">5 Questions</SelectItem>
                            <SelectItem value="10">10 Questions</SelectItem>
                            <SelectItem value="20">20 Questions</SelectItem>
                            <SelectItem value="30">30 Questions</SelectItem>
                            <SelectItem value="50">50 Questions</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="pt-4">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          type="submit"
                          size="lg"
                          className="w-full rounded-2xl py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all"
                        >
                          <Sparkles className="w-5 h-5 mr-2" />
                          Generate Quiz with AI
                        </Button>
                      </motion.div>
                    </div>
                  </form>
                </motion.div>

                <motion.div
                  variants={fadeIn}
                  className="space-y-4"
                >
                  <div className="flex items-center space-x-2">
                    <Settings2 className="w-5 h-5 text-muted-foreground" />
                    <span className="text-sm font-medium text-muted-foreground">Quick Templates</span>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { name: "JEE Physics", topic: "Mechanics", difficulty: "medium", exam: "jee" },
                      { name: "NEET Biology", topic: "Cell Structure", difficulty: "medium", exam: "neet" },
                      { name: "General Maths", topic: "Algebra", difficulty: "easy", exam: "maths" },
                    ].map((template, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ y: -4, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setTopic(template.topic);
                          setDifficulty(template.difficulty);
                          setExamType(template.exam);
                        }}
                        className="premium-card p-5 text-left border-2 border-border/50 hover:border-blue-accent/30 transition-all"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="font-semibold">{template.name}</div>
                          <Zap className="w-4 h-4 text-blue-accent flex-shrink-0" />
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {template.topic} • {template.difficulty}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </AppLayout>
  );
};

export default QuizGenerator;
