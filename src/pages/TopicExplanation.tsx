import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Video, Zap, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

const TopicExplanation = () => {
  const [currentSection, setCurrentSection] = useState(0);

  const sections = [
    { title: "Introduction", content: "Understanding the fundamental concepts..." },
    { title: "Core Principles", content: "Deep dive into the key principles..." },
    { title: "Applications", content: "Real-world applications and examples..." },
    { title: "Advanced Topics", content: "Exploring advanced concepts..." },
  ];

  return (
    <AppLayout>
      <main className="px-6 lg:px-12 py-8 min-h-screen">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            <Button 
              variant="ghost" 
              className="interactive rounded-xl mb-4"
              onClick={() => window.history.back()}
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">
              Newton's Laws of Motion
            </h1>
            <p className="text-muted-foreground text-lg">
              Master the fundamental principles of classical mechanics
            </p>
          </motion.div>

          {/* Main Content Tabs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Tabs defaultValue="text" className="space-y-6">
              <TabsList className="glass-strong rounded-2xl p-2 h-auto border-2 border-border/50">
                <TabsTrigger value="text" className="rounded-xl px-6 py-3">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Text
                </TabsTrigger>
                <TabsTrigger value="video" className="rounded-xl px-6 py-3">
                  <Video className="w-4 h-4 mr-2" />
                  Video
                </TabsTrigger>
                <TabsTrigger value="interactive" className="rounded-xl px-6 py-3">
                  <Zap className="w-4 h-4 mr-2" />
                  Interactive
                </TabsTrigger>
              </TabsList>

              {/* Text Content */}
              <TabsContent value="text" className="space-y-6">
                <div className="grid lg:grid-cols-4 gap-6">
                  {/* Navigation Sidebar */}
                  <div className="lg:col-span-1 space-y-2">
                    <div className="glass-strong rounded-2xl p-4 sticky top-24 border-2 border-border/50">
                      <h3 className="font-semibold mb-4">Contents</h3>
                      {sections.map((section, index) => (
                        <motion.button
                          key={index}
                          whileHover={{ x: 4 }}
                          onClick={() => setCurrentSection(index)}
                          className={`w-full text-left px-4 py-2.5 rounded-xl transition-all mb-2 ${
                            currentSection === index
                              ? "bg-primary text-primary-foreground"
                              : "hover:bg-accent/50 text-muted-foreground"
                          }`}
                        >
                          <div className="text-sm font-medium">{section.title}</div>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Main Text Content */}
                  <div className="lg:col-span-3 space-y-6">
                    <motion.div
                      key={currentSection}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className="glass-strong rounded-3xl p-8 border-2 border-border/50"
                    >
                      <h2 className="text-3xl font-bold mb-6">{sections[currentSection].title}</h2>
                      
                      <div className="prose prose-lg max-w-none space-y-6">
                        <p className="text-muted-foreground leading-relaxed">
                          {sections[currentSection].content}
                        </p>

                        <div className="premium-card p-6 my-6 border-l-4 border-primary">
                          <h4 className="font-semibold mb-2">Key Concept</h4>
                          <p className="text-muted-foreground">
                            Every action has an equal and opposite reaction. This fundamental principle
                            governs all interactions between objects in classical mechanics.
                          </p>
                        </div>

                        <p className="text-muted-foreground leading-relaxed">
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                          incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                          exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="premium-card p-5">
                            <h5 className="font-semibold mb-2">Example 1</h5>
                            <p className="text-sm text-muted-foreground">
                              A ball thrown upward experiences gravitational force...
                            </p>
                          </div>
                          <div className="premium-card p-5">
                            <h5 className="font-semibold mb-2">Example 2</h5>
                            <p className="text-sm text-muted-foreground">
                              When a car accelerates, passengers feel pushed back...
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Navigation Buttons */}
                      <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
                        <Button
                          variant="outline"
                          onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
                          disabled={currentSection === 0}
                          className="interactive rounded-xl glass"
                        >
                          <ChevronLeft className="w-4 h-4 mr-2" />
                          Previous
                        </Button>
                        <div className="text-sm text-muted-foreground">
                          {currentSection + 1} of {sections.length}
                        </div>
                        <Button
                          variant="outline"
                          onClick={() => setCurrentSection(Math.min(sections.length - 1, currentSection + 1))}
                          disabled={currentSection === sections.length - 1}
                          className="interactive rounded-xl glass"
                        >
                          Next
                          <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </TabsContent>

              {/* Video Content */}
              <TabsContent value="video" className="space-y-6">
                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <div className="glass-strong rounded-3xl overflow-hidden border-2 border-border/50">
                      <div className="aspect-video bg-muted flex items-center justify-center">
                        <div className="text-center space-y-4">
                          <Video className="w-16 h-16 mx-auto text-muted-foreground" />
                          <p className="text-muted-foreground">Video player placeholder</p>
                          <Button className="interactive rounded-xl">
                            Play Video
                          </Button>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-2xl font-bold mb-2">Introduction to Newton's Laws</h3>
                        <p className="text-muted-foreground mb-4">Duration: 12:34</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Comprehensive video explanation covering all three laws of motion with
                          real-world examples and animations.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="glass-strong rounded-2xl p-4 border-2 border-border/50">
                      <h4 className="font-semibold mb-4">Related Videos</h4>
                      {[1, 2, 3].map((item) => (
                        <motion.button
                          key={item}
                          whileHover={{ x: 4 }}
                          className="w-full premium-card p-3 mb-3 text-left group"
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-16 h-12 rounded-lg bg-muted flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium truncate">
                                Video {item}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                8:42
                              </div>
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Interactive Content */}
              <TabsContent value="interactive" className="space-y-6">
                <div className="glass-strong rounded-3xl p-8 border-2 border-border/50">
                  <h2 className="text-3xl font-bold mb-6">Interactive Simulation</h2>
                  
                  <div className="aspect-video bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl flex items-center justify-center border-2 border-border/50 mb-6">
                    <div className="text-center space-y-4">
                      <motion.div
                        animate={{ 
                          y: [0, -20, 0],
                          rotate: [0, 360, 0]
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <Zap className="w-16 h-16 mx-auto text-primary" />
                      </motion.div>
                      <p className="text-muted-foreground">Interactive animation placeholder</p>
                      <Button className="interactive rounded-xl">
                        Start Simulation
                      </Button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    {["Velocity", "Acceleration", "Force"].map((control, index) => (
                      <div key={index} className="premium-card p-4">
                        <label className="text-sm font-medium mb-2 block">{control}</label>
                        <input 
                          type="range" 
                          className="w-full"
                          min="0"
                          max="100"
                          defaultValue="50"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>

          {/* Practice Quiz CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="premium-card p-8 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">Test Your Understanding</h3>
                <p className="text-muted-foreground">
                  Take a quick quiz on Newton's Laws to reinforce your learning
                </p>
              </div>
              <Button className="interactive rounded-xl shadow-lg">
                Start Quiz
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </main>
    </AppLayout>
  );
};

export default TopicExplanation;
