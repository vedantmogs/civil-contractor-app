interface LocationPermissionProps {
  onPermissionResponse: (granted: boolean) => void;
}

export function LocationPermission({ onPermissionResponse }: LocationPermissionProps) {
  const handleAllow = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          onPermissionResponse(true);
        },
        () => {
          onPermissionResponse(false);
        }
      );
    } else {
      onPermissionResponse(false);
    }
  };

  const handleDeny = () => {
    onPermissionResponse(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <div className="mb-6">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">📍</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Location Access
          </h2>
          <p className="text-gray-600 leading-relaxed">
            We need your location to show nearby contractors and provide better service recommendations in your area.
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleAllow}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            Allow Location Access
          </button>
          <button
            onClick={handleDeny}
            className="w-full bg-gray-100 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
          >
            Skip for Now
          </button>
        </div>

        <p className="text-xs text-gray-500 mt-4">
          You can change this setting anytime in your browser preferences
        </p>
      </div>
    </div>
  );
}
