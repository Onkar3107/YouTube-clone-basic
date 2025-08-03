import { Inter } from "next/font/google";
import { VideoGrid } from "@/components/VideoGrid";

const inter = Inter({ subsets: ["latin"] });
export default function Home() {
  return (
    <div>
      <h1>Good</h1>
      <VideoGrid />
    </div>
  );
}
