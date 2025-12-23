import { redirect } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DollarSign,
  TrendingUp,
  Users,
  BookOpen,
  Calendar,
  Clock,
  Video,
  MapPin,
  MessageCircle,
  Edit,
  Plus,
} from "lucide-react"
import { getCurrentUser } from "@/lib/utils/auth"
import { getClassesByTutor, mockBookings, getUserById } from "@/lib/mock-data"
import Link from "next/link"

export default async function TutorDashboardPage() {
  const user = await getCurrentUser()

  if (!user || user.role !== "tutor") {
    redirect("/")
  }

  const tutorClasses = getClassesByTutor(user.id)
  const tutorBookings = mockBookings.filter((b) => {
    const classData = tutorClasses.find((c) => c.id === b.classId)
    return classData !== undefined
  })

  const totalRevenue = tutorBookings.filter((b) => b.paymentStatus === "paid").reduce((sum, b) => sum + b.price, 0)

  const totalStudents = new Set(tutorBookings.map((b) => b.studentId)).size

  const upcomingBookings = tutorBookings.filter((b) => b.status === "confirmed")

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <div className="container max-w-7xl py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Tutor Dashboard</h1>
            <p className="text-muted-foreground">Manage your classes and track your earnings</p>
          </div>
          <Button asChild>
            <Link href="/dashboard/tutor/class/new">
              <Plus className="h-4 w-4 mr-2" />
              Create New Class
            </Link>
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold text-foreground">${totalRevenue}</p>
                  <p className="text-xs text-muted-foreground mt-1">+12% from last month</p>
                </div>
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Students</p>
                  <p className="text-2xl font-bold text-foreground">{totalStudents}</p>
                  <p className="text-xs text-muted-foreground mt-1">Active learners</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Classes</p>
                  <p className="text-2xl font-bold text-foreground">{tutorClasses.length}</p>
                  <p className="text-xs text-muted-foreground mt-1">Published courses</p>
                </div>
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Rating</p>
                  <p className="text-2xl font-bold text-foreground">{user.rating || 0}</p>
                  <p className="text-xs text-muted-foreground mt-1">From {user.totalReviews || 0} reviews</p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList>
            <TabsTrigger value="bookings">Upcoming Bookings</TabsTrigger>
            <TabsTrigger value="classes">My Classes</TabsTrigger>
            <TabsTrigger value="earnings">Earnings</TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="space-y-4">
            {upcomingBookings.length > 0 ? (
              upcomingBookings.map((booking) => {
                const classData = tutorClasses.find((c) => c.id === booking.classId)
                const student = getUserById(booking.studentId)

                if (!classData || !student) return null

                const schedule = classData.schedule.find((s) => s.id === booking.scheduleId)

                return (
                  <Card key={booking.id}>
                    <CardContent className="pt-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="md:w-48 h-32 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={classData.coverImage || "/placeholder.svg"}
                            alt={classData.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 space-y-3">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="text-lg font-semibold text-foreground mb-1">{classData.title}</h3>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Avatar className="h-6 w-6">
                                  <AvatarImage src={student.avatar || "/placeholder.svg"} />
                                  <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span>{student.name}</span>
                                {student.grade && <Badge variant="outline">Grade {student.grade}</Badge>}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-semibold text-foreground">${booking.price}</div>
                              <Badge
                                variant={booking.paymentStatus === "paid" ? "default" : "secondary"}
                                className="capitalize mt-1"
                              >
                                {booking.paymentStatus}
                              </Badge>
                            </div>
                          </div>

                          {schedule && (
                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                <span>
                                  {new Date(schedule.startTime).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  })}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                <span>
                                  {new Date(schedule.startTime).toLocaleTimeString("en-US", {
                                    hour: "numeric",
                                    minute: "2-digit",
                                  })}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                {classData.format === "online" ? (
                                  <Video className="h-4 w-4" />
                                ) : (
                                  <MapPin className="h-4 w-4" />
                                )}
                                <span className="capitalize">{classData.format}</span>
                              </div>
                            </div>
                          )}

                          {booking.notes && (
                            <div className="p-3 bg-muted rounded-lg">
                              <p className="text-sm text-muted-foreground">
                                <span className="font-medium text-foreground">Student note:</span> {booking.notes}
                              </p>
                            </div>
                          )}

                          <div className="flex gap-2 pt-2">
                            {classData.format === "online" && (
                              <Button size="sm">
                                <Video className="h-4 w-4 mr-2" />
                                Start Class
                              </Button>
                            )}
                            <Button variant="outline" size="sm" className="bg-transparent">
                              <MessageCircle className="h-4 w-4 mr-2" />
                              Message Student
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })
            ) : (
              <Card>
                <CardContent className="pt-6 text-center py-12">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No Upcoming Bookings</h3>
                  <p className="text-muted-foreground">Your scheduled classes will appear here</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="classes" className="space-y-4">
            {tutorClasses.length > 0 ? (
              tutorClasses.map((classData) => {
                const spotsLeft = classData.maxStudents - classData.currentEnrollment
                const enrollmentPercentage = (classData.currentEnrollment / classData.maxStudents) * 100

                return (
                  <Card key={classData.id}>
                    <CardContent className="pt-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="md:w-48 h-32 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={classData.coverImage || "/placeholder.svg"}
                            alt={classData.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 space-y-3">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="text-lg font-semibold text-foreground">{classData.title}</h3>
                                <Badge
                                  variant={classData.status === "published" ? "default" : "secondary"}
                                  className="capitalize"
                                >
                                  {classData.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground line-clamp-2">{classData.description}</p>
                            </div>
                            <div className="text-right">
                              <div className="text-lg font-semibold text-foreground">${classData.price}</div>
                              <div className="text-xs text-muted-foreground">per session</div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              <span>{classData.duration} min</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4" />
                              <span>
                                {classData.currentEnrollment}/{classData.maxStudents} enrolled
                              </span>
                            </div>
                            <Badge variant="outline" className="capitalize">
                              {classData.level}
                            </Badge>
                            <Badge variant="outline" className="capitalize">
                              {classData.format}
                            </Badge>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">Enrollment</span>
                              <span className="font-medium text-foreground">{enrollmentPercentage.toFixed(0)}%</span>
                            </div>
                            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                              <div
                                className="h-full bg-primary transition-all"
                                style={{ width: `${enrollmentPercentage}%` }}
                              />
                            </div>
                          </div>

                          <div className="flex gap-2 pt-2">
                            <Button variant="outline" size="sm" className="bg-transparent" asChild>
                              <Link href={`/class/${classData.id}`}>View Public Page</Link>
                            </Button>
                            <Button variant="outline" size="sm" className="bg-transparent">
                              <Edit className="h-4 w-4 mr-2" />
                              Edit Class
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })
            ) : (
              <Card>
                <CardContent className="pt-6 text-center py-12">
                  <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No Classes Yet</h3>
                  <p className="text-muted-foreground mb-4">Create your first class to start teaching</p>
                  <Button asChild>
                    <Link href="/dashboard/tutor/class/new">
                      <Plus className="h-4 w-4 mr-2" />
                      Create Class
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="earnings">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-foreground mb-2">${totalRevenue}</div>
                  <p className="text-sm text-muted-foreground mb-6">Total earnings this month</p>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Completed sessions</span>
                      <span className="font-medium text-foreground">
                        {tutorBookings.filter((b) => b.status === "completed").length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Upcoming sessions</span>
                      <span className="font-medium text-foreground">{upcomingBookings.length}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Platform fee (15%)</span>
                      <span className="font-medium text-foreground">-${(totalRevenue * 0.15).toFixed(2)}</span>
                    </div>
                    <div className="border-t border-border pt-3 flex items-center justify-between">
                      <span className="font-semibold text-foreground">Net earnings</span>
                      <span className="text-2xl font-bold text-foreground">${(totalRevenue * 0.85).toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Payout Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Next payout</p>
                      <p className="text-2xl font-bold text-foreground">${(totalRevenue * 0.85).toFixed(2)}</p>
                      <p className="text-sm text-muted-foreground mt-1">Scheduled for January 15, 2025</p>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-sm font-medium text-foreground mb-1">Bank Account</p>
                      <p className="text-sm text-muted-foreground">••••••••1234</p>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      Update Payout Settings
                    </Button>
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
                  {tutorBookings
                    .filter((b) => b.paymentStatus === "paid")
                    .slice(0, 5)
                    .map((booking) => {
                      const classData = tutorClasses.find((c) => c.id === booking.classId)
                      const student = getUserById(booking.studentId)

                      return (
                        <div key={booking.id} className="flex items-center justify-between py-3 border-b border-border">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={student?.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{student?.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-foreground">{classData?.title}</p>
                              <p className="text-sm text-muted-foreground">{student?.name}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-foreground">+${booking.price}</p>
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
