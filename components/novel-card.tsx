import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Star, ExternalLink, FileText } from "lucide-react"
import type { Novel } from "@/lib/types"
import Image from "next/image"

interface NovelCardProps {
  novel: Novel
}

export function NovelCard({ novel }: NovelCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardHeader className="p-0">
        {novel.coverImage && (
          <div className="relative h-48 w-full">
            <Image src={novel.coverImage || "/placeholder.svg"} alt={novel.title} fill className="object-cover" />
          </div>
        )}
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-lg line-clamp-1">{novel.title}</h3>
          {novel.rating && (
            <div className="flex items-center gap-1 text-sm shrink-0">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{novel.rating}</span>
            </div>
          )}
        </div>
        <p className="text-sm text-muted-foreground mb-2">{novel.author}</p>
        <Badge variant="secondary" className="mb-3">
          {novel.genre}
        </Badge>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{novel.description}</p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          {novel.pages && (
            <div className="flex items-center gap-1">
              <FileText className="h-3 w-3" />
              <span>{novel.pages} pages</span>
            </div>
          )}
          {novel.fileSize && <span>{novel.fileSize}</span>}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full" asChild>
          <a href={novel.googleDocLink} target="_blank" rel="noopener noreferrer">
            <BookOpen className="h-4 w-4 mr-2" />
            Read Novel
            <ExternalLink className="h-3 w-3 ml-2" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}
