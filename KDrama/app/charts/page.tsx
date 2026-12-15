"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Footer } from "@/components/footer"
import { API_BASE_URL } from "@/lib/api"
import { Sparkles } from "lucide-react"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts"

interface StatItem {
  label: string
  value: string
  color: string
}

interface GenreRating {
  genre: string
  rating: number
  fill: string
}

interface RatingTrend {
  year: string
  avgRating: number
  releases: number
}

interface RatingBucket {
  range: string
  count: number
}

interface MonthlyRelease {
  month: string
  y2023: number
  y2024: number
}

interface PredictionFactor {
  name: string
  impact: number
}

interface DashboardStats {
  stats: StatItem[]
  ratingByGenre: GenreRating[]
  ratingTrends: RatingTrend[]
  ratingDistribution: RatingBucket[]
  monthlyReleases: MonthlyRelease[]
  predictionFactors: PredictionFactor[]
  error?: string
}

export default function ChartsPage() {
  const [data, setData] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/stats`)
        if (!response.ok) {
          throw new Error(`Stats request failed with status ${response.status}`)
        }
        const result: Partial<DashboardStats> = await response.json()
        if (result.error) {
          setError(result.error)
          setData(null)
          return
        }
        setData({
          stats: Array.isArray(result.stats) ? result.stats : [],
          ratingByGenre: Array.isArray(result.ratingByGenre) ? result.ratingByGenre : [],
          ratingTrends: Array.isArray(result.ratingTrends) ? result.ratingTrends : [],
          ratingDistribution: Array.isArray(result.ratingDistribution) ? result.ratingDistribution : [],
          monthlyReleases: Array.isArray(result.monthlyReleases) ? result.monthlyReleases : [],
          predictionFactors: Array.isArray(result.predictionFactors) ? result.predictionFactors : [],
        })
      } catch (err) {
        console.error("Failed to fetch analytics stats:", err)
        setError("Could not load analytics data. Please check that the backend API is running.")
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) {
    return <div className="p-20 text-center text-muted-foreground">Loading analytics data...</div>
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-background">
        <div className="p-20 text-center text-destructive">
          {error || "No analytics data available."}
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 px-6 py-12 text-center">
        <h1 className="text-3xl font-bold md:text-4xl">Analytics Dashboard</h1>
        <p className="mt-3 text-muted-foreground">
          Explore K-Drama rating trends and insights powered by data analysis
        </p>
      </div>

      {/* Stats */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {data.stats.map((stat, index) => (
            <Card key={index} className="bg-card border-border text-center">
              <CardContent className="py-6">
                <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Charts Grid */}
      <div className="container mx-auto px-6 pb-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Rating by Genre */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Rating by Genre</CardTitle>
              <CardDescription>Average ratings across top K-Drama genres</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data.ratingByGenre}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="genre" tick={{ fill: "#888", fontSize: 11 }} />
                  <YAxis domain={[0, 10]} tick={{ fill: "#888" }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}
                    labelStyle={{ color: "#fff" }}
                  />
                  <Bar dataKey="rating" radius={[4, 4, 0, 0]}>
                    {data.ratingByGenre.map((entry, index) => (
                      <Cell key={index} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Rating Trends by Year */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Rating Trends by Year</CardTitle>
              <CardDescription>How K-Drama ratings and release volume have evolved over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data.ratingTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="year" tick={{ fill: "#888" }} />
                  <YAxis yAxisId="left" domain={[0, 10]} tick={{ fill: "#888" }} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fill: "#888" }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}
                    labelStyle={{ color: "#fff" }}
                  />
                  <Legend />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="avgRating"
                    name="Average Rating"
                    stroke="#ef4444"
                    strokeWidth={2}
                    dot={{ fill: "#ef4444" }}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="releases"
                    name="Number of Releases"
                    stroke="#eab308"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ fill: "#eab308" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Rating Distribution */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Rating Distribution</CardTitle>
              <CardDescription>Distribution of ratings across all analyzed dramas</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data.ratingDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="range" tick={{ fill: "#888", fontSize: 11 }} />
                  <YAxis tick={{ fill: "#888" }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}
                    labelStyle={{ color: "#fff" }}
                  />
                  <Bar dataKey="count" fill="#ef4444" name="Number of Dramas" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Monthly Release Pattern */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Monthly Release Pattern</CardTitle>
              <CardDescription>K-Drama releases throughout the year</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data.monthlyReleases}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="month" tick={{ fill: "#888" }} />
                  <YAxis tick={{ fill: "#888" }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }}
                    labelStyle={{ color: "#fff" }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="y2024"
                    name="2024 Releases"
                    stroke="#ef4444"
                    strokeWidth={2}
                    dot={{ fill: "#ef4444" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="y2023"
                    name="2023 Releases"
                    stroke="#eab308"
                    strokeWidth={2}
                    dot={{ fill: "#eab308" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Model Insights */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Model Insights</CardTitle>
              <CardDescription>Top feature weights from the Ridge prediction model</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Sparkles className="h-4 w-4 text-primary" />
                Top Prediction Factors
              </div>

              <div className="space-y-4">
                {data.predictionFactors.map((factor, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{factor.name}</span>
                      <span className="text-primary">{factor.impact}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-500"
                        style={{ width: `${Math.min(Math.max(factor.impact, 0), 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-lg bg-muted/50 p-4">
                <h4 className="mb-3 font-semibold">Key Findings</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                    Star power remains the strongest predictor of success
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                    Romance dramas consistently outperform other genres
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                    Netflix originals show higher average ratings
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
                    16-episode format is optimal for viewer engagement
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  )
}
