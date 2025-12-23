import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  Clock,
  Users,
  MapPin,
  Video,
  Star,
  Calendar,
  Award,
  BookOpen,
  MessageCircle,
  Mail,
  GraduationCap,
} from "lucide-react"
import { getClassById, getUserById, getReviewsByClass } from "@/lib/mock-data"
import { BookingDialog } from "@/components/booking-dialog"
import Image from "next/image"

export default async function ClassDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const classData = getClassById(id)

  if (!classData) {
    notFound()
  }

  const tutor = getUserById(classData.tutorId)
  const reviews = getReviewsByClass(id)
  const spotsLeft = classData.maxStudents - classData.currentEnrollment

  if (!tutor) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <div className="container max-w-7xl py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Cover Image */}
            <div className="relative h-96 w-full rounded-lg overflow-hidden">
              <Image
                src={classData.coverImage || "/placeholder.svg?height=400&width=800"}
                alt={classData.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Class Info */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="capitalize">
                      {classData.level}
                    </Badge>
                    <Badge variant="outline">{classData.subject}</Badge>
                  </div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">{classData.title}</h1>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-foreground">${classData.price}</div>
                  <div className="text-sm text-muted-foreground">per session</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{classData.duration} minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>
                    {classData.currentEnrollment}/{classData.maxStudents} enrolled
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {classData.format === "online" ? <Video className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                  <span className="capitalize">{classData.format}</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">About This Class</h2>
              <p className="text-muted-foreground leading-relaxed">{classData.description}</p>
            </div>

            {/* What You'll Learn */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">What You'll Learn</h2>
              <ul className="space-y-3">
                {[
                  "Master fundamental concepts and techniques",
                  "Gain practical skills through hands-on exercises",
                  "Build confidence in the subject matter",
                  "Receive personalized feedback and guidance",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="h-3 w-3 text-primary" />
                    </div>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Meet Your Tutor</h2>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-6 mb-6">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src={tutor.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-2xl">{tutor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-semibold text-foreground">{tutor.name}</h3>
                          <p className="text-sm text-muted-foreground">{tutor.email}</p>
                        </div>
                        {tutor.verified && (
                          <Badge variant="secondary">
                            <Award className="h-3 w-3 mr-1" />
                            Verified Tutor
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex items-center gap-1">
                          <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold text-foreground">{tutor.rating}</span>
                          <span className="text-sm text-muted-foreground">({tutor.totalReviews} reviews)</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <GraduationCap className="h-4 w-4" />
                          <span>{tutor.totalStudents || 0} students taught</span>
                        </div>
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-4">{tutor.bio}</p>
                      <div>
                        <p className="text-sm font-medium text-foreground mb-2">Areas of Expertise</p>
                        <div className="flex flex-wrap gap-2">
                          {tutor.expertise?.map((skill) => (
                            <Badge key={skill} variant="outline">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <Separator className="mb-4" />
                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1 bg-transparent" asChild>
                      <a href={`https://wa.me/250781718040`} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        WhatsApp
                      </a>
                    </Button>
                    <Button variant="outline" className="flex-1 bg-transparent" asChild>
                      <a href={`mailto:contact@isomohub.com`}>
                        <Mail className="h-4 w-4 mr-2" />
                        Email
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Schedule */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Schedule</h2>
              <Card>
                <CardContent className="pt-6">
                  {classData.schedule.map((schedule) => (
                    <div key={schedule.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium text-foreground">
                            {new Date(schedule.startTime).toLocaleDateString("en-US", {
                              weekday: "long",
                              month: "long",
                              day: "numeric",
                            })}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(schedule.startTime).toLocaleTimeString("en-US", {
                              hour: "numeric",
                              minute: "2-digit",
                            })}{" "}
                            -{" "}
                            {new Date(schedule.endTime).toLocaleTimeString("en-US", {
                              hour: "numeric",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                      {schedule.isRecurring && (
                        <Badge variant="outline" className="capitalize">
                          {schedule.recurrencePattern}
                        </Badge>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Reviews */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Student Reviews</h2>
              <div className="space-y-4">
                {reviews.length > 0 ? (
                  reviews.map((review) => {
                    const student = getUserById(review.studentId)
                    return (
                      <Card key={review.id}>
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <Avatar>
                              <AvatarImage src={student?.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{student?.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <div>
                                  <p className="font-medium text-foreground">{student?.name}</p>
                                  <div className="flex items-center gap-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                      <Star
                                        key={i}
                                        className={`h-4 w-4 ${
                                          i < review.rating
                                            ? "fill-yellow-400 text-yellow-400"
                                            : "text-muted-foreground"
                                        }`}
                                      />
                                    ))}
                                  </div>
                                </div>
                                <span className="text-sm text-muted-foreground">
                                  {new Date(review.createdAt).toLocaleDateString()}
                                </span>
                              </div>
                              <p className="text-muted-foreground">{review.comment}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })
                ) : (
                  <Card>
                    <CardContent className="pt-6 text-center text-muted-foreground">
                      <p>No reviews yet. Be the first to review this class!</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Book This Class</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Price</span>
                    <span className="text-2xl font-bold text-foreground">${classData.price}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Spots available</span>
                    <span className="font-medium text-foreground">{spotsLeft}</span>
                  </div>
                </div>
                <Separator />
                <BookingDialog classData={classData} />
                <div className="text-center text-xs text-muted-foreground">
                  Free cancellation up to 24 hours before class
                </div>
              </CardContent>
            </Card>

            {/* Quick Contact Card */}
            <Card>
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">Have questions about this class? Contact us directly.</p>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                    <a href="https://wa.me/250781718040" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      WhatsApp: +250 781 718 040
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                    <a href="mailto:contact@isomohub.com">
                      <Mail className="h-4 w-4 mr-2" />
                      contact@isomohub.com
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
