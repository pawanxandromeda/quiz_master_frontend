import { useState, useEffect } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Users, Clock, Calendar, Trophy, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

interface MockTest {
  id: number;
  title: string;
  subject: string;
  duration: number;
  totalQuestions: number;
  participants: number;
  startDate: string;
  endDate: string;
  rank: number | null;
  status: "upcoming" | "live" | "completed";
  difficulty: "Easy" | "Medium" | "Hard";
}

const mockTests: MockTest[] = [
  {
    id: 1,
    title: "JEE Main 2025 - Mock Test 1",
    subject: "Physics, Chemistry, Mathematics",
    duration: 180,
    totalQuestions: 90,
    participants: 45678,
    startDate: "2025-01-15",
    endDate: "2025-01-20",
    rank: null,
    status: "live",
    difficulty: "Hard",
  },
  {
    id: 2,
    title: "NEET 2025 - Mock Test 3",
    subject: "Physics, Chemistry, Biology",
    duration: 180,
    totalQuestions: 180,
    participants: 67890,
    startDate: "2025-01-18",
    endDate: "2025-01-25",
    rank: null,
    status: "upcoming",
    difficulty: "Hard",
  },
  {
    id: 3,
    title: "JEE Advanced - Practice Test",
    subject: "Physics, Chemistry, Mathematics",
    duration: 180,
    totalQuestions: 54,
    participants: 23456,
    startDate: "2025-01-10",
    endDate: "2025-01-14",
    rank: 1234,
    status: "completed",
    difficulty: "Hard",
  },
  {
    id: 4,
    title: "Foundation Physics - Speed Test",
    subject: "Mechanics & Thermodynamics",
    duration: 60,
    totalQuestions: 30,
    participants: 12345,
    startDate: "2025-01-20",
    endDate: "2025-01-27",
    rank: null,
    status: "upcoming",
    difficulty: "Medium",
  },
];

export default function AllIndiaMockTest() {
  const [loading, setLoading] = useState(true);
  const [tests, setTests] = useState<MockTest[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setTests(mockTests);
      setLoading(false);
    }, 800);

    // Simulate real-time participant updates
    const interval = setInterval(() => {
      setTests((prevTests) =>
        prevTests.map((test) =>
          test.status === "live"
            ? { ...test, participants: test.participants + Math.floor(Math.random() * 5) }
            : test
        )
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleJoinTest = (test: MockTest) => {
    if (test.status === "completed") {
      toast({
        title: "Test Completed",
        description: "This test has ended. Check your results!",
      });
      return;
    }

    toast({
      title: "Joining Test",
      description: `Redirecting to ${test.title}...`,
    });
    // Add navigation logic here
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live":
        return "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20";
      case "upcoming":
        return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20";
      case "completed":
        return "bg-muted text-muted-foreground border-border";
      default:
        return "";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500/10 text-green-600 dark:text-green-400";
      case "Medium":
        return "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400";
      case "Hard":
        return "bg-red-500/10 text-red-600 dark:text-red-400";
      default:
        return "";
    }
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-screen">
          <LoadingSpinner size="lg" text="Loading mock tests..." />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-blue-accent-light/5">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-semibold mb-2 tracking-tight">
              All India Mock Tests
            </h1>
            <p className="text-muted-foreground">
              Compete with students across the nation in real-time mock exams
            </p>
          </motion.div>

          {/* Stats Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
          >
            <Card className="p-4 border border-border bg-card hover:shadow-md transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-accent/10">
                  <Trophy className="w-5 h-5 text-blue-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Tests</p>
                  <p className="text-2xl font-semibold">{tests.length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-4 border border-border bg-card hover:shadow-md transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/10">
                  <Users className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Live Tests</p>
                  <p className="text-2xl font-semibold">
                    {tests.filter((t) => t.status === "live").length}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-4 border border-border bg-card hover:shadow-md transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Upcoming</p>
                  <p className="text-2xl font-semibold">
                    {tests.filter((t) => t.status === "upcoming").length}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-4 border border-border bg-card hover:shadow-md transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <TrendingUp className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Participants</p>
                  <p className="text-2xl font-semibold">
                    {tests.reduce((sum, t) => sum + t.participants, 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Tests List */}
          <div className="space-y-4">
            {tests.map((test, index) => (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 border border-border bg-card hover:shadow-lg hover:border-primary/20 transition-all duration-300 group">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    {/* Left Content */}
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start gap-3 flex-wrap">
                        <h3 className="text-xl font-semibold tracking-tight group-hover:text-primary transition-colors">
                          {test.title}
                        </h3>
                        <div className="flex gap-2">
                          <Badge
                            variant="outline"
                            className={`${getStatusColor(test.status)} capitalize font-medium`}
                          >
                            {test.status}
                          </Badge>
                          <Badge variant="outline" className={getDifficultyColor(test.difficulty)}>
                            {test.difficulty}
                          </Badge>
                        </div>
                      </div>

                      <p className="text-muted-foreground text-sm">{test.subject}</p>

                      <div className="flex flex-wrap gap-6 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Users className="w-4 h-4" />
                          <span className="font-medium text-foreground">
                            {test.participants.toLocaleString()}
                          </span>
                          <span>participants</span>
                          {test.status === "live" && (
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span className="font-medium text-foreground">{test.duration}</span>
                          <span>minutes</span>
                        </div>

                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span className="font-medium text-foreground">
                            {new Date(test.startDate).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                          <span>-</span>
                          <span className="font-medium text-foreground">
                            {new Date(test.endDate).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                        </div>
                      </div>

                      {test.rank && (
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                          <Trophy className="w-4 h-4" />
                          Your Rank: {test.rank.toLocaleString()}
                        </div>
                      )}
                    </div>

                    {/* Right Actions */}
                    <div className="flex flex-col gap-3">
                      <Button
                        onClick={() => handleJoinTest(test)}
                        className="w-full lg:w-auto min-w-[140px]"
                        variant={test.status === "completed" ? "outline" : "default"}
                      >
                        {test.status === "completed" ? "View Results" : "Join Test"}
                      </Button>
                      <p className="text-xs text-muted-foreground text-center lg:text-right">
                        {test.totalQuestions} questions
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
