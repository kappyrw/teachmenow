import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Users, MapPin, Video, Star } from "lucide-react"
import type { Class } from "@/lib/types"
import { getUserById } from "@/lib/mock-data"

interface ClassCardProps {
  classData: Class
}

export function ClassCard({ classData }: ClassCardProps) {
  const tutor = getUserById(classData.tutorId)
  const spotsLeft = classData.maxStudents - classData.currentEnrollment

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={classData.coverImage || "/placeholder.svg?height=200&width=400"}
          alt={classData.title}
          fill
          className="object-cover"
        />
        <div className="absolute top-3 right-3">
          <Badge variant="secondary" className="bg-background/90 backdrop-blur">
            {classData.level}
          </Badge>
        </div>
      </div>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <Link href={`/class/${classData.id}`}>
              <h3 className="font-semibold text-lg text-foreground hover:text-primary transition-colors line-clamp-1">
                {classData.title}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground mt-1">{tutor?.name}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-foreground">${classData.price}</div>
            <div className="text-xs text-muted-foreground">per session</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{classData.description}</p>
        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{classData.duration} min</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4" />
            <span>{spotsLeft} spots left</span>
          </div>
          <div className="flex items-center gap-1.5">
            {classData.format === "online" ? <Video className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
            <span className="capitalize">{classData.format}</span>
          </div>
        </div>
        {tutor?.rating && (
          <div className="flex items-center gap-1 mt-3">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{tutor.rating}</span>
            <span className="text-sm text-muted-foreground">({tutor.totalReviews} reviews)</span>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button className="w-full" asChild>
          <Link href={`/class/${classData.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
