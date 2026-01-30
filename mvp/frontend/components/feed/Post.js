"use client";

import { useState, useEffect } from "react";

import { Star, Plus, X } from "lucide-react";

export default function Post() {
    const [isOpen, setIsOpen] = useState(false);
    const [rating, setRating] = useState(null);
    const [comment, setComment] = useState("");
    const [error, setError] = useState("");
    const [posts, setPosts] = useState([]);

    const [showMusicSearch, setShowMusicSearch] = useState(false);
    const [selectedMusic, setSelectedMusic] = useState(null);

    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [musicError, setMusicError] = useState(null);

    const [username, setUsername] = useState(null);
    const [userId, setUserId] = useState(null);

    useEffect(() => {
        if (typeof window !== "undefined") {
            setUsername(localStorage.getItem("username"));
            setUserId(Number(localStorage.getItem("userId")));
        }
    }, []);


    const handleSubmitPost = async (e) => {
        e.preventDefault();

        if (!rating || comment.trim() === "") {
            setError("Merci de mettre une note et un commentaire !");
            return;
        };

        const postData = {
            user: username,
            rating,
            comment,
            createdAt: new Date().toISOString(),
            userId,

            musicTitle: selectedMusic?.name || null,
            musicArtist: selectedMusic?.primaryArtists || null,
            musicCover: selectedMusic?.image?.[0]?.link || null
        };

        try {
            const res = await fetch("http://localhost:3001/api/feed/posts", {
                method:"POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(postData)
            });

            if (!res.ok) {
                throw new Error("Erreur serveur");
            }

            const data = await res.json();
            console.log("Post enregistré :", data);

            //alert("Post créé");
            //handleModal();

            fetchPosts();        
            setIsOpen(false);   
            setComment("");
            setRating(null);
            setError("");

        } catch (err) {
            setError("Erreur lors de la création de la publication");
        };
    };

    const handleModal = () => {
        setIsOpen(!isOpen);
        setComment("");
        setRating(null);
        setError("")
        setSelectedMusic(false)
    };

    const fetchPosts = async () => {
        try {
            const res = await fetch("http://localhost:3001/api/getposts");
            const data = await res.json();
            const safePosts = Array.isArray(data) ? data : data.posts ?? [];
            setPosts(safePosts);
        } catch (err) {
            console.error("Erreur posts", err);
        } 
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    async function searchSongs() {
        if (!query.trim()) return;

        setLoading(true);
        setMusicError(null);
        setResults([]);

        try {
            const res = await fetch(
                `http://localhost:3001/api/music/search?query=${encodeURIComponent(query)}`
            );
            const data = await res.json();
            setResults(data?.data?.results || []);
            setLoading(false);
        } catch {
            setMusicError("Erreur lors de la recherche");
            setLoading(false);
        }
    }

    function selectSong(song) {
        setSelectedMusic(song);
        setShowMusicSearch(false);
        setQuery("");
        setResults([]);
    }

    return (
        <div>
            <button
                onClick={handleModal}
                className="fixed bottom-8 right-8 flex items-center justify-center p-6 rounded-full bg-[#18B309] text-white shadow-lg hover:scale-110 transition-transform cursor-pointer"
            >
                <Plus size={36} className="text-black"/>
            </button>

            <div className="max-w-4xl mx-auto pt-4 divide-y divide-white/10">
                {posts.length === 0 && (
                    <p className="text-gray-500 text-center py-6 text-sm">
                        Aucun post pour le moment
                    </p>
                )}
                {posts.map((post, index) => (
                    <div
                        key={index}
                        className="flex gap-4 px-4 py-5 hover:bg-white/2 transition cursor-pointer"
                    >
                        <div className="w-12 h-12 rounded-full bg-green-200 flex items-center justify-center font-bold text-sm">
                            {post.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-2 text-sm">
                                <h1 className="font-semibold text-white">
                                    {post.name}
                                </h1>
                                <h1 className="text-gray-500">·</h1>
                                <h1 className="text-gray-500 text-xs">
                                    {new Date(post.createdAt).toLocaleString()}
                                </h1>
                            </div>
                            <p className="text-gray-200 mt-1 leading-relaxed">
                                {post.comment}
                            </p>
                            {post.musicTitle && (
                                <div className="flex items-center justify-between mt-4 border border-white/10 rounded-xl p-3 bg-black/20">
                                    <div className="flex gap-3">
                                        <img
                                            src={post.musicCover}
                                            className="w-18 h-18 rounded-md object-cover"
                                        />
                                        <div className="flex flex-col justify-center">
                                            <p className="text-white text-lg font-semibold leading-tight">
                                                {post.musicTitle}
                                            </p>
                                            <p className="text-gray-400 text-sm">
                                                {post.musicArtist}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex gap-1 pr-2">
                                        {[1,2,3,4,5].map((star) => (
                                            <div key={star}>
                                                {post.rating >= star ? <Star fill="#18B309" color="#18B309" size={20}/> : <Star fill="#616161ff" color="#616161ff" size={20}/>}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>


            {isOpen && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50">
                    <div className="bg-[#2e2e2e] border border-white/20 p-8 rounded-2xl relative">
                        <button
                            onClick={handleModal}
                            className="absolute top-3 right-3 p-1 rounded-lg hover:bg-red-500/30 cursor-pointer transition-colors"
                        >
                            <X size={30} color="white" />
                        </button>
                        <form 
                            className="flex flex-col items-center"
                            onSubmit={handleSubmitPost}
                        >
                            <div className="flex items-center gap-8 w-[520px]"> 
                                <div className="flex flex-col items-center justify-center w-[152px] h-[152px] rounded-xl">
                                    {selectedMusic ? (
                                        <>
                                            <img 
                                                src={selectedMusic.image?.[0]?.link}
                                                className="w-full h-auto rounded-lg"
                                            />
                                            <span className="mt-2 text-white text-center whitespace-nowrap">{selectedMusic.name}</span>
                                        </>
                                    ) : (
                                        <div
                                            onClick={() => setShowMusicSearch(true)}
                                            className="flex flex-col items-center justify-center w-full h-full bg-[#18B309] rounded-xl shadow-xl cursor-pointer hover:scale-105 transition"
                                        >
                                            <Plus size={36} />
                                            <span className="mt-2">Ajouter</span>
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <div className="flex gap-2 mt-4">
                                        {[1,2,3,4,5].map((star) => (
                                            <button 
                                                type="button" 
                                                className="cursor-pointer hover:scale-125 transition-transform" 
                                                key={star} 
                                                onClick={() => setRating(star)}
                                            >
                                                {rating >= star ? <Star fill="#18B309" color="#18B309" size={32}/> : <Star color="#616161ff" size={32}/>}
                                            </button>
                                        ))}
                                    </div>
                                    <h1 className="text-[#616161ff] mt-1 text-lg font-semibold">{rating===null ? "Aucune" : `${rating}/5`}</h1>
                                </div>
                            </div>
                            <textarea
                                rows={5}
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                placeholder="Qu'est-ce que tu as pensé de ce son ?"
                                className="w-full rounded-xl bg-[#4b4b4bff] text-white px-4 py-3 my-10 resize-none focus:outline-none focus:ring-2 focus:ring-[#18B309]"
                            />
                            {error && <p className="text-red-700 justify-center mb-5">{error}</p>}
                            <div className="flex justify-end w-full">
                                <button 
                                    type="submit"
                                    className="px-8 py-3 rounded-xl font-semibold text-black bg-[#18B309] hover:scale-105 shadow-lg" 
                                >
                                    Publier
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showMusicSearch && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50">
                    <div className="relative w-full max-w-2xl max-h-[40rem] bg-[#2e2e2e] border border-white/20 p-8 rounded-2xl flex flex-col">
                    
                        <button
                            onClick={() => setShowMusicSearch(false)}
                            className="absolute top-3 right-3 p-1 rounded-lg hover:bg-red-500/30 cursor-pointer transition-colors"
                        >
                            <X size={30} color="white" />
                        </button>

                        <h1 className="text-white text-3xl font-bold mb-6 text-center">
                            Recherche une musique
                        </h1>

                        <div className="flex gap-3 mb-6">
                            <input
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && searchSongs()}
                                placeholder="Nom du titre ou de l'artiste"
                                className="flex-1 bg-[#2a2a2a] border border-white/10 text-white px-4 py-2 rounded-lg"
                            />
                            <button
                                onClick={searchSongs}
                                className="bg-[#18B309] text-black px-5 rounded-lg font-semibold"
                            >
                                Recherche
                            </button>
                        </div>

                        {loading && <p className="text-white text-center">Recherche en cours...</p>}
                        {musicError && <p className="text-red-500 text-center">{musicError}</p>}

                        <div className="flex-1 overflow-y-auto pr-2 space-y-3">
                            {results.map((song, index) => (
                                <div
                                    key={index}
                                    className="flex gap-4 bg-[#2a2a2a] p-4 rounded-xl hover:bg-[#333] transition"
                                >
                                    <img
                                        src={song.image?.[0]?.link}
                                        className="w-20 h-20 rounded-lg"
                                    />
                                    <div className="flex-1">
                                        <div className="text-white font-bold">
                                            {song.name}
                                        </div>
                                        <div className="text-gray-400 text-sm mb-2">
                                            {song.primaryArtists}
                                        </div>
                                        <button
                                            onClick={() => selectSong(song)}
                                            className="bg-[#18B309] text-black px-4 py-1 rounded-lg font-semibold"
                                        >
                                            Choisir
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};