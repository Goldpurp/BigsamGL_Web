import React, { useState, useEffect } from 'react';

// Simple star rating component (1-5 stars) that persists rating in localStorage.
// Props: id (unique identifier for the item being rated)
interface RatingProps {
  id: string;
}

export const Rating: React.FC<RatingProps> = ({ id }) => {
  const storageKey = `rating-${id}`;
  const [rating, setRating] = useState<number>(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      const parsed = saved ? Number(saved) : 0;
      if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 5) setRating(parsed);
    } catch {
      // Rating still works for this visit when storage is unavailable.
    }
  }, [storageKey]);

  const handleClick = (value: number) => {
    setRating(value);
    try {
      localStorage.setItem(storageKey, String(value));
    } catch {
      // Keep the selected rating in memory for this visit.
    }
  };

  return (
    <div className="rating-container" role="group" aria-label="Rate this service">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => handleClick(star)}
          type="button"
          aria-label={`Give ${star} out of 5 stars`}
          aria-pressed={rating === star}
          className="rounded-md p-1"
        >
          <svg className={`star ${star <= rating ? 'filled' : ''}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.37 2.45a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.45a1 1 0 00-1.175 0l-3.37 2.45c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.363-1.118l-3.371-2.45c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.951-.69l1.286-3.957z" />
          </svg>
        </button>
      ))}
    </div>
  );
};
