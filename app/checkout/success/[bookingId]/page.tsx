import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Calendar, Clock, Video, MapPin, Download, MessageCircle } from "lucide-react"
import { mockBookings, getClassById, getUserById } from "@/lib/mock-data"

export default async function CheckoutSuccessPage({ params }: { params: Promise<{ bookingId: string }> }) {
  const { bookingId } = await params
  const booking = mockBookings.find((b) => b.id === bookingId)

  if (!booking) {
    notFound()
  }

  const classData = getClassById(booking.classId)
  const tutor = classData ? getUserById(classData.tutorId) : null

  if (!classData || !tutor) {
    notFound()
  }

  const schedule = classData.schedule.find((s) => s.id === booking.scheduleId)

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <SiteHeader />
      <div className="container max-w-4xl py-12">
        <Card>
          <CardContent className="pt-12 pb-12">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Booking Confirmed!</h1>
              <p className="text-muted-foreground">Your payment was successful and your class is booked</p>
            </div>

            <div className="max-w-2xl mx-auto space-y-6">
              <div className="p-6 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Booking Details</h3>
                  <Badge>Confirmed</Badge>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Class</p>
                    <p className="font-medium text-foreground">{classData.title}</p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Tutor</p>
                    <p className="font-medium text-foreground">{tutor.name}</p>
                  </div>

                  {schedule && (
                    <>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-foreground">
                          {new Date(schedule.startTime).toLocaleDateString("en-US", {
                            weekday: "long",
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-foreground">
                          {new Date(schedule.startTime).toLocaleTimeString("en-US", {
                            hour: "numeric",
                            minute: "2-digit",
                          })}{" "}
                          -{" "}
                          {new Date(schedule.endTime).toLocaleTimeString("en-US", {
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        {classData.format === "online" ? (
                          <Video className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                        )}
                        <span className="text-foreground capitalize">{classData.format}</span>
                      </div>
                    </>
                  )}

                  <div className="border-t border-border pt-4">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">Total Paid</span>
                      <span className="text-2xl font-bold text-foreground">${booking.price.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-900">
                <p className="text-sm text-foreground">
                  A confirmation email has been sent to your email address with all the class details and joining
                  instructions.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Button variant="outline" className="bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Download Receipt
                </Button>
                <Button variant="outline" className="bg-transparent">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Message Tutor
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button className="flex-1" asChild>
                  <Link href="/dashboard/student">Go to Dashboard</Link>
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent" asChild>
                  <Link href="/browse">Browse More Classes</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
