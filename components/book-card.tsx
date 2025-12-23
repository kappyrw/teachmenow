import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Book as BookType } from "@/lib/types"
import { BookOpen, Download, ExternalLink } from "lucide-react"

interface BookCardProps {
  book: BookType
}

export function BookCard({ book }: BookCardProps) {
  const levelColors = {
    beginner: "bg-green-500/10 text-green-700 dark:text-green-400",
    intermediate: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
    advanced: "bg-purple-500/10 text-purple-700 dark:text-purple-400",
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-[3/4] relative bg-muted overflow-hidden">
        {book.coverImage ? (
          <img src={book.coverImage || "/placeholder.svg"} alt={book.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen className="h-20 w-20 text-muted-foreground/30" />
          </div>
        )}
        <Badge className={`absolute top-3 right-3 ${levelColors[book.level]}`}>{book.level}</Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg text-foreground mb-1 line-clamp-2">{book.title}</h3>
        <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="outline" className="text-xs">
            {book.subject}
          </Badge>
          {book.pages && <span className="text-xs text-muted-foreground">{book.pages} pages</span>}
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">{book.description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button className="flex-1" asChild>
          <a href={book.googleDocLink} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4 mr-2" />
            Open Book
          </a>
        </Button>
        <Button variant="outline" size="icon" asChild>
          <a href={book.googleDocLink} target="_blank" rel="noopener noreferrer" aria-label="Download">
            <Download className="h-4 w-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}
