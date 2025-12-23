"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar, Clock, CreditCard } from "lucide-react"
import type { Class } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"

interface BookingDialogProps {
  classData: Class
}

export function BookingDialog({ classData }: BookingDialogProps) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [selectedSchedule, setSelectedSchedule] = useState(classData.schedule[0]?.id || "")
  const [notes, setNotes] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const handleBooking = async () => {
    setIsProcessing(true)
    // Simulate API call to create booking
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsProcessing(false)
    setOpen(false)

    const mockBookingId = "b1"
    router.push(`/checkout/${mockBookingId}`)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full" size="lg">
          Book Now
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Book Your Class</DialogTitle>
          <DialogDescription>Choose your preferred schedule and complete your booking</DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          {/* Schedule Selection */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Select Schedule</Label>
            <RadioGroup value={selectedSchedule} onValueChange={setSelectedSchedule}>
              {classData.schedule.map((schedule) => (
                <label
                  key={schedule.id}
                  htmlFor={`schedule-${schedule.id}`}
                  className="flex items-start gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                >
                  <RadioGroupItem value={schedule.id} id={`schedule-${schedule.id}`} className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-foreground">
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
                  </div>
                </label>
              ))}
            </RadioGroup>
          </div>

          {/* Notes */}
          <div className="space-y-3">
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Any special requirements or questions for the tutor..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          {/* Booking Summary */}
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-foreground mb-4">Booking Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Class</span>
                  <span className="font-medium text-foreground">{classData.title}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium text-foreground">{classData.duration} minutes</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Format</span>
                  <span className="font-medium text-foreground capitalize">{classData.format}</span>
                </div>
                <div className="border-t border-border pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="text-2xl font-bold text-foreground">${classData.price}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setOpen(false)} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleBooking} disabled={isProcessing || !selectedSchedule} className="flex-1">
              {isProcessing ? (
                "Processing..."
              ) : (
                <>
                  <CreditCard className="h-4 w-4 mr-2" />
                  Proceed to Payment
                </>
              )}
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            You will be redirected to our secure payment page to complete your booking.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
