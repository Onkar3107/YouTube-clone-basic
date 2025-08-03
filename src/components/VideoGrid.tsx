import { ReactNode } from "react";
import { VideoCard } from "./VideoCard";

const VIDEOS = [
  {
    image: "/photo2.png",
    thumbImg: "/thumb.jpg",
    title: "Master Fullstack with Real Projects | NextJS Explained",
    owner: "ChaiAurCode",
    views: 1.5,
    timestamp: "4 months ago",
  },
  {
    image: "/photo.png",
    thumbImg: "/thumb.jpg",
    title: "TypeScript in 100 Minutes - Beginner to Pro",
    owner: "CodeWithHarry",
    views: 2.1,
    timestamp: "1 month ago",
  },
  {
    image: "/photo2.png",
    thumbImg: "/thumb.jpg",
    title: "React Server Components: The Future of Web Development",
    owner: "Fireship",
    views: 3.7,
    timestamp: "2 weeks ago",
  },
  {
    image: "/photo.png",
    thumbImg: "/thumb.jpg",
    title: "Express.js Crash Course - Build a REST API",
    owner: "Traversy Media",
    views: 0.9,
    timestamp: "3 months ago",
  },
  {
    image: "/photo2.png",
    thumbImg: "/thumb.jpg",
    title: "MongoDB Aggregation Pipeline - Explained with Examples",
    owner: "TechWithTim",
    views: 1.2,
    timestamp: "5 months ago",
  },
  {
    image: "/photo.png",
    thumbImg: "/thumb.jpg",
    title: "Building a Chat App with Socket.io and NodeJS",
    owner: "The Net Ninja",
    views: 1.8,
    timestamp: "2 months ago",
  },
  {
    image: "/photo2.png",
    thumbImg: "/thumb.jpg",
    title: "Next.js vs React - What Should You Use in 2025?",
    owner: "Web Dev Simplified",
    views: 2.4,
    timestamp: "6 days ago",
  },
  {
    image: "/photo.png",
    thumbImg: "/thumb.jpg",
    title: "Build a Portfolio Site with Tailwind CSS",
    owner: "Programming with Mosh",
    views: 1.1,
    timestamp: "1 week ago",
  },
  {
    image: "/photo2.png",
    thumbImg: "/thumb.jpg",
    title: "How JavaScript Works Under the Hood",
    owner: "FunFunFunction",
    views: 3.0,
    timestamp: "7 months ago",
  },
  {
    image: "/photo.png",
    thumbImg: "/thumb.jpg",
    title: "AI Tools for Developers in 2025 - Complete Guide",
    owner: "The Primeagen",
    views: 2.9,
    timestamp: "3 weeks ago",
  },
];

export const VideoGrid = () => {
    return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {VIDEOS.map((video) => 
        <div>
            <VideoCard 
                    image={video.image}
                    thumbImg={video.thumbImg}
                    title={video.title}
                    owner={video.owner}
                    views={video.views}
                    timestamp={video.timestamp}
                  />
        </div>
        )}
    </div>
}