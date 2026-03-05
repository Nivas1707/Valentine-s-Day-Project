import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { Heart, Sparkles, Gift, X } from 'lucide-react';

const DUDU_LOADING = "https://media.tenor.com/_Y6uD7wKkZgAAAAj/cute-bear.gif";
const DUDU_ASKING = "/ask.gif";
const DUDU_HAPPY = "/yes.gif";
const STICKER_HEART = "https://media.tenor.com/f0vXkVCXp_sAAAAi/heart-love.gif";

// New Sticker Assets
const STICKER_KISS = "https://media.tenor.com/1YfJjPqqS9AAAAAj/mochi-peach-cat-mochi-cat.gif"; // Keep remote or replace if user provides
const GIFT_PHOTO = "/19.png"; // Updated: User will upload 19.png to public folder

const MEMORIES = [
    { id: 1, caption: "Moment 1", color: "bg-blue-400/20", img: "/1.jpg" },
    { id: 2, caption: "Moment 2", color: "bg-purple-400/20", img: "/2.jpg" },
    { id: 3, caption: "Moment 3", color: "bg-pink-400/20", img: "/3.jpg" },
    { id: 4, caption: "Moment 4", color: "bg-cyan-400/20", img: "/4.jpg" },
    { id: 5, caption: "Moment 5", color: "bg-teal-400/20", img: "/5.jpg" },
    { id: 6, caption: "Moment 6", color: "bg-indigo-400/20", img: "/6.jpg" },
    { id: 7, caption: "Moment 7", color: "bg-rose-400/20", img: "/7.jpg" },
    { id: 8, caption: "Moment 8", color: "bg-amber-400/20", img: "/8.jpg" },
    { id: 9, caption: "Moment 9", color: "bg-emerald-400/20", img: "/9.jpg" },
    { id: 10, caption: "Moment 10", color: "bg-violet-400/20", img: "/10.jpg" },
    { id: 11, caption: "Moment 11", color: "bg-sky-400/20", img: "/11.jpg" },
    { id: 12, caption: "Moment 12", color: "bg-fuchsia-400/20", img: "/12.jpg" },
    { id: 13, caption: "Moment 13", color: "bg-lime-400/20", img: "/13.jpg" },
    { id: 14, caption: "Moment 14", color: "bg-orange-400/20", img: "/14.jpg" },
    { id: 15, caption: "Moment 15", color: "bg-red-400/20", img: "/15.jpg" },
    { id: 16, caption: "Moment 16", color: "bg-slate-400/20", img: "/16.jpg" },
    { id: 17, caption: "Moment 17", color: "bg-zinc-400/20", img: "/17.jpg" },
    { id: 18, caption: "Moment 18", color: "bg-stone-400/20", img: "/18.jpg" },
];

const LOVE_REASONS = [
    "In your eyes, I found my favorite universe 🌌",
    "Your smile represents the sunrise of my darkest days ☀️",
    "Every beat of my heart whispers your name 💓",
    "With you, eternity seems too short a time ⏳",
    "You are the poem the universe wrote for me 📜",
    "You make even the boring days feel magical 🪄",
];

// Start Date for Time Together (YYYY-MM-DD)
const START_DATE = "2021-08-05";

function FloatingHearts() {
    const [hearts, setHearts] = useState([]);

    useEffect(() => {
        const interval = setInterval(() => {
            setHearts(current => {
                const newHeart = {
                    id: Date.now(),
                    x: Math.random() * 100,
                    scale: Math.random() * 0.5 + 0.5,
                    duration: Math.random() * 5 + 5
                };
                return [...current.slice(-20), newHeart]; // Keep last 20
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {hearts.map(heart => (
                <motion.div
                    key={heart.id}
                    initial={{ y: "110vh", x: `${heart.x}vw`, opacity: 0, scale: 0 }}
                    animate={{
                        y: "-10vh",
                        opacity: [0, 1, 0],
                        scale: heart.scale,
                        rotate: [0, 10, -10, 0]
                    }}
                    transition={{ duration: heart.duration, ease: "linear" }}
                    className="absolute text-pink-300/30"
                >
                    <Heart fill="currentColor" size={32} />
                </motion.div>
            ))}
        </div>
    );
}

function LoveReasons() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % LOVE_REASONS.length);
        }, 4000); // Slower for reading poetry
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full max-w-2xl mx-auto text-center p-8 glass-card border-none bg-white/5">
            <h3 className="text-xl text-blue-200/80 mb-8 font-light uppercase tracking-widest">Why I Love Suji</h3>
            <div className="min-h-[120px] flex items-center justify-center relative">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                        transition={{ duration: 0.8 }}
                        className="absolute w-full px-4"
                    >
                        <p className="text-2xl md:text-4xl font-serif italic text-white text-shadow-glow leading-relaxed">
                            "{LOVE_REASONS[index]}"
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>
            <div className="flex justify-center gap-2 mt-8">
                {LOVE_REASONS.map((_, i) => (
                    <div
                        key={i}
                        className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)]' : 'w-2 bg-white/10'}`}
                    />
                ))}
            </div>
        </div>
    );
}

