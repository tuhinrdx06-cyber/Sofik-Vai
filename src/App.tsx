import React, { useState, useEffect } from "react";
import { 
  Play, 
  Download, 
  Settings, 
  Lock, 
  Trash2, 
  Plus, 
  RotateCcw, 
  X, 
  Check, 
  Search, 
  Video, 
  Eye, 
  Clock, 
  Flame, 
  Compass, 
  SlidersHorizontal 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface VideoItem {
  id: string;
  image: string;
  title: string;
  time: string;
  views: string;
}

const DEFAULT_VIDEOS: VideoItem[] = [
  {
    id: "v1",
    image: "https://i.postimg.cc/FHLD2BFM/xn-9-t.jpg",
    title: "Indian hot neighbors Bhabhi amazing erotic sex with Punjabi man! Clear Hindi audio",
    time: "6:54",
    views: "4.7M"
  },
  {
    id: "v2",
    image: "https://i.postimg.cc/vHPJQksB/xn-27-t.jpg",
    title: "Desi Sexy girl Hardcore Sex! Love you babe",
    time: "7:54",
    views: "5.2M"
  },
  {
    id: "v3",
    image: "https://i.postimg.cc/MTQ6Rxz3/xn-6-t.jpg",
    title: "Desi wife hard core fuking",
    time: "5:45",
    views: "879k"
  },
  {
    id: "v4",
    image: "https://i.postimg.cc/tJX1kL1h/xv-30-t.jpg",
    title: "Desi indian Student College Girl Sex With Her Boyfriend",
    time: "5:45",
    views: "8.2M"
  }
];

const AD_LINK = "https://www.effectivecpmnetwork.com/x7thptijz?key=a5aeba2e6c602b4f7d24df8138f67dd5";

export default function App() {
  const [videos, setVideos] = useState<VideoItem[]>(() => {
    try {
      const saved = localStorage.getItem("tale_viral_videos");
      return saved ? JSON.parse(saved) : DEFAULT_VIDEOS;
    } catch {
      return DEFAULT_VIDEOS;
    }
  });

  const [password, setPassword] = useState("");
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [adminError, setAdminError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // States for Editing/Adding Video inside the admin panel
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [editImage, setEditImage] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editTime, setEditTime] = useState("");
  const [editViews, setEditViews] = useState("");

  // States for adding a new product/video
  const [newImage, setNewImage] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newTime, setNewTime] = useState("");
  const [newViews, setNewViews] = useState("");

  // Trigger global click redirect
  const handleGlobalClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    // Do not redirect if the user is clicking anything inside the admin modal or admin-related buttons
    if (target.closest(".admin-exclude")) {
      return;
    }
    // Open ad link in a new tab exactly as requested
    window.open(AD_LINK, "_blank", "noopener,noreferrer");
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "1231123") {
      setIsAdminUnlocked(true);
      setShowPasswordModal(false);
      setAdminError("");
      setPassword("");
    } else {
      setAdminError("ভুল পাসওয়ার্ড! আবার চেষ্টা করুন।");
    }
  };

  const handleSaveVideoChanges = (id: string) => {
    const updated = videos.map((v) => {
      if (v.id === id) {
        return {
          ...v,
          image: editImage,
          title: editTitle,
          time: editTime,
          views: editViews,
        };
      }
      return v;
    });
    setVideos(updated);
    localStorage.setItem("tale_viral_videos", JSON.stringify(updated));
    setEditingVideoId(null);
    showNotice("ভিডিও সফলভাবে আপডেট করা হয়েছে!");
  };

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newImage) {
      alert("শিরোনাম এবং ইমেজ লিংক আবশ্যিক!");
      return;
    }
    const newVideo: VideoItem = {
      id: "v_" + Date.now(),
      image: newImage,
      title: newTitle,
      time: newTime || "5:00",
      views: newViews || "100k",
    };
    const updated = [...videos, newVideo];
    setVideos(updated);
    localStorage.setItem("tale_viral_videos", JSON.stringify(updated));
    setNewImage("");
    setNewTitle("");
    setNewTime("");
    setNewViews("");
    showNotice("নতুন ভিডিও যুক্ত করা হয়েছে!");
  };

  const handleDeleteVideo = (id: string) => {
    if (confirm("আপনি কি নিশ্চিত যে এই থাম্বনেইলটি ডিলিট করতে চান?")) {
      const updated = videos.filter((v) => v.id !== id);
      setVideos(updated);
      localStorage.setItem("tale_viral_videos", JSON.stringify(updated));
      showNotice("থাম্বনেইল ডিলিট করা হয়েছে!");
    }
  };

  const handleResetToDefaults = () => {
    if (confirm("আপনি কি সমস্ত থাম্বনেইল ডিফল্ট অবস্থায় ফেরত নিতে চান?")) {
      setVideos(DEFAULT_VIDEOS);
      localStorage.setItem("tale_viral_videos", JSON.stringify(DEFAULT_VIDEOS));
      setEditingVideoId(null);
      showNotice("সফলভাবে ডিফল্ট রিসেট করা হয়েছে!");
    }
  };

  const startEditing = (video: VideoItem) => {
    setEditingVideoId(video.id);
    setEditImage(video.image);
    setEditTitle(video.title);
    setEditTime(video.time);
    setEditViews(video.views);
  };

  const showNotice = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg("");
    }, 4000);
  };

  return (
    <div 
      onClick={handleGlobalClick} 
      className="min-h-screen bg-[#0f0f0f] text-[#f1f1f1] selection:bg-red-600 selection:text-white relative font-sans flex flex-col cursor-pointer"
      id="app-root-container"
    >
      {/* HEADER SECTION */}
      <header className="sticky top-0 z-40 bg-[#0f0f0f]/95 backdrop-blur-md border-b border-[#272727] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Mock Menu Icon */}
          <div className="p-2 hover:bg-[#272727] rounded-full hidden sm:block">
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M21 6H3V5h18v1zm0 5H3v1h18v-1zm0 6H3v1h18v-1z"></path></svg>
          </div>
          {/* Logo with YouTube feeling */}
          <div className="flex items-center gap-1.5 font-display text-xl font-bold tracking-tight text-white">
            <div className="bg-red-600 px-2 py-1 rounded-lg text-white font-black flex items-center justify-center gap-1 shadow-lg shadow-red-600/20">
              <Play size={16} fill="white" className="ml-0.5" />
            </div>
            <span>Tale Viral Link</span>
            <span className="text-[10px] uppercase font-bold text-red-500 bg-red-950 px-1.5 py-0.2 rounded border border-red-900 ml-1">HOT 🔥</span>
          </div>
        </div>

        {/* MOCK SEARCH BOX */}
        <div className="hidden md:flex items-center max-w-xl w-full mx-4">
          <div className="flex w-full bg-[#121212] border border-[#303030] rounded-l-full px-4 py-2 focus-within:border-blue-500 transition-colors">
            <input 
              type="text" 
              placeholder="Search viral video compilation..." 
              className="bg-transparent text-sm text-gray-200 outline-none w-full placeholder-gray-500" 
              readOnly 
            />
          </div>
          <button className="bg-[#222222] border-y border-r border-[#303030] rounded-r-full px-6 py-2 hover:bg-[#2c2c2c] transition-colors flex items-center justify-center">
            <Search size={16} className="text-gray-400" />
          </button>
        </div>

        {/* RIGHT AREA - USER PROTO TYPE */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center bg-[#212121] text-xs font-semibold px-3 py-1.5 rounded-full text-red-400 border border-red-950/40 gap-1 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-red-500"></span>
            <span>Live compilation</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-red-600 font-bold text-white flex items-center justify-center text-sm shadow-md">
            T
          </div>
        </div>
      </header>

      {/* COMPACT FLOATING BAR WITH METRICS */}
      <div className="bg-gradient-to-r from-red-950/40 via-[#181818] to-red-950/40 border-b border-[#212121] py-2 px-4 shadow-sm text-center">
        <p className="text-xs sm:text-sm text-gray-400 tracking-wide">
          ⚡ 
          <span className="text-white font-semibold"> WARNING: </span> 
          All links are highly restricted to mature audiences. Select a video, click <span className="font-bold text-red-500">WATCH</span> or <span className="font-bold text-emerald-500">DOWNLOAD</span> to access the source file.
        </p>
      </div>

      {/* EXTRA PILL NAVIGATION FOR REAL AUTHENTICITY */}
      <div className="px-4 py-3 bg-[#0F0F0F] flex gap-2 overflow-x-auto no-scrollbar scroll-smooth">
        {["All Videos", "Trending Hot", "Indian Bhabhi Collection", "Hardcore Desi", "University Campus", "Viral Reels", "Latest High Quality"].map((pill, idx) => (
          <span key={idx} className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap font-medium transition-colors cursor-pointer ${idx === 0 ? 'bg-white text-black' : 'bg-[#212121] text-gray-200 hover:bg-[#2c2c2c]'}`}>
            {pill}
          </span>
        ))}
      </div>

      {/* CORE HERO SECTION */}
      <main className="flex-grow px-4 py-6 max-w-7xl mx-auto w-full">
        {/* Main Grid of Video Thumbnails */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {videos.map((video) => (
            <div 
              key={video.id} 
              className="bg-[#181818] rounded-xl overflow-hidden shadow-xl border border-[#262626] flex flex-col hover:border-[#383838] transition-all hover:shadow-2xl hover:translate-y-[-2px] group"
              id={`card-${video.id}`}
            >
              {/* IMAGE WRAPPER WITH OVERLAYS */}
              <div className="relative aspect-video bg-[#050505] overflow-hidden">
                <img 
                  src={video.image} 
                  alt={video.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none referrerPolicy='no-referrer'" 
                  referrerPolicy="no-referrer"
                />
                
                {/* VIDEOTIME WRAPPER */}
                <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-[11px] font-mono font-semibold tracking-wide text-white flex items-center gap-1 border border-white/10">
                  <Clock size={10} className="text-red-500" />
                  <span>{video.time}</span>
                </div>

                {/* AGE RESTRICTED MOCK ICON */}
                <div className="absolute top-2 left-2 bg-red-600/90 text-[10px] font-bold text-white px-2 py-0.5 rounded backdrop-blur-sm tracking-widest shadow-md">
                  18+
                </div>

                {/* PULSING STREAM DOT */}
                <div className="absolute top-2 right-2 bg-black/60 px-2 py-0.5 rounded text-[9px] font-bold text-red-500 flex items-center gap-1 backdrop-blur-sm uppercase">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></span>
                  <span>Ultra HD</span>
                </div>

                {/* OVERLAY PLAY HOVER GLASS */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-red-600 hover:bg-red-700 text-white p-3.5 rounded-full scale-90 group-hover:scale-100 transition-all duration-300 shadow-lg shadow-red-600/50">
                    <Play fill="white" size={24} className="ml-0.5" />
                  </div>
                </div>
              </div>

              {/* CARD DETAILS */}
              <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                  {/* Title & channel metadata */}
                  <div className="flex gap-2.5 items-start">
                    {/* Mock channel image code */}
                    <div className="w-9 h-9 rounded-full bg-[#272727] text-white flex-shrink-0 font-bold text-[11px] flex items-center justify-center uppercase border border-[#3e3e3e]">
                      HOT
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-sans text-sm font-semibold leading-snug text-gray-100 line-clamp-2 uppercase group-hover:text-red-500 transition-colors">
                        {video.title}
                      </h3>
                      {/* Subtitles (channel info, view counts) */}
                      <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1.5 font-mono">
                        <span className="text-red-400 font-semibold flex items-center gap-0.5">
                          Tale Viral Video
                          <Check size={11} className="text-blue-400 bg-blue-900/50 rounded-full p-0.5 fill-current" />
                        </span>
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                        <span className="flex items-center gap-1">
                          <Eye size={12} className="text-gray-400" />
                          {video.views} views
                        </span>
                        <span>•</span>
                        <span>2 hours ago</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* ACTIONS - WATCH & DOWNLOAD BUTTONS CLIENT REACTION */}
                <div className="mt-4 pt-3 border-t border-[#262626] grid grid-cols-2 gap-2">
                  <button 
                    className="bg-red-600 hover:bg-red-700 text-white py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-red-600/10 cursor-pointer"
                    id={`watch-btn-${video.id}`}
                  >
                    <Play size={13} fill="currentColor" />
                    <span>WATCH ONLINE</span>
                  </button>
                  <button 
                    className="bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-emerald-600/10 cursor-pointer"
                    id={`download-btn-${video.id}`}
                  >
                    <Download size={13} />
                    <span>DOWNLOAD</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ADDITIONAL TRUST SIGNS & AD SECTIONS FOR OPTIMIZED CONVERSION */}
        <div className="mt-12 bg-gradient-to-br from-[#121212] to-[#1a1a1a] p-6 sm:p-8 rounded-2xl border border-[#2e2e2e] text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
          {/* Subtle light effect glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-32 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white uppercase flex items-center justify-center gap-2">
            <Flame className="text-red-500 animate-bounce" size={24} />
            Instant Playback and Torrent Links
          </h2>
          <p className="text-gray-400 text-sm mt-2 max-w-2xl mx-auto">
            Get unlimited 1080p, 4K resolution downloads and super-fast peer connections. Select any catalog from our premium database. All links are direct and secure.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs font-mono text-gray-400">
            <span className="bg-[#242424] px-3 py-1.5 rounded-lg border border-[#333333]">🚀 FAST CDN CHANNELS</span>
            <span className="bg-[#242424] px-3 py-1.5 rounded-lg border border-[#333333]">🔓 NO REGISTRATION</span>
            <span className="bg-[#242424] px-3 py-1.5 rounded-lg border border-[#333333]">👤 100% SECURE VPN ENCRYPTED</span>
          </div>

          <div className="mt-8 flex justify-center">
            <button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold px-8 py-3.5 rounded-xl flex items-center gap-2 text-sm shadow-xl shadow-red-600/20 uppercase tracking-wider animate-pulse cursor-pointer">
              <Play fill="white" size={16} /> Load All High Definition Videos Now 
            </button>
          </div>
        </div>
      </main>

      {/* FOOTER & ACCIDENT EXCLUDE SECRET ADMIN BUTTON */}
      <footer className="bg-[#0b0b0b] border-t border-[#1a1a1a] py-8 text-center text-xs text-gray-500 mt-auto px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-gray-400">Tale Viral Link &copy; 2018-2026</p>
            <p className="mt-1">Designed with highly optimized user conversion ratios. Daily automated uploads.</p>
          </div>
          <div className="flex gap-4 text-gray-400">
            <span>Server Time: 2026-06-17 UTC</span>
            <span>|</span>
            <span>Uptime: 99.9%</span>
          </div>
        </div>

        {/* SECRET TINY ADMIN BUTTON - PLACED DISCREETLY AT THE END OF ALL FOOTER TEXTS */}
        <div className="mt-6 flex justify-center">
          <p className="text-[10px] text-gray-700 tracking-widest select-none">
            DMCE and Privacy claims registry. For content reports click 
            {/* The secret trigger button: just a period '.' but wrapped in admin-exclude to prevent ad route */}
            <span 
              onClick={(e) => {
                e.stopPropagation();
                setShowPasswordModal(true);
              }}
              className="admin-exclude text-red-900/60 hover:text-red-700/80 font-bold px-1 ml-0.5 cursor-pointer select-none underline"
            >
              here
            </span>
            .
          </p>
        </div>
      </footer>

      {/* PASSWORD PROTECTION MODAL */}
      <AnimatePresence>
        {showPasswordModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 admin-exclude">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#181818] border border-[#333333] rounded-2xl max-w-sm w-full p-6 shadow-2xl relative"
            >
              <button 
                onClick={() => {
                  setShowPasswordModal(false);
                  setAdminError("");
                }}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                <X size={18} />
              </button>

              <div className="text-center mb-6">
                <div className="mx-auto w-12 h-12 bg-red-950 text-red-500 rounded-full flex items-center justify-center mb-3">
                  <Lock size={20} />
                </div>
                <h3 className="font-display font-bold text-lg text-white">অ্যাডমিন পাসওয়ার্ড লিখুন</h3>
                <p className="text-xs text-gray-400 mt-1">প্রদত্ত পাসওয়ার্ড টাইপ করে প্যানেলটি আনলক করুন</p>
              </div>

              <form onSubmit={handlePasswordSubmit}>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="পাসওয়ার্ড যেমন: 1231123" 
                  className="w-full bg-[#272727] text-white border border-[#444] rounded-lg px-4 py-2.5 outline-none focus:border-red-500 text-center text-sm mb-3 tracking-widest"
                  autoFocus
                />
                
                {adminError && (
                  <p className="text-xs text-red-500 mb-3 text-center font-medium bg-red-950/40 py-1.5 rounded">
                    {adminError}
                  </p>
                )}

                <button 
                  type="submit" 
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-sm py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <Check size={16} />
                  <span>আনলক করুন</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ADMIN CONSOLE DASHBOARD OVERLAY */}
      <AnimatePresence>
        {isAdminUnlocked && (
          <div className="fixed inset-0 z-50 bg-[#0c0c0cec] backdrop-blur-md overflow-y-auto p-4 md:p-8 admin-exclude">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="max-w-4xl mx-auto bg-[#141414] border border-[#2b2b2b] rounded-2xl shadow-2xl p-6 relative mt-4 mb-12"
            >
              {/* ADMIN HEADER */}
              <div className="flex items-center justify-between border-b border-[#2b2b2b] pb-4 mb-6">
                <div className="flex items-center gap-2 text-red-500">
                  <Settings className="animate-spin-slow" size={24} />
                  <h2 className="font-display text-xl font-bold tracking-tight text-white">Tale Viral Link - Admin Console</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={handleResetToDefaults}
                    className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold text-xs px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 uppercase"
                    title="ডিফল্ট ৪টি থাম্বনেইলে ফেরত নিয়ে যান"
                  >
                    <RotateCcw size={14} />
                    <span>ডিফল্ট রিসেট</span>
                  </button>
                  <button 
                    onClick={() => setIsAdminUnlocked(false)}
                    className="bg-[#242424] hover:bg-red-600 hover:text-white text-gray-300 font-bold text-xs p-2 rounded-lg transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* FLOATING SUCCESS NOTIFICATION */}
              {successMsg && (
                <div className="bg-emerald-950 border border-emerald-500 text-emerald-400 p-3 rounded-lg text-sm mb-6 flex items-center gap-2 font-medium">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                  {successMsg}
                </div>
              )}

              {/* ADMIN INTERACTION EXPLANATION */}
              <div className="bg-[#1c1c1c] p-4 rounded-xl text-xs text-gray-400 mb-6 border border-[#2e2e2e]">
                💡 <span className="text-white font-semibold">পরামর্শ:</span> আপনি স্থায়ী এবং স্থায়ীভাবে এডিটের উদ্দেশ্যে এখানে থাকা থাম্বনেইলগুলো এডিট বা ডিলিট করতে পারেন। ব্রাউজারের রিফ্রেশ দিলেও এই ডাটা <span className="text-red-400">localStorage</span> এর মাধ্যমে স্থায়ী থাকবে। ডিফল্ট ভিডিও গুলোতে পুনরায় ফিরে যেতে উপরে <strong className="text-yellow-500">"ডিফল্ট রিসেট"</strong> বাটনে ক্লিক করুন।
              </div>

              {/* EXISTING VIDEOS LIST FOR EDITING */}
              <h3 className="text-sm font-bold tracking-wide uppercase text-gray-400 mb-3 flex items-center gap-2">
                <Video size={16} className="text-red-500" /> বর্তমান ৩টি / ৪টি থাম্বনেইল তালিকা
              </h3>
              
              <div className="space-y-4 mb-8">
                {videos.map((video) => (
                  <div 
                    key={video.id} 
                    className="bg-[#1c1c1c] border border-[#2b2b2b] rounded-xl p-4 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center"
                  >
                    {/* VIDEO INFORMATION SNAPSHOT */}
                    <div className="flex gap-3 items-start">
                      <img 
                        src={video.image} 
                        alt="Preview" 
                        className="w-28 aspect-video object-cover rounded-md border border-[#3c3c3c] bg-[#0c0c0c] select-none referrerPolicy='no-referrer'" 
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="font-semibold text-sm line-clamp-1 text-white">{video.title}</h4>
                        <p className="text-xs text-gray-400 mt-1">সময়: <span className="text-red-400 font-mono">{video.time}</span> | ভিউ: <span className="text-red-400 font-mono">{video.views}</span></p>
                        <p className="text-[10px] text-gray-500 mt-0.5 line-clamp-1 italic break-all">{video.image}</p>
                      </div>
                    </div>

                    {/* ACTIONS FOR THIS VIDEO */}
                    <div className="flex gap-2 w-full md:w-auto justify-end border-t border-[#262626] md:border-none pt-3 md:pt-0">
                      {editingVideoId === video.id ? (
                        <span className="text-xs text-yellow-500 font-semibold px-2.5 py-1.5 bg-yellow-950/40 rounded-lg border border-yellow-900 animate-pulse">
                          এডিটিং মুড সক্রিয়
                        </span>
                      ) : (
                        <>
                          <button 
                            onClick={() => startEditing(video)}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3 py-1.5 rounded-lg transition-colors"
                          >
                            সম্পাদনা (Edit)
                          </button>
                          <button 
                            onClick={() => handleDeleteVideo(video.id)}
                            className="bg-red-950 text-red-500 hover:bg-red-600 hover:text-white border border-red-900 font-bold text-xs p-1.5 rounded-lg transition-colors"
                            title="মুছে ফেলুন"
                          >
                            <Trash2 size={15} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* DYNAMIC EDIT FORM SECTION */}
              {editingVideoId && (
                <div className="bg-[#1c1c1c] border-2 border-blue-900 rounded-xl p-5 mb-8">
                  <div className="flex justify-between items-center mb-4 pb-2 border-b border-[#2b2b2b]">
                    <h4 className="text-sm font-bold text-yellow-500 flex items-center gap-1">
                      ✏️ ভিডিও এডিট করুন
                    </h4>
                    <button 
                      onClick={() => setEditingVideoId(null)}
                      className="text-gray-400 hover:text-white"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-xs text-gray-400 mb-1 font-semibold">শিরোনাম/Title</label>
                      <input 
                        type="text" 
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="bg-[#242424] border border-[#3e3e3e] rounded-lg px-3 py-2 text-sm text-white focus:border-yellow-500 outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-xs text-gray-400 mb-1 font-semibold">থাম্বনেইল ইমেজ লিংক/Image Link URL</label>
                      <input 
                        type="text" 
                        value={editImage}
                        onChange={(e) => setEditImage(e.target.value)}
                        className="bg-[#242424] border border-[#3e3e3e] rounded-lg px-3 py-2 text-sm text-white focus:border-yellow-500 outline-none font-mono"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-xs text-gray-400 mb-1 font-semibold">ভিডিও দৈর্ঘ্য সময়/Video Time (উদা: 6:54)</label>
                      <input 
                        type="text" 
                        value={editTime}
                        onChange={(e) => setEditTime(e.target.value)}
                        className="bg-[#242424] border border-[#3e3e3e] rounded-lg px-3 py-2 text-sm text-white focus:border-yellow-500 outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-xs text-gray-400 mb-1 font-semibold">ভিউজ মিটার/Views Count (উদা: 4.7M)</label>
                      <input 
                        type="text" 
                        value={editViews}
                        onChange={(e) => setEditViews(e.target.value)}
                        className="bg-[#242424] border border-[#3e3e3e] rounded-lg px-3 py-2 text-sm text-white focus:border-yellow-500 outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2.5 mt-5">
                    <button 
                      onClick={() => setEditingVideoId(null)}
                      className="bg-[#2b2b2b] hover:bg-[#3d3d3d] text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors"
                    >
                      বাতিল করুন
                    </button>
                    <button 
                      onClick={() => handleSaveVideoChanges(editingVideoId)}
                      className="bg-yellow-600 hover:bg-yellow-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors"
                    >
                      পরিবর্তনগুলো সেভ করুন
                    </button>
                  </div>
                </div>
              )}

              {/* NEW VIDEO ADDITION FORM */}
              <div className="bg-[#1c1c1c] border border-[#2b2b2b] rounded-xl p-5">
                <h4 className="text-sm font-bold text-white mb-4 pb-2 border-b border-[#2b2b2b] flex items-center gap-1.5">
                  <Plus size={16} className="text-emerald-500" /> নতুন থাম্বনেইল যুক্ত করুন / Add custom video slot
                </h4>

                <form onSubmit={handleAddVideo} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-xs text-gray-400 mb-1 font-semibold">ভিডিওর শিরোনাম (Title)</label>
                      <input 
                        type="text" 
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder="উদা: Desi wife extreme compilation"
                        className="bg-[#242424] border border-[#3e3e3e] rounded-lg px-3 py-2 text-sm text-white focus:border-emerald-500 outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-xs text-gray-400 mb-1 font-semibold">থাম্বনেইল ইমেজ ইউআরএল (Image URL Link)</label>
                      <input 
                        type="text" 
                        value={newImage}
                        onChange={(e) => setNewImage(e.target.value)}
                        placeholder="https://i.postimg.cc/.../img.jpg"
                        className="bg-[#242424] border border-[#3e3e3e] rounded-lg px-3 py-2 text-sm text-white focus:border-emerald-500 outline-none font-mono"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-xs text-gray-400 mb-1 font-semibold">সময় দৈঘ্য (Duration - e.g. 5:45)</label>
                      <input 
                        type="text" 
                        value={newTime}
                        onChange={(e) => setNewTime(e.target.value)}
                        placeholder="6:54"
                        className="bg-[#242424] border border-[#3e3e3e] rounded-lg px-3 py-2 text-sm text-white focus:border-emerald-500 outline-none"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-xs text-gray-400 mb-1 font-semibold">ভিউজ সীমা (Views - e.g. 8.2M)</label>
                      <input 
                        type="text" 
                        value={newViews}
                        onChange={(e) => setNewViews(e.target.value)}
                        placeholder="1.2M"
                        className="bg-[#242424] border border-[#3e3e3e] rounded-lg px-3 py-2 text-sm text-white focus:border-emerald-500 outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button 
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-lg transition-colors flex items-center gap-1.5 uppercase"
                    >
                      <Plus size={14} />
                      <span>যুক্ত করুন (Add Video)</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* CLOSE ADMIN PANEL BUTTON */}
              <div className="mt-8 pt-4 border-t border-[#2b2b2b] flex justify-end">
                <button 
                  onClick={() => setIsAdminUnlocked(false)}
                  className="bg-[#2d2d2d] hover:bg-[#3d3d3d] text-white font-bold text-xs px-5 py-2.5 rounded-lg transition-colors flex items-center gap-1.5 uppercase"
                >
                  <Check size={14} />
                  <span>প্যানেল বন্ধ করুন</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
