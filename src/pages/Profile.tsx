import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Settings, Award, Bell, Lock } from "lucide-react";

const Profile = () => {
  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      
      <main className="flex-1 ml-64 px-8 py-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Header */}
          <div className="animate-fade-in">
            <h1 className="text-4xl font-bold tracking-tight mb-2">Profile & Settings</h1>
            <p className="text-muted-foreground text-lg">Manage your account and preferences</p>
          </div>

          {/* Profile Card */}
          <div className="glass-strong rounded-2xl p-8 animate-fade-in">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center">
                <User className="w-12 h-12" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold">John Doe</h2>
                <p className="text-muted-foreground">john.doe@example.com</p>
                <div className="flex items-center space-x-4 mt-3">
                  <div className="text-sm">
                    <span className="font-semibold">47</span>
                    <span className="text-muted-foreground ml-1">Quizzes</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold">84%</span>
                    <span className="text-muted-foreground ml-1">Avg Score</span>
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold">#142</span>
                    <span className="text-muted-foreground ml-1">Rank</span>
                  </div>
                </div>
              </div>
              <Button variant="outline" className="interactive rounded-xl glass">
                Edit Profile
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="account" className="space-y-6">
            <TabsList className="glass-strong rounded-2xl p-2 h-auto">
              <TabsTrigger value="account" className="rounded-xl px-6 py-3">
                <User className="w-4 h-4 mr-2" />
                Account
              </TabsTrigger>
              <TabsTrigger value="preferences" className="rounded-xl px-6 py-3">
                <Settings className="w-4 h-4 mr-2" />
                Preferences
              </TabsTrigger>
              <TabsTrigger value="achievements" className="rounded-xl px-6 py-3">
                <Award className="w-4 h-4 mr-2" />
                Achievements
              </TabsTrigger>
            </TabsList>

            <TabsContent value="account" className="space-y-6">
              <div className="glass-strong rounded-2xl p-8 space-y-6">
                <h3 className="text-xl font-semibold">Account Information</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input 
                      id="firstName" 
                      defaultValue="John"
                      className="rounded-xl bg-background/50 border-border/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input 
                      id="lastName" 
                      defaultValue="Doe"
                      className="rounded-xl bg-background/50 border-border/50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email"
                    defaultValue="john.doe@example.com"
                    className="rounded-xl bg-background/50 border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <textarea 
                    id="bio"
                    rows={4}
                    placeholder="Tell us about yourself..."
                    className="w-full rounded-xl bg-background/50 border border-border/50 p-3 focus:border-primary transition-all resize-none"
                  />
                </div>

                <Button className="interactive rounded-xl">
                  Save Changes
                </Button>
              </div>

              <div className="glass-strong rounded-2xl p-8 space-y-6">
                <div className="flex items-center space-x-2">
                  <Lock className="w-5 h-5" />
                  <h3 className="text-xl font-semibold">Security</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="premium-card p-4 flex items-center justify-between">
                    <div>
                      <div className="font-semibold">Password</div>
                      <div className="text-sm text-muted-foreground">Last changed 3 months ago</div>
                    </div>
                    <Button variant="outline" className="interactive rounded-xl glass">
                      Change
                    </Button>
                  </div>

                  <div className="premium-card p-4 flex items-center justify-between">
                    <div>
                      <div className="font-semibold">Two-Factor Authentication</div>
                      <div className="text-sm text-muted-foreground">Add an extra layer of security</div>
                    </div>
                    <Button variant="outline" className="interactive rounded-xl glass">
                      Enable
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="preferences" className="space-y-6">
              <div className="glass-strong rounded-2xl p-8 space-y-6">
                <h3 className="text-xl font-semibold flex items-center">
                  <Bell className="w-5 h-5 mr-2" />
                  Notifications
                </h3>
                
                <div className="space-y-4">
                  {[
                    { title: "Quiz Reminders", description: "Get reminded to practice daily" },
                    { title: "Performance Updates", description: "Weekly summary of your progress" },
                    { title: "New Features", description: "Updates about new platform features" },
                    { title: "Achievement Unlocked", description: "When you earn a new badge" },
                  ].map((item, index) => (
                    <div key={index} className="premium-card p-4 flex items-center justify-between interactive">
                      <div>
                        <div className="font-semibold">{item.title}</div>
                        <div className="text-sm text-muted-foreground">{item.description}</div>
                      </div>
                      <label className="relative inline-block w-12 h-6">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-full h-full bg-muted rounded-full peer-checked:bg-primary transition-colors cursor-pointer"></div>
                        <div className="absolute left-1 top-1 w-4 h-4 bg-background rounded-full transition-transform peer-checked:translate-x-6"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-strong rounded-2xl p-8 space-y-6">
                <h3 className="text-xl font-semibold">Learning Preferences</h3>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Preferred Exam Type</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {["JEE", "NEET", "Coding", "SAT", "UPSC", "Custom"].map((exam) => (
                        <button key={exam} className="premium-card p-3 text-sm interactive">
                          {exam}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Daily Goal</Label>
                    <Input 
                      type="number"
                      defaultValue="5"
                      className="rounded-xl bg-background/50 border-border/50"
                    />
                    <p className="text-sm text-muted-foreground">Quizzes per day</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="achievements" className="space-y-6">
              <div className="glass-strong rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-6">Your Achievements</h3>
                
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { title: "First Quiz", description: "Complete your first quiz", unlocked: true },
                    { title: "10 Day Streak", description: "Practice 10 days in a row", unlocked: true },
                    { title: "Perfect Score", description: "Score 100% on a quiz", unlocked: true },
                    { title: "50 Quizzes", description: "Complete 50 quizzes", unlocked: false },
                    { title: "Top 100", description: "Reach top 100 rank", unlocked: false },
                    { title: "Subject Master", description: "90%+ in all subjects", unlocked: false },
                  ].map((achievement, index) => (
                    <div 
                      key={index}
                      className={`premium-card p-6 space-y-3 ${!achievement.unlocked && "opacity-50"}`}
                    >
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                        <Award className={`w-8 h-8 ${achievement.unlocked ? "text-primary" : "text-muted-foreground"}`} />
                      </div>
                      <div className="text-center">
                        <div className="font-semibold">{achievement.title}</div>
                        <div className="text-sm text-muted-foreground mt-1">{achievement.description}</div>
                      </div>
                      {achievement.unlocked && (
                        <div className="text-xs text-center text-primary font-medium">Unlocked!</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Profile;