function TimeTogether() {
    const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const timer = setInterval(() => {
            const start = new Date(START_DATE).getTime();
            const now = new Date().getTime();
            const distance = now - start;

            setTime({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000),
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-wrap gap-4 md:gap-8 justify-center items-center text-center p-8 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl"
        >
            {Object.entries(time).map(([label, value]) => (
                <div key={label} className="flex flex-col min-w-[80px]">
                    <span className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-blue-200 to-cyan-200 drop-shadow-lg">
                        {value}
                    </span>
                    <span className="text-xs md:text-sm text-blue-200/60 uppercase tracking-[0.2em] mt-2">{label}</span>
                </div>
            ))}
        </motion.div>
    );
}

function App() {
    const [loading, setLoading] = useState(true);
    const [proposalStatus, setProposalStatus] = useState('asking');
    const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
    const [selectedImage, setSelectedImage] = useState(null); // Lightbox State
    const [isGiftOpen, setIsGiftOpen] = useState(false); // Gift State
    const audioRef = useRef(null);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 3500);
        return () => clearTimeout(timer);
    }, []);

    const handleYes = () => {
        setProposalStatus('accepted');
        if (audioRef.current) {
            audioRef.current.play().catch(e => console.log("Audio play failed", e));
        }
    };

    const handleNoHover = () => {
        const maxOffset = 300;
        const newX = (Math.random() * maxOffset * 2) - maxOffset;
        const newY = (Math.random() * maxOffset * 2) - maxOffset;
        setNoBtnPosition({ x: newX, y: newY });
    };

    if (loading) {
        return (
            <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-900 text-white z-50 overflow-hidden relative">
                <div className="relative">
                    <motion.div
                        className="absolute -inset-4 rounded-full border-4 border-t-blue-400 border-r-transparent border-b-cyan-400 border-l-transparent"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                    <motion.div
                        className="absolute -inset-8 rounded-full border-2 border-t-transparent border-r-pink-400/50 border-b-transparent border-l-purple-400/50"
                        animate={{ rotate: -180 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />

                    <motion.img
                        src={DUDU_LOADING}
                        alt="Loading"
                        className="w-48 h-48 rounded-full object-cover border-4 border-white/10 bg-white/5 relative z-10"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 text-center"
                >
                    <h2 className="text-2xl font-light tracking-widest text-blue-200">
                        Gathering cuteness...
                    </h2>
                    <div className="flex gap-1 justify-center mt-2">
                        {[0, 1, 2].map(i => (
                            <motion.div
                                key={i}
                                className="w-2 h-2 bg-pink-400 rounded-full"
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full relative overflow-x-hidden font-sans pb-24">
            <FloatingHearts />
            {proposalStatus === 'accepted' && (
                <Confetti
                    width={window.innerWidth}
                    height={window.innerHeight}
                    numberOfPieces={1000} // More pieces for a "rain" effect
                    recycle={false} // Runs once and flows down
                    gravity={0.08} // Slower, gentle fall
                    initialVelocityY={20} // Starts with a downward push
                    wind={0} // No side-to-side randomness = uniform
                    colors={['#FF69B4', '#FFB6C1', '#87CEFA', '#E0FFFF', '#FF1493', '#FFFFFF']} // Romantic palette + White
                    confettiSource={{ x: 0, y: 0, w: window.innerWidth, h: 0 }} // Ensures it starts from top
                    style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 9999 }} // Ensures it covers everything
                />
            )}

            {/* Lightbox Overlay */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                        className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 cursor-zoom-out"
                    >
                        <motion.button
                            className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
                            onClick={() => setSelectedImage(null)} // Close on X button
                        >
                            <X size={48} />
                        </motion.button>
                        <motion.img
                            src={selectedImage}
                            alt="Memory"
                            className="max-w-full max-h-[90vh] rounded-xl shadow-2xl object-contain border-4 border-white/10"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Background Decor */}
            <div className="fixed inset-0 pointer-events-none z-0">
                {[...Array(30)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute bg-white rounded-full opacity-20"
                        style={{
                            width: Math.random() * 4 + 1 + 'px',
                            height: Math.random() * 4 + 1 + 'px',
                            top: Math.random() * 100 + '%',
                            left: Math.random() * 100 + '%',
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.2, 0.5, 0.2],
                        }}
                        transition={{
                            duration: Math.random() * 5 + 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            <audio ref={audioRef} loop src="https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3" />

            <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center gap-32">

                {/* 1. Hero Section */}
                <motion.section
                    className="flex flex-col items-center justify-center text-center space-y-8"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-purple-200 to-cyan-200 text-shadow-glow mb-6 leading-tight">
                            For my favorite person,<br />
                            <span className="text-white">Suji</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-blue-100/80 font-light tracking-wide">
                            Every moment with you is magic...
                        </p>
                    </motion.div>
                </motion.section>

                {/* 2. Time Together Counter */}
                <section className="w-full max-w-4xl flex flex-col items-center">
                    <p className="text-sm text-blue-200/50 mb-6 uppercase tracking-[0.3em]">Time Suji & I have been together ❤️</p>
                    <TimeTogether />
                </section>

                {/* 3. Love Reasons Carousel */}
                <section className="w-full flex justify-center">
                    <LoveReasons />
                </section>

                {/* 4. Memory Lane Gallery - CLEAN VERSION */}
                <section className="space-y-12 w-full flex flex-col items-center">
                    <motion.div
                        className="text-center space-y-4"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        {/* Title Removed or Simplified if user wants "cleaner" to mean NO title too? "remove words below to each photo" was the request. I'll keep the section title for context. */}
                        <h2 className="text-3xl md:text-4xl font-semibold flex items-center justify-center gap-3 text-white">
                            <Sparkles className="text-yellow-300 w-8 h-8" /> Memory Lane
                        </h2>
                        <p className="text-white/60 text-lg">Click to relive the moment</p>
                    </motion.div>

                    <div className="overflow-x-auto no-scrollbar w-full pb-8">
                        <div className="flex gap-6 px-4 md:justify-center min-w-max">
                            {MEMORIES.map((mem, index) => (
                                <motion.div
                                    key={mem.id}
                                    className={`w-64 h-80 md:w-72 md:h-96 ${mem.color} backdrop-blur-md rounded-3xl border border-white/20 relative overflow-hidden group cursor-pointer shadow-lg`}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ scale: 1.05, y: -10, rotate: index % 2 === 0 ? 2 : -2 }}
                                    onClick={() => setSelectedImage(mem.img)} // Open Lightbox
                                >
                                    {/* Image */}
                                    <div className="absolute inset-0 z-0">
                                        <img
                                            src={mem.img}
                                            alt={mem.caption}
                                            className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                                    </div>

                                    {/* Centered Icon on Hover */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full border border-white/30">
                                            <Sparkles className="text-white w-6 h-6" />
                                        </div>
                                    </div>

                                    {/* Text Removed as requested */}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 5. Proposal Section - Enhanced Animations */}
                <motion.section
                    className="w-full flex flex-col items-center justify-center relative py-12"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    {/* Decorative Stickers - Floating & Rotating */}
                    <motion.img
                        src={STICKER_HEART} alt="sticker"
                        className="absolute -top-12 right-0 md:right-32 w-24 h-24 opacity-80 pointer-events-none"
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 10, -10, 0],
                            scale: [1, 1.1, 1]
                        }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    />
                    <motion.img
                        src={STICKER_KISS} alt="sticker"
                        className="absolute bottom-0 left-0 md:left-32 w-32 h-32 opacity-80 pointer-events-none"
                        animate={{
                            y: [0, -15, 0],
                            rotate: [0, -5, 5, 0],
                        }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                    />

                    <div className="glass-card p-12 md:p-16 w-full max-w-2xl text-center space-y-10 relative overflow-visible">
                        {/* Glow effect */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/20 blur-[120px] -z-10 rounded-full animate-pulse" />

                        {/* Internal Floating Hearts */}
                        {[...Array(5)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute text-pink-400/30"
                                style={{
                                    top: Math.random() * 100 + '%',
                                    left: Math.random() * 100 + '%',
                                }}
                                animate={{
                                    y: [0, -40, 0],
                                    opacity: [0, 1, 0],
                                    scale: [0.5, 1, 0.5],
                                }}
                                transition={{
                                    duration: Math.random() * 3 + 2,
                                    repeat: Infinity,
                                    delay: Math.random() * 2,
                                }}
                            >
                                <Heart size={16 + Math.random() * 16} fill="currentColor" />
                            </motion.div>
                        ))}

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={proposalStatus}
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 1.1, y: -20 }}
                                transition={{ duration: 0.5 }}
                                className="flex flex-col items-center"
                            >
                                <div className="flex justify-center mb-8">
                                    <motion.img
                                        src={proposalStatus === 'asking' ? DUDU_ASKING : DUDU_HAPPY}
                                        alt="Cute Sticker"
                                        className="w-48 h-48 object-contain drop-shadow-2xl transition-transform duration-300 hover:scale-110"
                                        animate={proposalStatus === 'asking' ? { y: [0, -10, 0] } : { scale: [1, 1.1, 1] }}
                                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                                    />
                                </div>

                                <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-200 to-purple-300 mb-10 leading-tight filter drop-shadow-lg">
                                    {proposalStatus === 'asking' ? "Suji, will you be my Valentine?" : "Yay! I love you Suji! ❤️"}
                                </h2>

                                {proposalStatus === 'asking' && (
                                    <div className="flex flex-col md:flex-row gap-8 items-center justify-center w-full relative h-48 md:h-24">
                                        <div className="relative group">
                                            <div className="absolute inset-0 bg-blue-500 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity duration-300 animate-pulse"></div>
                                            <motion.button
                                                whileHover={{ scale: 1.15, boxShadow: "0 0 25px rgba(56, 189, 248, 0.5)" }}
                                                whileTap={{ scale: 0.95 }}
                                                animate={{ scale: [1, 1.05, 1] }}
                                                transition={{
                                                    scale: { duration: 1.5, repeat: Infinity },
                                                }}
                                                onClick={handleYes}
                                                className="relative px-12 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-bold text-2xl shadow-xl hover:shadow-cyan-500/50 transition-all w-48 z-20"
                                            >
                                                YES!
                                            </motion.button>
                                        </div>

                                        {/* NO BUTTON - Runaway Logic */}
                                        <div
                                            className="absolute md:relative w-40 h-16"
                                            style={{
                                                transform: `translate(${noBtnPosition.x}px, ${noBtnPosition.y}px)`,
                                                transition: "transform 0.15s cubic-bezier(0.34, 1.56, 0.64, 1)" // Bouncy transition
                                            }}
                                            onMouseEnter={handleNoHover}
                                            onClick={handleNoHover}
                                        >
                                            <button
                                                className="w-full h-full px-8 py-3 border-2 border-red-400/30 bg-red-500/5 rounded-full text-red-200 font-semibold text-xl hover:bg-red-500/20 whitespace-nowrap backdrop-blur-sm transition-colors cursor-pointer"
                                            >
                                                No
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {proposalStatus === 'accepted' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                        className="text-center space-y-4"
                                    >
                                        <p className="text-2xl text-blue-100 font-light">
                                            You've made me the happiest person in the universe! ✨
                                        </p>
                                        <motion.div
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ repeat: Infinity, duration: 1.5 }}
                                            className="text-6xl mt-4"
                                        >
                                            💖
                                        </motion.div>
                                    </motion.div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Dudu Bubu Footer Animation */}
                    <div className="mt-16 opacity-90 mix-blend-screen hover:scale-105 transition-transform duration-500">
                        <img
                            src="https://media.tenor.com/view/bubu-dudu-valentines-day-happy-valentines-day-bubu-dudu-giving-flowers-gif-27941783"
                            alt="Dudu Bubu Love"
                            className="w-64 h-auto rounded-xl drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                        />
                    </div>
                </motion.section>

                {/* 6. GIFT SECTION - ADJUSTED POSITION */}
                <AnimatePresence>
                    {proposalStatus === 'accepted' && (
                        <motion.section
                            id="gift-section"
                            className="w-full flex justify-center pb-20 pt-24" // Increased top padding to ~6rem (approx 2 inches visual separation from proposal box)
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                        >
                            <AnimatePresence mode="wait">
                                {!isGiftOpen ? (
                                    <motion.div
                                        key="gift-box"
                                        className="cursor-pointer group flex flex-col items-center gap-4"
                                        onClick={() => setIsGiftOpen(true)}
                                        initial={{ opacity: 0, scale: 0 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.5, rotate: 20 }}
                                        whileHover={{ scale: 1.1 }}
                                    >
                                        <motion.div
                                            animate={{ y: [0, -20, 0] }}
                                            transition={{ duration: 0.8, repeat: Infinity, ease: "easeOut" }}
                                            className="relative"
                                        >
                                            {/* Shining Glow behind */}
                                            <div className="absolute inset-0 bg-yellow-400 blur-xl opacity-20 group-hover:opacity-50 animate-pulse" />
                                            <Gift size={120} className="text-pink-400 drop-shadow-2xl relative z-10" strokeWidth={1.5} />
                                        </motion.div>
                                        <p className="text-blue-200 uppercase tracking-widest text-sm animate-pulse">Click to open</p>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="gift-reveal"
                                        className="glass-card p-8 rounded-3xl border border-white/20 max-w-sm"
                                        initial={{ opacity: 0, scale: 0, rotate: -10 }}
                                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                        transition={{ type: "spring", bounce: 0.5 }}
                                    >
                                        <div className="space-y-4 text-center">
                                            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-purple-300">
                                                For You! 💝
                                            </h3>
                                            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] w-full border-4 border-white/10 shadow-inner bg-black/20 cursor-zoom-in" onClick={() => setSelectedImage(GIFT_PHOTO)}>
                                                <img
                                                    src={GIFT_PHOTO}
                                                    alt="Special Gift"
                                                    className="w-full h-full object-contain"
                                                />
                                                <div className="absolute inset-0 pointer-events-none border-4 border-transparent border-t-white/10 rounded-2xl" />
                                            </div>
                                            <p className="text-white/60 text-sm italic">
                                                "The greatest gift is having you in my life"
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.section>
                    )}
                </AnimatePresence>

                {/* Floating Heart Top Left - Adopted Code */}
                <motion.img
                    src={STICKER_HEART}
                    alt="decoration"
                    className="absolute top-10 left-10 w-24 opacity-80 border-4 border-white rounded-2xl shadow-lg rotate-3"
                    animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Floating Bear Bottom Right - Adopted Code */}
                <motion.img
                    src={STICKER_KISS} // Using the Kiss cat as the "bear" placeholder
                    alt="decoration"
                    className="absolute bottom-10 right-10 w-32 opacity-80 border-4 border-white rounded-2xl shadow-lg -rotate-3"
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                />

                {/* SCROLL INDICATOR - CENTERED & TEXT */}
                <ScrollIndicator proposalStatus={proposalStatus} isGiftOpen={isGiftOpen} />

            </div>
        </div>
    );
}

// New Component for clarity
function ScrollIndicator({ proposalStatus, isGiftOpen }) {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            // Check if we are near the bottom of the page
            const scrolledToBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100;
            setVisible(!scrolledToBottom);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (proposalStatus !== 'accepted' || isGiftOpen || !visible) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none"
        >
            <span className="text-blue-200 uppercase tracking-[0.3em] text-xs font-light animate-pulse text-shadow-glow">
                Scroll
            </span>
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="w-10 h-10 border-2 border-white/20 rounded-full flex items-center justify-center bg-white/5 backdrop-blur-sm"
            >
                <motion.div className="w-1 h-1 bg-white rounded-full" />
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-white w-5 h-5 absolute"
                >
                    <path d="M7 13l5 5 5-5" />
                    <path d="M7 6l5 5 5-5" />
                </svg>
            </motion.div>
        </motion.div>
    );
}

export default App;
