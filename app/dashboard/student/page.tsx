import { redirect } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, Video, MapPin, MessageCircle, Star, BookOpen } from "lucide-react"
import { getCurrentUser } from "@/lib/utils/auth"
import { getBookingsByStudent, getClassById, getUserById } from "@/lib/mock-data"
import { ReviewForm } from "@/components/review-form"

export default async function StudentDashboardPage() {
  const user = await getCurrentUser()

  if (!user || user.role !== "student") {
    redirect("/")
  }

  const bookings = getBookingsByStudent(user.id)
  const upcomingBookings = bookings.filter((b) => b.status === "confirmed")
  const completedBookings = bookings.filter((b) => b.status === "completed")

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <div className="container max-w-7xl py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">My Learning Dashboard</h1>
          <p className="text-muted-foreground">Track your classes and progress</p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <BookOpen className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">{upcomingBookings.length}</div>
                <div className="text-sm text-muted-foreground">Upcoming Classes</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <Calendar className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">{completedBookings.length}</div>
                <div className="text-sm text-muted-foreground">Completed Classes</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">24</div>
                <div className="text-sm text-muted-foreground">Hours Learned</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <Star className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">4.8</div>
                <div className="text-sm text-muted-foreground">Avg. Rating Given</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="upcoming" className="space-y-6">
          <TabsList>
            <TabsTrigger value="upcoming">Upcoming Classes</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4">
            {upcomingBookings.length > 0 ? (
              upcomingBookings.map((booking) => {
                const classData = getClassById(booking.classId)
                const tutor = classData ? getUserById(classData.tutorId) : null

                if (!classData || !tutor) return null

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
                                  <AvatarImage src={tutor.avatar || "/placeholder.svg"} />
                                  <AvatarFallback>{tutor.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span>{tutor.name}</span>
                              </div>
                            </div>
                            <Badge
                              variant={booking.paymentStatus === "paid" ? "default" : "secondary"}
                              className="capitalize"
                            >
                              {booking.paymentStatus}
                            </Badge>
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

                          <div className="flex gap-2 pt-2">
                            {classData.format === "online" && (
                              <Button size="sm">
                                <Video className="h-4 w-4 mr-2" />
                                Join Class
                              </Button>
                            )}
                            <Button variant="outline" size="sm" className="bg-transparent">
                              <MessageCircle className="h-4 w-4 mr-2" />
                              Message Tutor
                            </Button>
                            <Button variant="outline" size="sm" className="bg-transparent">
                              View Details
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
                  <h3 className="text-lg font-semibold text-foreground mb-2">No Upcoming Classes</h3>
                  <p className="text-muted-foreground mb-4">Browse classes and book your next learning session</p>
                  <Button>Browse Classes</Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            {completedBookings.length > 0 ? (
              completedBookings.map((booking) => {
                const classData = getClassById(booking.classId)
                const tutor = classData ? getUserById(classData.tutorId) : null

                if (!classData || !tutor) return null

                return <CompletedClassCard key={booking.id} booking={booking} classData={classData} tutor={tutor} />
              })
            ) : (
              <Card>
                <CardContent className="pt-6 text-center py-12">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No Completed Classes Yet</h3>
                  <p className="text-muted-foreground">Your completed classes will appear here</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="cancelled">
            <Card>
              <CardContent className="pt-6 text-center py-12">
                <p className="text-muted-foreground">No cancelled bookings</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
;("use client")
function CompletedClassCard({ booking, classData, tutor }: any) {
  const [showReviewForm, setShowReviewForm] = useState(false)

  return (
    <>
      <Card>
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
                      <AvatarImage src={tutor.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{tutor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{tutor.name}</span>
                  </div>
                </div>
                <Badge>Completed</Badge>
              </div>

              <p className="text-sm text-muted-foreground">
                Completed on{" "}
                {new Date(booking.updatedAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>

              <div className="flex gap-2 pt-2">
                <Button size="sm" onClick={() => setShowReviewForm(true)}>
                  <Star className="h-4 w-4 mr-2" />
                  Write Review
                </Button>
                <Button variant="outline" size="sm" className="bg-transparent">
                  Book Again
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <ReviewForm
        classId={classData.id}
        tutorId={tutor.id}
        className={classData.title}
        tutorName={tutor.name}
        open={showReviewForm}
        onOpenChange={setShowReviewForm}
      />
    </>
  )
}
;("use client")
import { useState } from "react"
