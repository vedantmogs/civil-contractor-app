import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { useState, useEffect } from "react";
import { CiviSection } from "./components/CiviSection";
import { SearchSection } from "./components/SearchSection";
import { ChatSection } from "./components/ChatSection";
import { ProfileSection } from "./components/ProfileSection";
import { LocationPermission } from "./components/LocationPermission";
import { ProfileSetup } from "./components/ProfileSetup";
import { DemoSetup } from "./components/DemoSetup";

type TabType = "civi" | "search" | "chat" | "profile";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>("civi");
  const [locationPermission, setLocationPermission] = useState<boolean | null>(null);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);

  useEffect(() => {
    // Check if location permission was previously granted
    const hasPermission = localStorage.getItem("locationPermission");
    if (hasPermission === "granted") {
      setLocationPermission(true);
      getCurrentLocation();
    } else if (hasPermission === "denied") {
      setLocationPermission(false);
    }
  }, []);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    }
  };

  const handleLocationPermission = (granted: boolean) => {
    setLocationPermission(granted);
    localStorage.setItem("locationPermission", granted ? "granted" : "denied");
    if (granted) {
      getCurrentLocation();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Authenticated>
        <DemoSetup />
        {locationPermission === null ? (
          <LocationPermission onPermissionResponse={handleLocationPermission} />
        ) : (
          <MainApp 
            activeTab={activeTab} 
            setActiveTab={setActiveTab}
            userLocation={userLocation}
          />
        )}
      </Authenticated>
      
      <Unauthenticated>
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                🔨 ServiceWala
              </h1>
              <p className="text-gray-600">
                Connect with trusted local contractors
              </p>
            </div>
            <SignInForm />
          </div>
        </div>
      </Unauthenticated>
      
      <Toaster />
    </div>
  );
}

function MainApp({ 
  activeTab, 
  setActiveTab, 
  userLocation 
}: { 
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  userLocation: {lat: number, lng: number} | null;
}) {
  const currentUser = useQuery(api.users.getCurrentUser);

  if (currentUser === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (currentUser === null) {
    return <ProfileSetup />;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">
            {activeTab === "civi" && "🎬 CIVI"}
            {activeTab === "search" && "🔍 Search"}
            {activeTab === "chat" && "💬 Chats"}
            {activeTab === "profile" && "👤 Profile"}
          </h1>
          <SignOutButton />
        </div>
      </header>

      {/* Content */}
      <main className="pb-20">
        {activeTab === "civi" && <CiviSection />}
        {activeTab === "search" && <SearchSection userLocation={userLocation} />}
        {activeTab === "chat" && <ChatSection />}
        {activeTab === "profile" && <ProfileSection user={currentUser} />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around">
          {[
            { id: "civi", icon: "🎬", label: "CIVI" },
            { id: "search", icon: "🔍", label: "Search" },
            { id: "chat", icon: "💬", label: "Chat" },
            { id: "profile", icon: "👤", label: "Profile" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                activeTab === tab.id
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <span className="text-xl mb-1">{tab.icon}</span>
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
