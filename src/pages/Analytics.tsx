import { Sidebar } from "@/components/Sidebar";
import { TrendingUp, TrendingDown, Target, Brain, Clock, Award } from "lucide-react";
import analyticsImage from "@/assets/analytics-abstract.jpg";

const Analytics = () => {
  const performanceByTopic = [
    { topic: "Mechanics", score: 85, questions: 120, trend: "up" },
    { topic: "Cell Biology", score: 92, questions: 95, trend: "up" },
    { topic: "Data Structures", score: 78, questions: 150, trend: "down" },
    { topic: "Organic Chemistry", score: 73, questions: 88, trend: "up" },
    { topic: "Thermodynamics", score: 88, questions: 102, trend: "up" },
  ];

  const weeklyProgress = [
    { day: "Mon", score: 75 },
    { day: "Tue", score: 78 },
    { day: "Wed", score: 82 },
    { day: "Thu", score: 80 },
    { day: "Fri", score: 85 },
    { day: "Sat", score: 88 },
    { day: "Sun", score: 90 },
  ];

  const stats = [
    { label: "Overall Score", value: "84%", icon: Target, change: "+5%", positive: true },
    { label: "Tests Completed", value: "47", icon: Brain, change: "+12", positive: true },
    { label: "Study Hours", value: "23h", icon: Clock, change: "+8h", positive: true },
    { label: "Achievement Rank", value: "#142", icon: Award, change: "+24", positive: true },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      
      <main className="flex-1 ml-64 px-8 py-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="animate-fade-in">
            <h1 className="text-4xl font-bold tracking-tight mb-2">Performance Analytics</h1>
            <p className="text-muted-foreground text-lg">Track your progress and identify areas for improvement</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="premium-card p-6 space-y-3 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div className={`flex items-center text-sm ${stat.positive ? "text-green-600" : "text-red-600"}`}>
                    {stat.positive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                    {stat.change}
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold tracking-tight">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Weekly Progress Chart */}
          <div className="glass-strong rounded-2xl p-8 animate-fade-in">
            <h2 className="text-2xl font-bold mb-6">Weekly Progress</h2>
            <div className="space-y-6">
              <div className="flex items-end justify-between h-64 gap-4">
                {weeklyProgress.map((day, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center space-y-3">
                    <div className="w-full relative flex-1 flex items-end">
                      <div 
                        className="w-full bg-primary/20 rounded-t-xl hover:bg-primary/30 transition-all cursor-pointer"
                        style={{ height: `${day.score}%` }}
                      >
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-sm font-semibold">
                          {day.score}%
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">{day.day}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Performance by Topic */}
            <div className="glass-strong rounded-2xl p-8 animate-fade-in">
              <h2 className="text-2xl font-bold mb-6">Performance by Topic</h2>
              <div className="space-y-4">
                {performanceByTopic.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{item.topic}</span>
                        {item.trend === "up" ? (
                          <TrendingUp className="w-4 h-4 text-green-600" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-red-600" />
                        )}
                      </div>
                      <span className="font-semibold">{item.score}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item.questions} questions attempted
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weak Areas & Recommendations */}
            <div className="space-y-6">
              <div className="glass-strong rounded-2xl p-8 animate-fade-in">
                <h2 className="text-2xl font-bold mb-6">Areas to Improve</h2>
                <div className="space-y-4">
                  {[
                    { topic: "Organic Chemistry", score: 73, priority: "High" },
                    { topic: "Data Structures", score: 78, priority: "Medium" },
                    { topic: "Thermodynamics", score: 88, priority: "Low" },
                  ].map((item, index) => (
                    <div key={index} className="premium-card p-4 interactive">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">{item.topic}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          item.priority === "High" 
                            ? "bg-red-500/20 text-red-600" 
                            : item.priority === "Medium"
                            ? "bg-yellow-500/20 text-yellow-600"
                            : "bg-green-500/20 text-green-600"
                        }`}>
                          {item.priority} Priority
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>Current Score: {item.score}%</span>
                        <button className="text-primary hover:underline">Practice →</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="premium-card p-6 overflow-hidden">
                <img 
                  src={analyticsImage} 
                  alt="Analytics visualization" 
                  className="rounded-xl w-full h-48 object-cover opacity-50"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Analytics;
