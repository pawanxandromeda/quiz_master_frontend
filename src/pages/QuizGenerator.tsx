import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Brain, Plus, Settings2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const QuizGenerator = () => {
  const navigate = useNavigate();
  const [topic, setTopic] = useState("");
  const [examType, setExamType] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [questionCount, setQuestionCount] = useState("10");

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to quiz test page
    navigate("/quiz/test");
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      
      <main className="flex-1 ml-64 px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                <Brain className="w-8 h-8" />
              </div>
              <h1 className="text-4xl font-bold tracking-tight">Generate Quiz</h1>
              <p className="text-muted-foreground text-lg">
                Create a personalized quiz tailored to your learning needs
              </p>
            </div>

            {/* Form */}
            <div className="glass-strong rounded-3xl p-8 shadow-xl">
              <form onSubmit={handleGenerate} className="space-y-8">
                {/* Topic */}
                <div className="space-y-3">
                  <Label htmlFor="topic" className="text-base">Topic</Label>
                  <Input
                    id="topic"
                    placeholder="e.g., Mechanics, Cell Biology, Data Structures"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="rounded-xl bg-background/50 border-border/50 focus:border-primary transition-all h-12"
                  />
                  <p className="text-sm text-muted-foreground">What would you like to practice?</p>
                </div>

                {/* Exam Type */}
                <div className="space-y-3">
                  <Label htmlFor="examType" className="text-base">Exam Type</Label>
                  <Select value={examType} onValueChange={setExamType}>
                    <SelectTrigger className="rounded-xl bg-background/50 border-border/50 focus:border-primary transition-all h-12">
                      <SelectValue placeholder="Select exam type" />
                    </SelectTrigger>
                    <SelectContent className="glass rounded-xl">
                      <SelectItem value="jee">JEE (Engineering)</SelectItem>
                      <SelectItem value="neet">NEET (Medical)</SelectItem>
                      <SelectItem value="coding">Coding Interview</SelectItem>
                      <SelectItem value="sat">SAT</SelectItem>
                      <SelectItem value="upsc">UPSC</SelectItem>
                      <SelectItem value="banking">Banking Exams</SelectItem>
                      <SelectItem value="custom">Custom Topic</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">Choose the exam pattern</p>
                </div>

                {/* Difficulty & Question Count */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="difficulty" className="text-base">Difficulty</Label>
                    <Select value={difficulty} onValueChange={setDifficulty}>
                      <SelectTrigger className="rounded-xl bg-background/50 border-border/50 focus:border-primary transition-all h-12">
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
                    <Label htmlFor="questionCount" className="text-base">Questions</Label>
                    <Select value={questionCount} onValueChange={setQuestionCount}>
                      <SelectTrigger className="rounded-xl bg-background/50 border-border/50 focus:border-primary transition-all h-12">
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

                {/* Submit Button */}
                <div className="pt-4">
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full interactive rounded-xl py-6 text-base"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Generate Quiz
                  </Button>
                </div>
              </form>
            </div>

            {/* Quick Templates */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Settings2 className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">Quick Templates</span>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { name: "JEE Physics", topic: "Mechanics", difficulty: "medium" },
                  { name: "NEET Biology", topic: "Cell Structure", difficulty: "medium" },
                  { name: "Coding - DSA", topic: "Arrays & Strings", difficulty: "hard" },
                ].map((template, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setTopic(template.topic);
                      setDifficulty(template.difficulty);
                    }}
                    className="premium-card p-4 text-left interactive"
                  >
                    <div className="font-semibold mb-1">{template.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {template.topic} • {template.difficulty}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default QuizGenerator;
