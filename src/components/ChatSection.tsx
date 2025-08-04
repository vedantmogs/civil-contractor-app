import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export function ChatSection() {
  const chats = useQuery(api.chats.getUserChats);

  if (!chats) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (chats.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center p-8">
        <span className="text-6xl mb-4">💬</span>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No Chats Yet</h3>
        <p className="text-gray-600">
          Start a conversation with contractors to get quotes and discuss your projects
        </p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="space-y-2">
        {chats.map((chat) => (
          <div key={chat._id} className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-sm transition-shadow">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                  {chat.contractor?.profileImageUrl ? (
                    <img
                      src={chat.contractor.profileImageUrl}
                      alt={chat.contractor.businessName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                      {chat.contractor?.businessName.charAt(0)}
                    </div>
                  )}
                </div>
                {chat.unreadCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white font-medium">
                      {chat.unreadCount > 9 ? "9+" : chat.unreadCount}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-gray-900 truncate">
                    {chat.contractor?.businessName}
                  </h4>
                  <span className="text-xs text-gray-500">
                    {new Date(chat.lastMessageTime).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-blue-600 capitalize">
                  {chat.contractor?.trade.replace("_", " ")}
                </p>
                <p className="text-sm text-gray-600 truncate mt-1">
                  {chat.lastMessage}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
