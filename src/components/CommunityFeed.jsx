import React, { useEffect, useState } from "react";
import {
    Heart,
    MessageSquare,
    Share2,
    Pencil,
    Loader,
    Flame,
    Clock,

    TrendingUp,
    Search,
    Star,
    TrendingDown
} from "lucide-react";

const dummyPosts = [
    {
        id: 1,
        user: {
            name: "Rajesh Kumar",
            avatar: "https://i.pravatar.cc/150?img=32",
            verified: true
        },
        time: "2 hours ago",
        text: "आज मैंने ट्रेडिंग में नया experiment किया… surprisingly अच्छा result आया! #TradingTips #MarketAnalysis",
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop",
        likes: 123,
        comments: 10,
        shares: 5,
        isLiked: false,
        isBookmarked: false,
        tags: ["Trading", "Experiment", "Results"]
    },
    {
        id: 2,
        user: {
            name: "Anita Sharma",
            avatar: "https://i.pravatar.cc/150?img=48",
            verified: true
        },
        time: "5 hours ago",
        text: "Market काफी volatile है… risk management हमेशा याद रखें! Always set your stop losses!",
        likes: 88,
        comments: 6,
        shares: 3,
        isLiked: true,
        isBookmarked: false,
        tags: ["Risk Management", "Volatility"]
    },
    {
        id: 3,
        user: {
            name: "Vikram Patel",
            avatar: "https://i.pravatar.cc/150?img=12",
            verified: false
        },
        time: "1 day ago",
        text: "Just hit my monthly target! Consistency is key in trading. What strategies are working for you all?",
        likes: 256,
        comments: 42,
        shares: 12,
        isLiked: false,
        isBookmarked: true,
        tags: ["Success", "Consistency", "Strategies"]
    }
];

const marketData = [
    {
        id: 1,
        name: "Bitcoin",
        symbol: "BTC",
        icon: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
        price: "$31,650",
        change: "+1.25%",
        changeType: "positive"
    },
    {
        id: 2,
        name: "Ethereum",
        symbol: "ETH",
        icon: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
        price: "$2,015",
        change: "-0.75%",
        changeType: "negative"
    },
    {
        id: 3,
        name: "Apple Inc",
        symbol: "AAPL",
        icon: "https://cdn-icons-png.flaticon.com/512/731/731985.png",
        price: "$233.47",
        change: "+0.55%",
        changeType: "positive"
    },
    {
        id: 4,
        name: "Microsoft",
        symbol: "MSFT",
        icon: "https://cdn-icons-png.flaticon.com/512/732/732221.png",
        price: "$437.49",
        change: "+0.32%",
        changeType: "positive"
    },
    {
        id: 5,
        name: "Tesla",
        symbol: "TSLA",
        icon: "https://cdn-icons-png.flaticon.com/512/5969/5969051.png",
        price: "$265.28",
        change: "-1.42%",
        changeType: "negative"
    },
    {
        id: 6,
        name: "Amazon",
        symbol: "AMZN",
        icon: "https://cdn-icons-png.flaticon.com/512/731/731985.png",
        price: "$142.35",
        change: "+0.89%",
        changeType: "positive"
    }
];

