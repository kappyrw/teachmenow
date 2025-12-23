import { redirect } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DollarSign,
  Users,
  BookOpen,
  TrendingUp,
  CheckCircle,
  XCircle,
  AlertCircle,
  BarChart3,
  UserCheck,
  GraduationCap,
} from "lucide-react"
import { getCurrentUser } from "@/lib/utils/auth"
import { mockUsers, mockClasses, mockBookings } from "@/lib/mock-data"

export default async function AdminDashboardPage() {
  const user = await getCurrentUser()

  if (!user || user.role !== "admin") {
    redirect("/")
  }

  const totalRevenue = mockBookings.filter((b) => b.paymentStatus === "paid").reduce((sum, b) => sum + b.price, 0)
  const platformFee = totalRevenue * 0.15
  const totalUsers = mockUsers.length
  const totalClasses = mockClasses.length
  const activeClasses = mockClasses.filter((c) => c.status === "published").length

  const students = mockUsers.filter((u) => u.role === "student")
  const tutors = mockUsers.filter((u) => u.role === "tutor")
  const verifiedTutors = tutors.filter((t) => t.verified)

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <div className="container max-w-7xl py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Platform overview and management</p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Platform Revenue</p>
                  <p className="text-2xl font-bold text-foreground">${platformFee.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground mt-1">15% commission</p>
                </div>
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold text-foreground">{totalUsers}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {students.length} students, {tutors.length} tutors
                  </p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Classes</p>
                  <p className="text-2xl font-bold text-foreground">{totalClasses}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activeClasses} active</p>
                </div>
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Growth Rate</p>
                  <p className="text-2xl font-bold text-foreground">+18%</p>
                  <p className="text-xs text-muted-foreground mt-1">vs last month</p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="classes">Classes</TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Platform Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Users className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Total Students</p>
                          <p className="text-sm text-muted-foreground">Active learners</p>
                        </div>
                      </div>
                      <span className="text-2xl font-bold text-foreground">{students.length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                          <GraduationCap className="h-5 w-5 text-accent" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Total Tutors</p>
                          <p className="text-sm text-muted-foreground">{verifiedTutors.length} verified</p>
                        </div>
                      </div>
                      <span className="text-2xl font-bold text-foreground">{tutors.length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-chart-2/10 flex items-center justify-center">
                          <BookOpen className="h-5 w-5 text-chart-2" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Published Classes</p>
                          <p className="text-sm text-muted-foreground">Live on platform</p>
                        </div>
                      </div>
                      <span className="text-2xl font-bold text-foreground">{activeClasses}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-chart-3/10 flex items-center justify-center">
                          <BarChart3 className="h-5 w-5 text-chart-3" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Total Bookings</p>
                          <p className="text-sm text-muted-foreground">All time</p>
                        </div>
                      </div>
                      <span className="text-2xl font-bold text-foreground">{mockBookings.length}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Revenue Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Total Volume</span>
                        <span className="text-sm font-medium text-foreground">${totalRevenue.toFixed(2)}</span>
                      </div>
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: "100%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Platform Fee (15%)</span>
                        <span className="text-sm font-medium text-foreground">${platformFee.toFixed(2)}</span>
                      </div>
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-accent" style={{ width: "15%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Tutor Earnings (85%)</span>
                        <span className="text-sm font-medium text-foreground">${(totalRevenue * 0.85).toFixed(2)}</span>
                      </div>
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-chart-2" style={{ width: "85%" }} />
                      </div>
                    </div>
                    <div className="border-t border-border pt-4 mt-4">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-foreground">Monthly Average</span>
                        <span className="text-xl font-bold text-foreground">${(platformFee / 1).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Pending Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="h-5 w-5 text-yellow-500" />
                      <div>
                        <p className="font-medium text-foreground">Tutor Verification Requests</p>
                        <p className="text-sm text-muted-foreground">2 tutors waiting for approval</p>
                      </div>
                    </div>
                    <Button size="sm">Review</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="h-5 w-5 text-yellow-500" />
                      <div>
                        <p className="font-medium text-foreground">Class Moderation</p>
                        <p className="text-sm text-muted-foreground">3 classes pending review</p>
                      </div>
                    </div>
                    <Button size="sm">Review</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="h-5 w-5 text-yellow-500" />
                      <div>
                        <p className="font-medium text-foreground">Reported Issues</p>
                        <p className="text-sm text-muted-foreground">1 report requiring attention</p>
                      </div>
                    </div>
                    <Button size="sm">Review</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground">User Management</h3>
                <p className="text-sm text-muted-foreground">Manage all platform users</p>
              </div>
            </div>

            {mockUsers.map((userData) => (
              <Card key={userData.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={userData.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{userData.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-foreground">{userData.name}</h4>
                          <Badge variant="outline" className="capitalize">
                            {userData.role}
                          </Badge>
                          {userData.verified && (
                            <Badge variant="default">
                              <UserCheck className="h-3 w-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{userData.email}</p>
                        {userData.role === "tutor" && userData.expertise && (
                          <div className="flex gap-1 mt-2">
                            {userData.expertise.slice(0, 3).map((skill) => (
                              <Badge key={skill} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="bg-transparent">
                        View Profile
                      </Button>
                      <Button variant="outline" size="sm" className="bg-transparent">
                        Contact
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="classes" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Class Management</h3>
                <p className="text-sm text-muted-foreground">Review and moderate classes</p>
              </div>
            </div>

            {mockClasses.map((classData) => {
              const tutor = mockUsers.find((u) => u.id === classData.tutorId)
              const enrollmentPercentage = (classData.currentEnrollment / classData.maxStudents) * 100

              return (
                <Card key={classData.id}>
                  <CardContent className="pt-6">
                    <div className="flex gap-6">
                      <div className="w-48 h-32 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={classData.coverImage || "/placeholder.svg"}
                          alt={classData.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold text-foreground">{classData.title}</h4>
                              <Badge
                                variant={classData.status === "published" ? "default" : "secondary"}
                                className="capitalize"
                              >
                                {classData.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{tutor?.name}</p>
                            <div className="flex gap-2">
                              <Badge variant="outline">{classData.subject}</Badge>
                              <Badge variant="outline" className="capitalize">
                                {classData.level}
                              </Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-semibold text-foreground">${classData.price}</div>
                            <div className="text-xs text-muted-foreground">per session</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>
                            {classData.currentEnrollment}/{classData.maxStudents} enrolled
                          </span>
                          <span>•</span>
                          <span>{classData.duration} min</span>
                          <span>•</span>
                          <span className="capitalize">{classData.format}</span>
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">Enrollment</span>
                            <span className="font-medium text-foreground">{enrollmentPercentage.toFixed(0)}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary transition-all"
                              style={{ width: `${enrollmentPercentage}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex gap-2">
                          {classData.status !== "published" && (
                            <>
                              <Button size="sm" variant="default">
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Approve
                              </Button>
                              <Button size="sm" variant="destructive">
                                <XCircle className="h-4 w-4 mr-2" />
                                Reject
                              </Button>
                            </>
                          )}
                          <Button size="sm" variant="outline" className="bg-transparent">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </TabsContent>

          <TabsContent value="revenue">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Total Transaction Volume</p>
                      <p className="text-4xl font-bold text-foreground">${totalRevenue.toFixed(2)}</p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <span className="text-sm font-medium text-foreground">Platform Fee (15%)</span>
                        <span className="text-lg font-bold text-foreground">${platformFee.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <span className="text-sm font-medium text-foreground">Tutor Payouts (85%)</span>
                        <span className="text-lg font-bold text-foreground">${(totalRevenue * 0.85).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Performing Tutors</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {tutors.slice(0, 5).map((tutor, index) => {
                      const tutorRevenue = mockBookings
                        .filter((b) => {
                          const classData = mockClasses.find((c) => c.id === b.classId)
                          return classData?.tutorId === tutor.id && b.paymentStatus === "paid"
                        })
                        .reduce((sum, b) => sum + b.price, 0)

                      return (
                        <div
                          key={tutor.id}
                          className="flex items-center justify-between p-3 border border-border rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <div className="font-semibold text-foreground w-6">#{index + 1}</div>
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={tutor.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{tutor.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-foreground">{tutor.name}</p>
                              <p className="text-xs text-muted-foreground">{tutor.expertise?.[0]}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-foreground">${tutorRevenue.toFixed(2)}</p>
                            <p className="text-xs text-muted-foreground">revenue</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockBookings
                    .filter((b) => b.paymentStatus === "paid")
                    .slice(0, 10)
                    .map((booking) => {
                      const classData = mockClasses.find((c) => c.id === booking.classId)
                      const student = mockUsers.find((u) => u.id === booking.studentId)
                      const tutor = classData ? mockUsers.find((u) => u.id === classData.tutorId) : null

                      return (
                        <div key={booking.id} className="flex items-center justify-between py-3 border-b border-border">
                          <div className="flex items-center gap-3 flex-1">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={student?.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{student?.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-foreground">{classData?.title}</p>
                              <p className="text-sm text-muted-foreground">
                                {student?.name} → {tutor?.name}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-foreground">${booking.price}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(booking.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
