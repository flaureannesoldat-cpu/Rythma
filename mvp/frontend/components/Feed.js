"use client";

import { useState } from "react";
import { Star } from "lucide-react";

export default function Feed() {
    const [isOpen, setIsOpen] = useState(false);
    const [rating, setRating] = useState(null);
    const [comment, setComment] = useState("");
    const [error, setError] = useState("");

    const username = "Unkown (à changer)";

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
        };

        try {
            const res = await fetch("/api/feed/posts", {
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

            alert("Post créé (Ouais c degeux, mais c'est le but)");
            handleModal();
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

    return (
        <div>
            <button
                onClick={handleModal}
                className="cursor-pointer m-5 px-4 py-2 text-sm hover:bg-gray-700 text-xl"
            >
                + Créer un post
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
                    <div className="bg-white p-6">
                        <h1 className="items-center justify-center text-black">Nouveau post</h1>
                        <form 
                            className="flex flex-col items-center"
                            onSubmit={handleSubmitPost}
                        >
                            <h1 className="m-5 p-10 bg-gray-200 text-black">Musique</h1>
                            <div className="flex">
                                {[1,2,3,4,5].map((star) => (
                                    <button 
                                        type="button" 
                                        className="cursor-pointer" 
                                        key={star} 
                                        onClick={() => setRating(star)}
                                    >
                                        {rating >= star ? <Star fill="black" color="black"/> : <Star color="gray"/>}
                                    </button>
                                ))}
                            </div>
                            <h1 className="text-black">Note : {rating===null ? "Aucune" : `${rating} étoiles`}</h1>
                            <textarea
                                rows={3}
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                placeholder="Ton ressenti sur ce son ..."
                                className="my-4 border border-black text-black resize-none"
                            />
                            <div className="flex gap-4">
                                <button 
                                    type="submit"
                                    className="cursor-pointer text-black" 
                                >
                                    Publier
                                </button>
                                <button 
                                    type="button"
                                    className="cursor-pointer text-black" 
                                    onClick={handleModal}
                                >
                                    Annuler
                                </button>
                            </div>
                            {error && <p className="text-red-500 justify-center">{error}</p>}
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};