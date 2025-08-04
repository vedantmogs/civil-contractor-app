interface ProfileSectionProps {
  user: {
    fullName: string;
    phoneNumber: string;
    location: {
      city: string;
      state: string;
      pincode: string;
    };
    profileImageUrl: string | null;
    isContractor: boolean;
  };
}

export function ProfileSection({ user }: ProfileSectionProps) {
  return (
    <div className="p-4 space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 bg-gray-200 rounded-full overflow-hidden">
            {user.profileImageUrl ? (
              <img
                src={user.profileImageUrl}
                alt={user.fullName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-blue-500 flex items-center justify-center text-white text-2xl font-semibold">
                {user.fullName.charAt(0)}
              </div>
            )}
          </div>
          
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">{user.fullName}</h2>
            <p className="text-gray-600">{user.phoneNumber}</p>
            <p className="text-sm text-gray-500">
              {user.location.city}, {user.location.state} - {user.location.pincode}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-sm transition-shadow">
          <div className="text-2xl mb-2">💳</div>
          <div className="text-sm font-medium text-gray-900">Payment Info</div>
        </button>
        
        <button className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-sm transition-shadow">
          <div className="text-2xl mb-2">📋</div>
          <div className="text-sm font-medium text-gray-900">My Bookings</div>
        </button>
      </div>

      {/* Business Partner Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-2">Become a Business Partner</h3>
            <p className="text-blue-100 text-sm">
              Join as a contractor and grow your business with ServiceWala
            </p>
          </div>
          <div className="text-3xl">🤝</div>
        </div>
        
        <button className="w-full mt-4 bg-white text-blue-600 py-3 px-6 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
          Switch to Contractor App
        </button>
      </div>

      {/* Menu Items */}
      <div className="space-y-2">
        {[
          { icon: "⭐", label: "My Reviews", description: "Reviews you've given" },
          { icon: "❤️", label: "Favorites", description: "Saved contractors" },
          { icon: "🎁", label: "Referrals", description: "Invite friends and earn" },
          { icon: "🛡️", label: "Safety", description: "Safety tips and guidelines" },
          { icon: "❓", label: "Help & Support", description: "Get help when you need it" },
          { icon: "⚙️", label: "Settings", description: "App preferences" },
        ].map((item, index) => (
          <button
            key={index}
            className="w-full bg-white rounded-xl p-4 border border-gray-200 hover:shadow-sm transition-shadow text-left"
          >
            <div className="flex items-center space-x-4">
              <div className="text-2xl">{item.icon}</div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">{item.label}</div>
                <div className="text-sm text-gray-500">{item.description}</div>
              </div>
              <div className="text-gray-400">→</div>
            </div>
          </button>
        ))}
      </div>

      {/* App Info */}
      <div className="text-center text-gray-500 text-sm">
        <p>ServiceWala v1.0.0</p>
        <p>Made with ❤️ for India</p>
      </div>
    </div>
  );
}
