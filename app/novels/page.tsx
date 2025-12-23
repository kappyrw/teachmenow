"use client"

import { useState, useMemo } from "react"
import { SiteHeader } from "@/components/site-header"
import { NovelCard } from "@/components/novel-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, BookOpen } from "lucide-react"
import { mockNovels } from "@/lib/mock-data"
import type { NovelGenre } from "@/lib/types"

const genres: NovelGenre[] = [
  "Fiction",
  "Mystery",
  "Romance",
  "Science Fiction",
  "Fantasy",
  "Thriller",
  "Historical Fiction",
  "Adventure",
  "Young Adult",
  "Classic Literature",
]

export default function NovelsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGenre, setSelectedGenre] = useState<NovelGenre | "All">("All")

  const filteredNovels = useMemo(() => {
    return mockNovels.filter((novel) => {
      const matchesSearch =
        novel.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        novel.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        novel.description.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesGenre = selectedGenre === "All" || novel.genre === selectedGenre

      return matchesSearch && matchesGenre
    })
  }, [searchQuery, selectedGenre])

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="container py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Novel Stories</h1>
          </div>
          <p className="text-lg text-muted-foreground">Discover and read captivating stories across various genres</p>
        </div>

        <div className="mb-8">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search novels by title, author, or description..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Filter by Genre</h3>
            <div className="flex flex-wrap gap-2">
              <Badge
                variant={selectedGenre === "All" ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => setSelectedGenre("All")}
              >
                All Genres
              </Badge>
              {genres.map((genre) => (
                <Badge
                  key={genre}
                  variant={selectedGenre === genre ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setSelectedGenre(genre)}
                >
                  {genre}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredNovels.length} {filteredNovels.length === 1 ? "novel" : "novels"}
          </p>
        </div>

        {filteredNovels.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No novels found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search or filters</p>
            <Button
              onClick={() => {
                setSearchQuery("")
                setSelectedGenre("All")
              }}
            >
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredNovels.map((novel) => (
              <NovelCard key={novel.id} novel={novel} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
