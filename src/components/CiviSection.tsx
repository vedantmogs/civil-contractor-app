import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";

export function CiviSection() {
  const videos = useQuery(api.videos.getVideoFeed, { limit: 20 });
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  if (!videos) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center p-8">
        <span className="text-6xl mb-4">🎬</span>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No Videos Yet</h3>
        <p className="text-gray-600">
          Contractors will start sharing their work videos soon!
        </p>
      </div>
    );
  }

  const currentVideo = videos[currentVideoIndex];

  return (
    <div className="h-screen bg-black relative overflow-hidden">
      {/* Video Player */}
      <div className="absolute inset-0 flex items-center justify-center">
        <video
          key={currentVideo._id}
          className="w-full h-full object-cover"
          controls
          autoPlay
          muted
          loop
          poster={currentVideo.thumbnailUrl || undefined}
        >
          <source src={currentVideo.videoUrl || undefined} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Video Info Overlay */}
      <div className="absolute bottom-20 left-4 right-16 z-10">
        <div className="text-white">
          <h3 className="font-semibold text-lg mb-1">{currentVideo.title}</h3>
          <p className="text-sm opacity-90 mb-2">{currentVideo.description}</p>
          
          {currentVideo.contractor && (
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-8 h-8 bg-gray-300 rounded-full overflow-hidden">
                {currentVideo.contractor.profileImageUrl ? (
                  <img
                    src={currentVideo.contractor.profileImageUrl}
                    alt={currentVideo.contractor.businessName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-blue-500 flex items-center justify-center text-white text-xs">
                    {currentVideo.contractor.businessName.charAt(0)}
                  </div>
                )}
              </div>
              <div>
                <p className="font-medium text-sm">{currentVideo.contractor.businessName}</p>
                <p className="text-xs opacity-75">{currentVideo.contractor.trade}</p>
              </div>
            </div>
          )}

          <div className="flex items-center space-x-4 text-sm">
            <span className="flex items-center space-x-1">
              <span>👁️</span>
              <span>{currentVideo.views.toLocaleString()}</span>
            </span>
            <span className="flex items-center space-x-1">
              <span>❤️</span>
              <span>{currentVideo.likes.toLocaleString()}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Side Actions */}
      <div className="absolute right-4 bottom-32 z-10 flex flex-col space-y-4">
        <button className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
          <span className="text-xl">❤️</span>
        </button>
        <button className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
          <span className="text-xl">💬</span>
        </button>
        <button className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
          <span className="text-xl">📤</span>
        </button>
      </div>

      {/* Navigation */}
      <div className="absolute left-4 right-4 top-1/2 transform -translate-y-1/2 flex justify-between z-10">
        <button
          onClick={() => setCurrentVideoIndex(Math.max(0, currentVideoIndex - 1))}
          disabled={currentVideoIndex === 0}
          className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white disabled:opacity-50"
        >
          ←
        </button>
        <button
          onClick={() => setCurrentVideoIndex(Math.min(videos.length - 1, currentVideoIndex + 1))}
          disabled={currentVideoIndex === videos.length - 1}
          className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white disabled:opacity-50"
        >
          →
        </button>
      </div>

      {/* Video Counter */}
      <div className="absolute top-4 right-4 z-10 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-white text-sm">
        {currentVideoIndex + 1} / {videos.length}
      </div>
    </div>
  );
}
