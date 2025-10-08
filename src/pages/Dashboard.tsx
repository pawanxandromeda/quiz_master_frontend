import { Link } from "react-router-dom";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Brain, Clock, TrendingUp, Target, Plus, ChevronRight, MessageCircleQuestion, Sparkles, Award } from "lucide-react";
import { motion } from "framer-motion";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useState, useEffect } from "react";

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
      staggerChildren: 0.08
    }
  }
};

const Dashboard = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 800);
  }, []);

  const recentQuizzes = [
    { id: 1, title: "JEE Physics - Mechanics", score: 85, total: 100, date: "2 hours ago" },
    { id: 2, title: "NEET Biology - Cell Structure", score: 92, total: 100, date: "1 day ago" },
    { id: 3, title: "Data Structures - Arrays", score: 78, total: 100, date: "3 days ago" },
  ];

  const stats = [
    { label: "Quizzes Taken", value: "47", icon: Brain, change: "+12%", positive: true },
    { label: "Avg Score", value: "84%", icon: Target, change: "+5%", positive: true },
    { label: "Study Time", value: "23h", icon: Clock, change: "+8h", positive: true },
    { label: "Improvement", value: "+15%", icon: TrendingUp, change: "This week", positive: true },
  ];

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-screen">
          <LoadingSpinner size="lg" text="Loading your dashboard..." />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <main className="px-6 lg:px-12 py-8 min-h-screen bg-gradient-to-br from-background via-background to-blue-accent-light/10">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-2">
                Welcome back, Student!
              </h1>
              <p className="text-muted-foreground text-lg">Ready to continue your learning journey?</p>
            </div>
            <Link to="/quiz/generator">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="rounded-2xl shadow-lg px-8 py-6 bg-blue-accent hover:bg-blue-accent-dark">
                  <Plus className="w-5 h-5 mr-2" />
                  New Quiz
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="premium-card p-6 space-y-3 border-2 border-border/50"
              >
                <div className="flex items-center justify-between">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-12 h-12 rounded-2xl bg-blue-accent-light flex items-center justify-center"
                  >
                    <stat.icon className="w-6 h-6 text-blue-accent" />
                  </motion.div>
                  <span className={`text-sm font-medium ${stat.positive ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}`}>
                    {stat.change}
                  </span>
                </div>
                <div>
                  <div className="text-3xl font-bold tracking-tight">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { to: "/quiz/generator", icon: Brain, title: "Generate Quiz", desc: "Create a new practice quiz", cta: "Start now" },
              { to: "/quiz/test", icon: Clock, title: "Mock Test", desc: "Take a full-length exam", cta: "Begin test" },
              { to: "/analytics", icon: TrendingUp, title: "Analytics", desc: "View your performance", cta: "View insights" },
              { to: "/doubt-solver", icon: MessageCircleQuestion, title: "Doubt Solver", desc: "Ask AI anything", cta: "Start chat" },
            ].map((action, index) => (
              <Link key={index} to={action.to}>
                <motion.div
                  variants={fadeIn}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className="premium-card p-6 group border-2 border-border/50 h-full"
                >
                  <div className="space-y-4">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-14 h-14 rounded-2xl bg-blue-accent-light flex items-center justify-center"
                    >
                      <action.icon className="w-7 h-7 text-blue-accent" />
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{action.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{action.desc}</p>
                    </div>
                    <div className="flex items-center text-sm font-medium group-hover:translate-x-1 transition-transform">
                      {action.cta} <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>

          {/* Recent Quizzes */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold tracking-tight">Recent Activity</h2>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="ghost" className="rounded-xl">
                  View All
                </Button>
              </motion.div>
            </div>

            <div className="space-y-4">
              {recentQuizzes.map((quiz, index) => (
                <motion.div
                  key={quiz.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  className="premium-card p-6 border-2 border-border/50"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <h3 className="font-semibold text-lg">{quiz.title}</h3>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">{quiz.date}</p>
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <div className="text-3xl font-bold">
                        {quiz.score}
                        <span className="text-muted-foreground text-lg">/{quiz.total}</span>
                      </div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button variant="ghost" size="sm" className="rounded-xl">
                          Review <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* AI Feature Highlight */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.01 }}
            className="premium-card p-8 border-2 border-border/50 bg-gradient-to-br from-primary/5 to-accent/5"
          >
            <div className="flex items-center gap-4">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-2xl bg-blue-accent-light flex items-center justify-center"
              >
                <Sparkles className="w-8 h-8 text-blue-accent" />
              </motion.div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">Try AI Doubt Solver</h3>
                <p className="text-muted-foreground mb-4">Get instant explanations for any topic. Our AI is here to help 24/7.</p>
                <Link to="/doubt-solver">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="rounded-2xl shadow-lg bg-blue-accent hover:bg-blue-accent-dark">
                      Ask a Question <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </motion.div>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </AppLayout>
  );
};

export default Dashboard;
