import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getUserFriends } from "../lib/api";
import { Link } from "react-router";
import { UsersIcon, SearchIcon, BellIcon, XIcon, UserPlusIcon } from "lucide-react";
import FriendCard from "../components/FriendCard";
import NoFriendsFound from "../components/NoFriendsFound";

const FriendsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: friends = [], isLoading: loadingFriends } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  const filteredFriends = friends.filter((friend) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    const nameMatch = friend.fullName?.toLowerCase().includes(query);
    const nativeMatch = friend.nativeLanguage?.toLowerCase().includes(query);
    const learningMatch = friend.learningLanguage?.toLowerCase().includes(query);
    return nameMatch || nativeMatch || learningMatch;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto space-y-8 max-w-6xl">
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-base-300 pb-6">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Friends Portal</h1>
              <span className="badge badge-primary badge-lg">{friends.length}</span>
            </div>
            <p className="opacity-70 mt-1 text-sm sm:text-base">
              Manage your language partners and jump straight into conversations
            </p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <Link to="/notifications" className="btn btn-outline btn-sm sm:btn-md gap-2">
              <BellIcon className="size-4" />
              <span>Friend Requests</span>
            </Link>
            <Link to="/" className="btn btn-primary btn-sm sm:btn-md gap-2">
              <UserPlusIcon className="size-4" />
              <span>Find Partners</span>
            </Link>
          </div>
        </div>

        {/* SEARCH & FILTER BAR */}
        {friends.length > 0 && (
          <div className="relative max-w-md">
            <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 opacity-50" />
            <input
              type="text"
              placeholder="Search friends by name or language..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input input-bordered w-full pl-10 pr-10 input-md"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 btn btn-ghost btn-xs btn-circle"
              >
                <XIcon className="size-4 opacity-70" />
              </button>
            )}
          </div>
        )}

        {/* FRIENDS LIST CONTENT */}
        {loadingFriends ? (
          <div className="flex justify-center py-16">
            <span className="loading loading-spinner loading-lg text-primary" />
          </div>
        ) : friends.length === 0 ? (
          <div className="py-8">
            <NoFriendsFound />
            <div className="text-center mt-4">
              <Link to="/" className="btn btn-primary btn-sm">
                Explore Recommended Partners
              </Link>
            </div>
          </div>
        ) : filteredFriends.length === 0 ? (
          <div className="card bg-base-200 p-8 text-center max-w-md mx-auto space-y-3">
            <h3 className="font-semibold text-lg">No friends match "{searchQuery}"</h3>
            <p className="text-sm opacity-70">
              Try searching by full name, native language, or target learning language.
            </p>
            <button onClick={() => setSearchQuery("")} className="btn btn-outline btn-xs">
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredFriends.map((friend) => (
              <FriendCard key={friend._id} friend={friend} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FriendsPage;
