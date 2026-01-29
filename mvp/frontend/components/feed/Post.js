"use client";

import { useState, useEffect } from "react";

import { Star, Plus, X } from "lucide-react";

export default function Post() {
    const [isOpen, setIsOpen] = useState(false);
    const [rating, setRating] = useState(null);
    const [comment, setComment] = useState("");
    const [error, setError] = useState("");
    const [posts, setPosts] = useState([]);

    const username = localStorage.getItem("username");
    const userId = parseInt(localStorage.getItem("userId"));;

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
            userId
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
    };

    const fetchPosts = async () => {
        try {
            const res = await fetch("http://localhost:3001/api/getposts");
            const data = await res.json();
            setPosts(data);
        } catch (err) {
            console.error("Erreur posts", err);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    return (
        <div>
            <button
                onClick={handleModal}
                className="fixed bottom-8 right-8 flex items-center justify-center p-6 rounded-full bg-[#18B309] text-white shadow-lg hover:scale-110 transition-transform cursor-pointer"
            >
                <Plus size={36} className="text-black"/>
            </button>



            <div className="max-w-xl mx-auto mt-10 space-y-4">
                {posts.length === 0 && (
                    <p className="text-gray-400 text-center">
                        Aucun post pour le moment
                    </p>
                )}

                {posts.map((post, index) => (
                    <div
                        key={index}
                        className="bg-[#2e2e2e] p-4 rounded-xl border border-white/10 text-white"
                    >
                    <div className="flex justify-between mb-2">
                        <span className="font-semibold">{post.name}</span>
                        <span className="text-[#18B309] font-bold">
                            {post.rating}/5
                        </span>
                    </div>

                    <p className="text-gray-300">{post.comment}</p>

                    <p className="text-xs text-gray-500 mt-2">
                        {new Date(post.createdAt).toLocaleString()}
                    </p>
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
                                <div className="flex flex-col items-center justify-center w-38 h-38 bg-[#18B309] rounded-xl shadow-xl text-black font-semibold">
                                    <Plus size={36} />
                                    <span className="mt-2">Ajouter</span>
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
        </div>
    );
};