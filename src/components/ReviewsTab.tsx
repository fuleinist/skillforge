'use client'

import { StarRating } from '@/lib/components'

export interface Review {
  id: string
  author: string
  rating: number
  comment: string
  date: string
}

interface ReviewsTabProps {
  reviews: Review[]
  averageRating: number
  totalReviews: number
}

export default function ReviewsTab({ reviews, averageRating, totalReviews }: ReviewsTabProps) {
  const ratingDistribution = [5, 4, 3, 2, 1].map(stars => ({
    stars,
    count: reviews.filter(r => Math.round(r.rating) === stars).length,
    percentage: totalReviews > 0
      ? (reviews.filter(r => Math.round(r.rating) === stars).length / totalReviews) * 100
      : 0,
  }))

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-text-primary">Reviews</h2>

      {/* Summary */}
      <div className="flex items-start gap-8 bg-background rounded-xl p-6">
        <div className="text-center">
          <p className="text-4xl font-bold text-primary">{averageRating.toFixed(1)}</p>
          <StarRating rating={averageRating} size="md" />
          <p className="text-sm text-text-secondary mt-1">{totalReviews} reviews</p>
        </div>
        <div className="flex-1 space-y-1.5">
          {ratingDistribution.map(({ stars, count, percentage }) => (
            <div key={stars} className="flex items-center gap-2">
              <span className="text-xs text-text-secondary w-3">{stars}</span>
              <svg className="w-3.5 h-3.5 text-warning" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <div className="flex-1 h-2 bg-surface rounded-full overflow-hidden">
                <div
                  className="h-full bg-warning rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="text-xs text-text-secondary w-6 text-right">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Review List */}
      {reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map(review => (
            <div key={review.id} className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-xs font-medium text-primary">
                      {review.author.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-text-primary">{review.author}</span>
                </div>
                <span className="text-xs text-text-secondary">{review.date}</span>
              </div>
              <StarRating rating={review.rating} size="sm" />
              <p className="text-sm text-text-secondary mt-2 leading-relaxed">{review.comment}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-text-secondary">No reviews yet. Be the first to share your experience!</p>
        </div>
      )}
    </div>
  )
}
