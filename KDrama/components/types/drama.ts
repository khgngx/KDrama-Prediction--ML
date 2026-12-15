export interface CastMember {
  name: string
  role: string
  image: string
}

export interface DramaReview {
  id: number
  username: string
  avatar: string | null
  comment: string
  date: string
  rating?: number
}

export interface Drama {
  id: number
  title: string
  year: number
  episodes: number
  rating: number
  genre: string
  imageUrl: string
  description: string
  director: string
  cast: CastMember[]
  trailerUrl: string
  reviews: DramaReview[]
  likes: number
}
