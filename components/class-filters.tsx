"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

interface ClassFiltersProps {
  onFiltersChange: (filters: FilterState) => void
}

export interface FilterState {
  subjects: string[]
  levels: string[]
  formats: string[]
  priceRange: [number, number]
}

const subjects = ["Mathematics", "Chemistry", "Physics", "English", "Biology", "History", "Computer Science"]
const levels = ["beginner", "intermediate", "advanced"]
const formats = ["online", "in-person", "hybrid"]

export function ClassFilters({ onFiltersChange }: ClassFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    subjects: [],
    levels: [],
    formats: [],
    priceRange: [0, 100],
  })

  const updateFilters = (key: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFiltersChange(newFilters)
  }

  const toggleArrayFilter = (key: "subjects" | "levels" | "formats", value: string) => {
    const currentArray = filters[key]
    const newArray = currentArray.includes(value)
      ? currentArray.filter((item) => item !== value)
      : [...currentArray, value]
    updateFilters(key, newArray)
  }

  const clearFilters = () => {
    const emptyFilters = {
      subjects: [],
      levels: [],
      formats: [],
      priceRange: [0, 100] as [number, number],
    }
    setFilters(emptyFilters)
    onFiltersChange(emptyFilters)
  }

  const hasActiveFilters = filters.subjects.length > 0 || filters.levels.length > 0 || filters.formats.length > 0

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Filters</CardTitle>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
          >
            <X className="h-4 w-4" />
            Clear all
          </button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label className="text-base font-semibold">Subject</Label>
          {subjects.map((subject) => (
            <div key={subject} className="flex items-center gap-2">
              <Checkbox
                id={`subject-${subject}`}
                checked={filters.subjects.includes(subject)}
                onCheckedChange={() => toggleArrayFilter("subjects", subject)}
              />
              <label htmlFor={`subject-${subject}`} className="text-sm cursor-pointer">
                {subject}
              </label>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <Label className="text-base font-semibold">Level</Label>
          <div className="flex flex-wrap gap-2">
            {levels.map((level) => (
              <Badge
                key={level}
                variant={filters.levels.includes(level) ? "default" : "outline"}
                className="cursor-pointer capitalize"
                onClick={() => toggleArrayFilter("levels", level)}
              >
                {level}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-base font-semibold">Format</Label>
          <div className="flex flex-wrap gap-2">
            {formats.map((format) => (
              <Badge
                key={format}
                variant={filters.formats.includes(format) ? "default" : "outline"}
                className="cursor-pointer capitalize"
                onClick={() => toggleArrayFilter("formats", format)}
              >
                {format}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-base font-semibold">Price Range</Label>
            <span className="text-sm text-muted-foreground">
              ${filters.priceRange[0]} - ${filters.priceRange[1]}
            </span>
          </div>
          <Slider
            min={0}
            max={100}
            step={5}
            value={filters.priceRange}
            onValueChange={(value) => updateFilters("priceRange", value as [number, number])}
            className="py-4"
          />
        </div>
      </CardContent>
    </Card>
  )
}
