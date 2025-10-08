import { PublicLayout } from "@/components/PublicLayout";
import { Button } from "@/components/ui/button";
import { BookOpen, Brain, Target, TrendingUp, Lightbulb, Sparkles, CheckCircle2, ArrowRight, Clock, Award, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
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

const UserManual = () => {
  return (
    <PublicLayout>
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-accent-light/30 to-background pointer-events-none" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center space-y-6 mb-16"
          >
            <motion.div
              variants={fadeIn}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-accent-light border border-blue-accent/20"
            >
              <BookOpen className="w-4 h-4 text-blue-accent" />
              <span className="text-sm font-medium text-foreground">Complete Guide</span>
            </motion.div>
            <motion.h1
              variants={fadeIn}
              className="text-5xl lg:text-6xl font-bold tracking-tight"
            >
              QuizMaster User Manual
            </motion.h1>
            <motion.p
              variants={fadeIn}
              className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            >
              Learn how to maximize your study effectiveness with our AI-powered platform
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div
              variants={fadeIn}
              className="premium-card p-10 border-2 border-blue-accent/20 bg-gradient-to-br from-blue-accent-light/30 to-background"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-accent flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-3">The Golden Rule of Learning</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    For maximum effectiveness, always study a topic first before using QuizMaster.
                    Our platform is designed to reinforce and test what you've already learned, not to
                    replace your initial learning process.
                  </p>
                </div>
              </div>
              <div className="glass-strong rounded-2xl p-6 border border-border/50">
                <h3 className="text-xl font-semibold mb-4">Why This Approach Works</h3>
                <div className="space-y-3">
                  {[
                    "Active recall (testing yourself) is proven to be 2-3x more effective than passive reading",
                    "You build confidence by validating your understanding immediately",
                    "Mistakes made during practice create stronger memory traces",
                    "Spaced repetition through regular testing leads to long-term retention"
                  ].map((point, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="premium-card p-10 border-2 border-border/50"
            >
              <h2 className="text-3xl font-bold mb-8 flex items-center">
                <span className="w-10 h-10 rounded-xl bg-blue-accent-light flex items-center justify-center mr-4">
                  <span className="text-xl font-bold text-blue-accent">1</span>
                </span>
                Getting Started
              </h2>

              <div className="space-y-6">
                <div className="glass-strong rounded-2xl p-6 border border-border/50">
                  <h3 className="text-xl font-semibold mb-3 flex items-center">
                    <Brain className="w-5 h-5 text-blue-accent mr-2" />
                    Study Phase (Most Important)
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Before using QuizMaster, thoroughly study your topic using your preferred learning resources:
                  </p>
                  <ul className="space-y-2 ml-4">
                    <li className="text-muted-foreground">📚 Textbooks and study materials</li>
                    <li className="text-muted-foreground">🎓 Classroom lectures or online courses</li>
                    <li className="text-muted-foreground">📝 Notes and summaries</li>
                    <li className="text-muted-foreground">🎥 Educational videos</li>
                  </ul>
                  <div className="mt-4 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                    <p className="text-sm font-medium text-yellow-900 dark:text-yellow-200">
                      ⏰ Recommended: Spend at least 30-60 minutes studying before testing yourself
                    </p>
                  </div>
                </div>

                <div className="glass-strong rounded-2xl p-6 border border-border/50">
                  <h3 className="text-xl font-semibold mb-3">Create Your Account</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Sign up for a free account to start tracking your progress and accessing all features.
                  </p>
                  <Link to="/auth/signup">
                    <Button className="rounded-xl">
                      Get Started Free
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="premium-card p-10 border-2 border-border/50"
            >
              <h2 className="text-3xl font-bold mb-8 flex items-center">
                <span className="w-10 h-10 rounded-xl bg-blue-accent-light flex items-center justify-center mr-4">
                  <span className="text-xl font-bold text-blue-accent">2</span>
                </span>
                Core Features
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="premium-card p-6 border border-border/50">
                  <div className="w-12 h-12 rounded-xl bg-blue-accent-light flex items-center justify-center mb-4">
                    <Brain className="w-6 h-6 text-blue-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Quiz Generator</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Create personalized quizzes instantly after studying a topic.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Choose your subject (JEE, NEET, Maths, etc.)</li>
                    <li>• Select difficulty level</li>
                    <li>• Pick number of questions</li>
                    <li>• Get AI-generated questions instantly</li>
                  </ul>
                </div>

                <div className="premium-card p-6 border border-border/50">
                  <div className="w-12 h-12 rounded-xl bg-blue-accent-light flex items-center justify-center mb-4">
                    <Clock className="w-6 h-6 text-blue-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Mock Tests</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Simulate real exam conditions with timed tests.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Realistic exam environment</li>
                    <li>• Time pressure simulation</li>
                    <li>• Comprehensive scoring</li>
                    <li>• Detailed answer explanations</li>
                  </ul>
                </div>

                <div className="premium-card p-6 border border-border/50">
                  <div className="w-12 h-12 rounded-xl bg-blue-accent-light flex items-center justify-center mb-4">
                    <TrendingUp className="w-6 h-6 text-blue-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Analytics Dashboard</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Track your performance and identify improvement areas.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Performance trends over time</li>
                    <li>• Topic-wise breakdown</li>
                    <li>• Weak area identification</li>
                    <li>• Study recommendations</li>
                  </ul>
                </div>

                <div className="premium-card p-6 border border-border/50">
                  <div className="w-12 h-12 rounded-xl bg-blue-accent-light flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-blue-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">AI Doubt Solver</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Get instant answers to your questions 24/7.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Ask any academic question</li>
                    <li>• Detailed step-by-step solutions</li>
                    <li>• Multiple explanation formats</li>
                    <li>• Available anytime</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="premium-card p-10 border-2 border-border/50"
            >
              <h2 className="text-3xl font-bold mb-8 flex items-center">
                <span className="w-10 h-10 rounded-xl bg-blue-accent-light flex items-center justify-center mr-4">
                  <span className="text-xl font-bold text-blue-accent">3</span>
                </span>
                Recommended Study Workflow
              </h2>

              <div className="space-y-4">
                {[
                  {
                    title: "Study (30-60 minutes)",
                    desc: "Read textbooks, watch lectures, or review notes to understand the concept thoroughly.",
                    icon: BookOpen,
                    color: "bg-blue-500"
                  },
                  {
                    title: "Immediate Practice (10-15 minutes)",
                    desc: "Generate a quiz on QuizMaster to test what you just learned. This reinforces memory.",
                    icon: Target,
                    color: "bg-green-500"
                  },
                  {
                    title: "Review Mistakes (5-10 minutes)",
                    desc: "Carefully review any questions you got wrong. Understand why the correct answer is right.",
                    icon: Lightbulb,
                    color: "bg-yellow-500"
                  },
                  {
                    title: "Spaced Repetition (Next Day)",
                    desc: "Return to the same topic after 24 hours and take another quiz to cement long-term memory.",
                    icon: Clock,
                    color: "bg-purple-500"
                  },
                  {
                    title: "Weekly Mock Tests",
                    desc: "Take full-length mock tests every week to practice exam conditions and time management.",
                    icon: Award,
                    color: "bg-red-500"
                  }
                ].map((step, index) => (
                  <div key={index} className="flex items-start space-x-4 glass-strong rounded-2xl p-6 border border-border/50">
                    <div className={`w-12 h-12 rounded-xl ${step.color} flex items-center justify-center flex-shrink-0`}>
                      <step.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="premium-card p-10 border-2 border-border/50"
            >
              <h2 className="text-3xl font-bold mb-8 flex items-center">
                <span className="w-10 h-10 rounded-xl bg-blue-accent-light flex items-center justify-center mr-4">
                  <span className="text-xl font-bold text-blue-accent">4</span>
                </span>
                Pro Tips for Success
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Consistency Over Intensity",
                    tip: "30 minutes daily is better than 5 hours once a week. Build a regular study habit."
                  },
                  {
                    title: "Focus on Understanding",
                    tip: "Don't just memorize answers. Understand the logic behind each solution."
                  },
                  {
                    title: "Track Your Progress",
                    tip: "Regularly check your analytics to identify weak topics and focus your efforts."
                  },
                  {
                    title: "Use All Features",
                    tip: "Combine quizzes, mock tests, and doubt solver for comprehensive preparation."
                  },
                  {
                    title: "Learn From Mistakes",
                    tip: "Every wrong answer is a learning opportunity. Review them carefully."
                  },
                  {
                    title: "Simulate Real Exams",
                    tip: "Practice with timed mock tests regularly to improve speed and accuracy."
                  }
                ].map((item, index) => (
                  <div key={index} className="glass-strong rounded-2xl p-6 border border-border/50">
                    <div className="flex items-start space-x-3">
                      <Sparkles className="w-5 h-5 text-blue-accent mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-2">{item.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.tip}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="premium-card p-10 border-2 border-blue-accent/20 bg-gradient-to-br from-blue-accent-light/30 to-background text-center"
            >
              <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Follow this guide and watch your exam scores soar. Remember: Study first, test second, master always.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/auth/signup">
                  <Button size="lg" className="rounded-2xl px-8 py-6 text-lg shadow-xl">
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button size="lg" variant="outline" className="rounded-2xl px-8 py-6 text-lg glass border-2">
                    View Dashboard
                  </Button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default UserManual;
