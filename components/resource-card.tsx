"use client"

import { Heart, Star, Download, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

interface ResourceCardProps {
  id: string
  title: string
  description: string
  image: string
  category: string
  rating: number
  downloads: number
  url: string
  tags: string[]
  isLiked?: boolean
}

export default function ResourceCard({
  id,
  title,
  description,
  image,
  category,
  rating,
  downloads,
  url,
  tags,
  isLiked = false,
}: ResourceCardProps) {
  const [liked, setLiked] = useState(isLiked)
  const [showReview, setShowReview] = useState(false)
  const [userRating, setUserRating] = useState(0)

  const handleLike = () => {
    setLiked(!liked)
    // Here you would typically make an API call to save the like
  }

  const handleReview = () => {
    setShowReview(!showReview)
  }

  const handleRating = (rating: number) => {
    setUserRating(rating)
    // Here you would typically make an API call to save the rating
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-200 border border-gray-200 dark:border-gray-800">
      <CardHeader className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
          />
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="bg-white/90 text-gray-900">
              {category}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white line-clamp-1">{title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{description}</p>

        <div className="flex items-center gap-4 mb-3 text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span>{rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Download className="w-4 h-4" />
            <span>{downloads.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          {tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        {showReview && (
          <div className="border-t pt-3 mt-3">
            <div className="flex items-center gap-1 mb-2">
              <span className="text-sm font-medium">Rate this resource:</span>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRating(star)}
                  className="p-0 hover:scale-110 transition-transform"
                >
                  <Star
                    className={`w-5 h-5 ${
                      star <= userRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300 dark:text-gray-600"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleLike}
          className={`flex-1 ${liked ? "text-red-500 border-red-200" : ""}`}
        >
          <Heart className={`w-4 h-4 mr-2 ${liked ? "fill-red-500" : ""}`} />
          {liked ? "Liked" : "Like"}
        </Button>

        <Button variant="outline" size="sm" onClick={handleReview} className="flex-1 bg-transparent">
          <Star className="w-4 h-4 mr-2" />
          Review
        </Button>

        <Button size="sm" asChild>
          <a href={url} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-4 h-4 mr-2" />
            Visit
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}
