import { notFound, redirect } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Calendar, Clock, Video, MapPin, ShieldCheck, Lock } from "lucide-react"
import { getCurrentUser } from "@/lib/utils/auth"
import { mockBookings, getClassById, getUserById } from "@/lib/mock-data"
import { PaymentForm } from "@/components/payment-form"

export default async function CheckoutPage({ params }: { params: Promise<{ bookingId: string }> }) {
  const { bookingId } = await params
  const user = await getCurrentUser()

  if (!user) {
    redirect("/")
  }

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
      <div className="container max-w-6xl py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Complete Your Booking</h1>
          <p className="text-muted-foreground">Secure payment powered by Stripe</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <PaymentForm booking={booking} classData={classData} />

            <Card className="mt-6">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Secure Payment</h4>
                    <p className="text-sm text-muted-foreground">
                      Your payment information is encrypted and secure. We never store your card details.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="aspect-video w-full bg-muted rounded-lg overflow-hidden mb-3">
                    <img
                      src={classData.coverImage || "/placeholder.svg"}
                      alt={classData.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{classData.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">with {tutor.name}</p>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="capitalize">
                      {classData.level}
                    </Badge>
                    <Badge variant="outline" className="capitalize">
                      {classData.format}
                    </Badge>
                  </div>
                </div>

                <Separator />

                {schedule && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground text-sm">Class Schedule</h4>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {new Date(schedule.startTime).toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>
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
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      {classData.format === "online" ? <Video className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                      <span className="capitalize">{classData.format}</span>
                    </div>
                  </div>
                )}

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Class price</span>
                    <span className="font-medium text-foreground">${booking.price.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Service fee</span>
                    <span className="font-medium text-foreground">$0.00</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="text-2xl font-bold text-foreground">${booking.price.toFixed(2)}</span>
                  </div>
                </div>

                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-xs text-muted-foreground">
                    <Lock className="h-3 w-3 inline mr-1" />
                    Free cancellation up to 24 hours before the class starts
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
