"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { ClassCard } from "@/components/class-card"
import { ClassFilters, type FilterState } from "@/components/class-filters"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, SlidersHorizontal } from "lucide-react"
import { mockClasses } from "@/lib/mock-data"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function BrowsePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("popular")
  const [filters, setFilters] = useState<FilterState>({
    subjects: [],
    levels: [],
    formats: [],
    priceRange: [0, 100],
  })

  const filteredClasses = mockClasses.filter((classData) => {
    const matchesSearch =
      searchQuery === "" ||
      classData.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      classData.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      classData.subject.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesSubject = filters.subjects.length === 0 || filters.subjects.includes(classData.subject)

    const matchesLevel = filters.levels.length === 0 || filters.levels.includes(classData.level)

    const matchesFormat = filters.formats.length === 0 || filters.formats.includes(classData.format)

    const matchesPrice = classData.price >= filters.priceRange[0] && classData.price <= filters.priceRange[1]

    return matchesSearch && matchesSubject && matchesLevel && matchesFormat && matchesPrice
  })

  const sortedClasses = [...filteredClasses].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "newest":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      default:
        return 0
    }
  })

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <div className="container max-w-7xl py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Browse Classes</h1>
          <p className="text-muted-foreground">Discover your next learning adventure</p>
        </div>

        {/* Search and Sort */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search classes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="sm:hidden bg-transparent">
                <SlidersHorizontal className="h-5 w-5 mr-2" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 overflow-y-auto">
              <ClassFilters onFiltersChange={setFilters} />
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex gap-6">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <ClassFilters onFiltersChange={setFilters} />
          </aside>

          {/* Class Grid */}
          <div className="flex-1">
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">
                {sortedClasses.length} {sortedClasses.length === 1 ? "class" : "classes"} found
              </p>
            </div>
            {sortedClasses.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedClasses.map((classData) => (
                  <ClassCard key={classData.id} classData={classData} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No classes found matching your criteria</p>
                <Button
                  variant="outline"
                  className="mt-4 bg-transparent"
                  onClick={() => {
                    setSearchQuery("")
                    setFilters({
                      subjects: [],
                      levels: [],
                      formats: [],
                      priceRange: [0, 100],
                    })
                  }}
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
