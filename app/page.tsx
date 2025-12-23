import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"
import { Search, BookOpen, Users, Award, TrendingUp } from "lucide-react"
import { mockClasses, mockUsers } from "@/lib/mock-data"
import { ClassCard } from "@/components/class-card"

export default function HomePage() {
  const featuredClasses = mockClasses.slice(0, 3)
  const topTutors = mockUsers.filter((u) => u.role === "tutor").slice(0, 3)

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-primary/5 to-background">
        <div className="container max-w-6xl">
          <div className="text-center space-y-6 mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-balance text-foreground">
              Learn Anything, Anytime with Expert Tutors
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Connect with qualified tutors for personalized learning experiences across all subjects
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search for classes, subjects, or tutors..." className="pl-10 h-12" />
              </div>
              <Button size="lg" className="h-12 px-8" asChild>
                <Link href="/browse">Browse Classes</Link>
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            {[
              { icon: BookOpen, label: "Classes", value: "500+" },
              { icon: Users, label: "Students", value: "10K+" },
              { icon: Award, label: "Tutors", value: "200+" },
              { icon: TrendingUp, label: "Success Rate", value: "95%" },
            ].map((stat) => (
              <Card key={stat.label}>
                <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                  <stat.icon className="h-8 w-8 text-primary mb-2" />
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Classes */}
      <section className="py-16 px-4">
        <div className="container max-w-7xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Featured Classes</h2>
              <p className="text-muted-foreground">Popular courses this week</p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/browse">View All</Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredClasses.map((classData) => (
              <ClassCard key={classData.id} classData={classData} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Browse & Search",
                description: "Find the perfect class that matches your learning goals and schedule",
              },
              {
                step: "2",
                title: "Book Your Session",
                description: "Select a time that works for you and complete your booking securely",
              },
              {
                step: "3",
                title: "Start Learning",
                description: "Join your class and begin your learning journey with expert tutors",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground text-xl font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Tutors */}
      <section className="py-16 px-4">
        <div className="container max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Top Rated Tutors</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {topTutors.map((tutor) => (
              <Card key={tutor.id}>
                <CardContent className="pt-6 text-center">
                  <div className="w-24 h-24 rounded-full bg-muted mx-auto mb-4 overflow-hidden">
                    {tutor.avatar && (
                      <img
                        src={tutor.avatar || "/placeholder.svg"}
                        alt={tutor.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-1">{tutor.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{tutor.expertise?.join(", ")}</p>
                  <div className="flex items-center justify-center gap-1 text-sm mb-4">
                    <span className="font-medium">{tutor.rating}</span>
                    <span className="text-muted-foreground">({tutor.totalReviews} reviews)</span>
                  </div>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href={`/tutor/${tutor.id}`}>View Profile</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Ready to Start Your Learning Journey?</h2>
          <p className="text-lg mb-8 text-pretty opacity-90">
            Join thousands of students already learning with EduBook
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/browse">Browse Classes</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link href="/become-tutor">Become a Tutor</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-muted/30 border-t border-border">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">About EduBook</h3>
              <p className="text-sm text-muted-foreground">
                Connecting students with qualified tutors for personalized learning experiences.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">For Students</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/browse" className="hover:text-foreground">
                    Browse Classes
                  </Link>
                </li>
                <li>
                  <Link href="/tutors" className="hover:text-foreground">
                    Find Tutors
                  </Link>
                </li>
                <li>
                  <Link href="/how-it-works" className="hover:text-foreground">
                    How It Works
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">For Tutors</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/become-tutor" className="hover:text-foreground">
                    Become a Tutor
                  </Link>
                </li>
                <li>
                  <Link href="/tutor-resources" className="hover:text-foreground">
                    Resources
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-foreground">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/help" className="hover:text-foreground">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 EduBook. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