function CommunityFeed() {
    const [posts, setPosts] = useState([]);
    const [sortType, setSortType] = useState("latest");
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState("all");
    const [activeTab, setActiveTab] = useState("crypto");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newPostText, setNewPostText] = useState("");
    const [newPostImage, setNewPostImage] = useState(null);
    const [newPostTags, setNewPostTags] = useState("");

    useEffect(() => {
        setTimeout(() => {
            setPosts(dummyPosts);
            setLoading(false);
        }, 800);
    }, []);

    const handleLike = (postId) => {
        setPosts(posts.map(post => {
            if (post.id === postId) {
                const wasLiked = post.isLiked;
                return {
                    ...post,
                    likes: wasLiked ? post.likes - 1 : post.likes + 1,
                    isLiked: !wasLiked
                };
            }
            return post;
        }));
    };


    const SortButton = ({ type, icon: Icon, label }) => (
        <button
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${sortType === type
                ? "bg-gradient-to-r from-[#0D9E7F] to-[#11C09C] text-white shadow-lg"
                : "bg-[#2A2D35] text-gray-300 hover:bg-[#3A3D45]"
                }`}
            onClick={() => setSortType(type)}
        >
            <Icon size={18} />
            <span className="hidden sm:inline">{label}</span>
        </button>
    );


    const handleCreatePost = () => {
        if (!newPostText.trim()) return;

        const newPost = {
            id: posts.length + 1,
            user: {
                name: "You",
                avatar: "https://i.pravatar.cc/150?img=5",
                verified: true
            },
            time: "Just now",
            text: newPostText,
            image: newPostImage,
            likes: 0,
            comments: 0,
            shares: 0,
            isLiked: false,
            isBookmarked: false,
            tags: newPostTags.split(",").map(t => t.trim())
        };

        setPosts([newPost, ...posts]);
        setIsModalOpen(false);

        setNewPostText("");
        setNewPostImage(null);
        setNewPostTags("");
    };


    const TabButton = ({ type, label, isActive }) => (
        <button
            className={`px-4 py-2 text-sm font-medium transition-all duration-300 ${isActive
                ? "text-blue-400 border-b-2 border-blue-500"
                : "text-gray-400 hover:text-white"
                }`}
            onClick={() => setActiveTab(type)}
        >
            {label}
        </button>
    );

    const MarketItem = ({ item }) => (
        <div className="flex items-center justify-between py-3 hover:bg-[#2A2D35]/50 px-2 rounded-lg transition-colors duration-200">
            <div className="flex items-center gap-3">
                <div className="relative">
                    <img
                        src={item.icon}
                        className="w-8 h-8 rounded-full"
                        alt={item.name}
                    />
                </div>
                <div>
                    <h3 className="font-semibold text-sm">{item.name}</h3>
                    <p className="text-xs text-gray-500">{item.symbol}</p>
                </div>
            </div>
            <div className="text-right">
                <h4 className="font-semibold">{item.price}</h4>
                <p className={`text-xs ${item.changeType === 'positive' ? 'text-green-400' : 'text-red-400'}`}>
                    {item.changeType === 'positive' ? <TrendingUp size={12} className="inline mr-1" /> : <TrendingDown size={12} className="inline mr-1" />}
                    {item.change}
                </p>
            </div>
        </div>
    );

    return (
        <div className="w-full min-h-screen bg-[#0B0E11] text-white p-4 md:p-6 flex flex-col lg:flex-row gap-6">

            {/* ---------- LEFT COLUMN (Community Feed) ---------- */}
            <div className="w-full lg:w-2/3">
                <div className="w-full">
                    {/* HEADER */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
                        <div>
                            <h2
                                className="
  text-2xl md:text-3xl font-bold
  bg-gradient-to-r
  from-[#0D9E7F]
  to-[#11C09C]
  bg-clip-text text-transparent
"

                            >
                                Trading Community
                            </h2>

                            <p className="text-gray-400 text-sm mt-1">
                                Connect with traders, share insights, and grow together
                            </p>
                        </div>

                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="flex items-center gap-2 bg-gradient-to-r from-[#0D9E7F] to-[#11C09C] px-4 py-3 rounded-xl text-white font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] w-full sm:w-auto justify-center"
                        >
                            <Pencil size={18} />
                            Create Post
                        </button>

                    </div>



                    {/* SORT BAR */}
                    <div className="flex items-center gap-2 mb-6 p-3 bg-[#1A1D24] rounded-xl border border-[#2A2D35]">
                        <span className="text-gray-400 text-sm mr-2">Sort by:</span>
                        <div className="flex flex-wrap gap-2">
                            <SortButton type="latest" icon={Clock} label="Latest" />
                            <SortButton type="trending" icon={Flame} label="Trending" />

                        </div>
                    </div>

                    {/* FEED LIST */}
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-12">
                            <Loader className="animate-spin text-blue-500 mb-4" size={32} />
                            <p className="text-gray-400">Loading community posts...</p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-6">
                            {posts.map((post) => (
                                <div
                                    key={post.id}
                                    className="group bg-gradient-to-br from-[#1A1D24] to-[#161920] border border-[#2A2D35] p-5 rounded-2xl hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 cursor-pointer transform hover:-translate-y-1"
                                >
                                    <div className="flex justify-between items-start">
                                        {/* User Info */}
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="relative">
                                                <img
                                                    src={post.user.avatar}
                                                    className="w-12 h-12 rounded-full border-2 border-blue-500/50"
                                                    alt="avatar"
                                                />
                                                {post.user.verified && (
                                                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                                                        <div className="w-2 h-2 bg-white rounded-full" />
                                                    </div>
                                                )}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <h3 className="font-semibold">{post.user.name}</h3>
                                                </div>
                                                <div className="flex items-center gap-2 text-gray-400 text-xs">
                                                    <Clock size={12} />
                                                    <span>{post.time}</span>
                                                </div>
                                            </div>
                                        </div>



                                    </div>

                                    {/* Post Text */}
                                    <p className="text-gray-200 mb-4 leading-relaxed">{post.text}</p>

                                    {/* Tags */}
                                    {post.tags && (
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {post.tags.map((tag, index) => (
                                                <span
                                                    key={index}
                                                    className="px-3 py-1 bg-blue-500/10 text-blue-300 rounded-full text-xs hover:bg-blue-500/20 transition-colors cursor-pointer"
                                                >
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    {/* Post Image */}
                                    {post.image && (
                                        <div className="mb-4 overflow-hidden rounded-xl">
                                            <img
                                                src={post.image}
                                                className="w-full h-[280px] md:h-[350px] object-cover rounded-xl transform group-hover:scale-[1.02] transition-transform duration-500"
                                                alt="Post visual"
                                            />
                                        </div>
                                    )}

                                    {/* Stats Bar */}
                                    <div className="flex items-center justify-between text-gray-400 text-sm mb-4 px-1">
                                        <div className="flex items-center gap-4">
                                            <span className="flex items-center gap-1">
                                                <Heart size={16} className="text-red-400" />
                                                <span>{post.likes} likes</span>
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <MessageSquare size={16} className="text-blue-400" />
                                                <span>{post.comments} comments</span>
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Share2 size={16} className="text-green-400" />
                                                <span>{post.shares} shares</span>
                                            </span>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex items-center gap-1 border-t border-[#2A2D35] pt-4">
                                        <button
                                            onClick={() => handleLike(post.id)}
                                            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg transition-all duration-300 ${post.isLiked
                                                ? "bg-red-500/20 text-red-400"
                                                : "hover:bg-[#2A2D35] text-gray-400 hover:text-red-400"
                                                }`}
                                        >
                                            <Heart size={20} fill={post.isLiked ? "currentColor" : "none"} />
                                            <span className="font-medium">Like</span>
                                        </button>

                                        <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg hover:bg-[#2A2D35] text-gray-400 hover:text-blue-400 transition-all duration-300">
                                            <MessageSquare size={20} />
                                            <span className="font-medium">Comment</span>
                                        </button>

                                        <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg hover:bg-[#2A2D35] text-gray-400 hover:text-green-400 transition-all duration-300">
                                            <Share2 size={20} />
                                            <span className="font-medium">Share</span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && posts.length === 0 && (
                        <div className="text-center py-12">
                            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-[#2A2D35] flex items-center justify-center">
                                <MessageSquare size={40} className="text-gray-500" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">No posts yet</h3>
                            <p className="text-gray-400 mb-6">Be the first to share your trading insights!</p>
                            <button className="px-6 py-3  bg-gradient-to-r
  from-[#0D9E7F]
  to-[#11C09C] rounded-xl hover:shadow-lg transition-all">
                                Create First Post
                            </button>
                        </div>
                    )}


                </div>
            </div>

            {/* ---------- RIGHT COLUMN (Market Panel) ---------- */}
            <div className="w-full lg:w-1/3">
                <div className="sticky top-6 bg-[#1A1D24] border border-[#2A2D35] rounded-2xl p-5 shadow-xl">
                    {/* Market Header */}
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                            Market Watch
                        </h2>
                        <div className="text-xs text-gray-500">
                            Live
                            <div className="w-2 h-2 bg-green-500 rounded-full inline-block ml-2 animate-pulse"></div>
                        </div>
                    </div>

                    {/* Search Bar */}
                    <div className="relative mb-6">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search markets..."
                            className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0F1217] border border-[#2A2D35] text-sm text-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
                        />
                    </div>

                    {/* Tabs */}
                    <div className="flex items-center gap-4 mb-6 border-b border-[#2A2D35] pb-3">
                        <TabButton type="crypto" label="Crypto" isActive={activeTab === "crypto"} />
                        <TabButton type="stocks" label="Stocks" isActive={activeTab === "stocks"} />
                        <TabButton type="forex" label="Forex" isActive={activeTab === "forex"} />
                    </div>

                    {/* Market List */}
                    <div className="space-y-1 mb-6 max-h-[400px] overflow-y-auto pr-2">
                        {marketData.map((item) => (
                            <MarketItem key={item.id} item={item} />
                        ))}
                    </div>

                    {/* Watchlist Button */}
                    <button className="
  w-full flex items-center justify-center gap-2 py-3 
  bg-gradient-to-r from-[#0D9E7F] to-[#11C09C]
  hover:from-[#0C8F73] hover:to-[#10B392]
  rounded-xl text-white font-medium shadow-lg hover:shadow-xl 
  transition-all duration-300
">
                        <Star size={18} />
                        Add to Watchlist
                    </button>


                    {/* Quick Stats */}
                    <div className="mt-6 pt-6 border-t border-[#2A2D35]">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-[#0F1217] p-3 rounded-lg">
                                <p className="text-xs text-gray-500">Total Market Cap</p>
                                <p className="font-semibold text-sm">$2.4T</p>
                            </div>
                            <div className="bg-[#0F1217] p-3 rounded-lg">
                                <p className="text-xs text-gray-500">24h Volume</p>
                                <p className="font-semibold text-sm">$84.2B</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CREATE POST MODAL */}
        {isModalOpen && (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        {/* Backdrop */}
        <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
        />
        
        {/* Modal Container - Reduced height */}
        <div className="relative w-full max-w-lg transform transition-all duration-300 animate-fadeIn">
            <div className="relative bg-gradient-to-b from-[#161920] to-[#0F1217] rounded-2xl border border-[#2A2D35] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
                
                {/* Header - Compact */}
                <div className="px-5 py-4 border-b border-[#2A2D35]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <div className="p-1.5 rounded-lg bg-[#11C09C]/10">
                                <svg className="w-5 h-5 text-[#11C09C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-white">Create New Post</h2>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="p-1.5 hover:bg-[#2A2D35] rounded-lg transition"
                        >
                            <span className="text-gray-400 hover:text-white text-xl">×</span>
                        </button>
                    </div>
                </div>

                {/* Content Area - Scrollable */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                    {/* Text Input */}
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-sm text-gray-300">Your Thoughts</label>
                            <span className="text-xs text-gray-500">{newPostText.length}/280</span>
                        </div>
                        <textarea
                            value={newPostText}
                            onChange={(e) => setNewPostText(e.target.value)}
                            placeholder="What's on your mind about trading?..."
                            className="
                                w-full h-28 bg-[#0F1217] border border-[#2A2D35]
                                rounded-lg p-3 text-gray-300 text-sm focus:outline-none 
                                focus:border-blue-500 transition resize-none
                            "
                            maxLength="280"
                        />
                    </div>

                    {/* Image Upload */}
                    <div>
                        <label className="text-sm text-gray-300 block mb-2">Add Image (Optional)</label>
                        {newPostImage ? (
                            <div className="relative">
                                <img
                                    src={newPostImage}
                                    className="w-full h-40 object-cover rounded-lg border border-[#2A2D35]"
                                    alt="Preview"
                                />
                                <button
                                    onClick={() => setNewPostImage(null)}
                                    className="absolute top-2 right-2 p-1.5 bg-black/70 hover:bg-black/90 rounded-full"
                                >
                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        ) : (
                            <label className="
                                block border-2 border-dashed border-[#2A2D35]
                                rounded-lg p-4 text-center hover:border-blue-500/50
                                transition cursor-pointer bg-[#0F1217]/50
                            ">
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (file) setNewPostImage(URL.createObjectURL(file));
                                    }}
                                />
                                <div className="flex flex-col items-center">
                                    <svg className="w-8 h-8 text-gray-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <p className="text-sm text-gray-400">Click to upload image</p>
                                    <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</p>
                                </div>
                            </label>
                        )}
                    </div>

                    {/* Tags */}
                    <div>
                        <label className="text-sm text-gray-300 block mb-2">Tags (Optional)</label>
                        <input
                            type="text"
                            value={newPostTags}
                            onChange={(e) => setNewPostTags(e.target.value)}
                            placeholder="trading, strategy, market"
                            className="
                                w-full bg-[#0F1217] border border-[#2A2D35]
                                rounded-lg p-3 text-gray-300 text-sm focus:outline-none 
                                focus:border-blue-500 transition
                            "
                        />
                        <div className="flex flex-wrap gap-2 mt-2">
                            {newPostTags.split(',').filter(tag => tag.trim()).map((tag, index) => (
                                <span
                                    key={index}
                                    className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs"
                                >
                                    {tag.trim()}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="px-5 py-4 border-t border-[#2A2D35] bg-[#161920]/50">
                    <div className="flex justify-between">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="px-4 py-2.5 rounded-lg font-medium text-gray-400 hover:text-white hover:bg-[#2A2D35] transition"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleCreatePost}
                            className="px-6 py-2.5 rounded-lg font-semibold bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white transition shadow-lg"
                        >
                            Post
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
)}
        </div>
    );
}

export default CommunityFeed;