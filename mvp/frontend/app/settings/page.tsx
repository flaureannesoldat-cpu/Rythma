"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Settings() {
  const [profileImage, setProfileImage] = useState("/User.png");
  const [username, setUsername] = useState("Pon is back");
  const [nameInput, setNameInput] = useState("Pon is back");
  const [userHandle, setUserHandle] = useState("@ponsks34");
  const [handleInput, setHandleInput] = useState("ponsks34");
  const [emailInput, setEmailInput] = useState("ponsks34@example.com");
  const [bioInput, setBioInput] = useState("");
  const [activeSection, setActiveSection] = useState("profile");
  const [favoriteMusics, setFavoriteMusics] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Charger l'image de profil et le pseudo depuis localStorage au montage
  useEffect(() => {
    const savedImage = localStorage.getItem("userProfileImage");
    if (savedImage) {
      setProfileImage(savedImage);
    }
    
    const savedUsername = localStorage.getItem("userUsername");
    if (savedUsername) {
      setUsername(savedUsername);
      setNameInput(savedUsername);
    }

    const savedHandle = localStorage.getItem("userHandle");
    if (savedHandle) {
      const handleWithoutAt = savedHandle.startsWith('@') ? savedHandle.slice(1) : savedHandle;
      setUserHandle(savedHandle);
      setHandleInput(handleWithoutAt);
    }
  }, []);

  // Fonction pour gérer le changement de photo
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result as string;
        setProfileImage(imageData);
        localStorage.setItem("userProfileImage", imageData);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <div 
        style={{ 
          width: "1920px", 
          height: "1080px", 
          backgroundColor: "rgba(28, 28, 28, 1)", 
          position: "fixed",
          top: 0,
          left: 0,
          overflow: "hidden"
        }}>
      
      {/* Conteneur principal */}
      <div
        style={{
          position: "absolute",
          left: 580,
          top: 0,
          width: 1050,
          height: 1080,
          backgroundColor: "rgba(58, 61, 69, 1)",
          zIndex: 1,
        }}>
        
        {/* Logo musique User1 ou Music1 */}
        <div
          style={{
            position: "absolute",
            left: 50,
            top: 174,
            width: 80,
            height: 72,
          }}>
          <img 
            src={activeSection === "profile" ? "/User1.png" : "/Music2.png"}
            alt="Logo" 
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Texte Modifier le profil ou Musiques préférées */}
        <div
          style={{
            position: "absolute",
            left: 160,
            top: 175,
            fontSize: 50,
            fontWeight: 400,
            color: "rgba(215, 215, 215, 1)",
          }}>
          {activeSection === "profile" ? "Modifier le profil" : "Musiques préférées"}
        </div>

        {activeSection === "music" && (
          <>
            {/* Cartes de musiques existantes */}
            {favoriteMusics.map((music, index) => (
              <div key={index}>
                {/* Carte de musique */}
                <div
                  style={{
                    position: "absolute",
                    left: 60 + index * (250 + 90),
                    top: 350,
                    width: 250,
                    height: 310,
                    borderRadius: 20,
                    backgroundColor: "rgba(149, 149, 149, 1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                  <span style={{ fontSize: 24, color: "white" }}>
                    {music}
                  </span>
                </div>

                {/* Bouton de suppression (rond avec poubelle) */}
                <div
                  onClick={() => {
                    const newMusics = favoriteMusics.filter((_, i) => i !== index);
                    setFavoriteMusics(newMusics);
                  }}
                  style={{
                    position: "absolute",
                    left: 60 + index * (250 + 90) + 125 - 27.5,
                    top: 676,
                    width: 55,
                    height: 55,
                    borderRadius: "50%",
                    backgroundColor: "rgba(197, 119, 119, 1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}>
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z"
                      stroke="rgba(135, 33, 33, 1)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            ))}

            {/* Carte d'ajout (si moins de 3 musiques) */}
            {favoriteMusics.length < 3 && (
              <div
                onClick={() => {
                  // TODO: Ouvrir une modal pour chercher une musique
                  // Pour l'instant, on ajoute juste un placeholder
                  const musicName = prompt("Entrez le nom de la musique:");
                  if (musicName) {
                    setFavoriteMusics([...favoriteMusics, musicName]);
                  }
                }}
                style={{
                  position: "absolute",
                  left: 60 + favoriteMusics.length * (250 + 90),
                  top: 350,
                  width: 250,
                  height: 310,
                  borderRadius: 20,
                  backgroundColor: "rgba(149, 149, 149, 1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}>
                <span
                  style={{
                    fontSize: 80,
                    fontWeight: 300,
                    color: "rgba(255, 255, 255, 1)",
                  }}>
                  +
                </span>
              </div>
            )}

            {/* Textes descriptifs */}
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 780,
                width: 930,
                textAlign: "center",
              }}>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 400,
                  color: "rgba(255, 255, 255, 1)",
                  marginBottom: 10,
                }}>
                Sélectionnes tes 3 musiques préférées
              </div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 400,
                  color: "rgba(215, 215, 215, 1)",
                  marginBottom: 8,
                }}>
                Pour créer ton univers sonore unique
              </div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 400,
                  color: "rgba(215, 215, 215, 1)",
                }}>
                Et recevoir des recommandations adaptés
              </div>
            </div>
          </>
        )}

        {activeSection === "profile" && (
          <>
            {/* Image de profil */}
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 270,
                width: 117,
                height: 117,
              }}>
              <img 
                src={profileImage}
                alt="Photo de profil" 
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "50%",
                }}
              />
            </div>

            {/* Input caché pour changer la photo */}
            <input 
              ref={fileInputRef}
              type="file" 
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: "none" }}
            />

            {/* Lien changer de photo de profil */}
            <div
              onClick={() => fileInputRef.current?.click()}
              style={{
                position: "absolute",
                left: 200,
                top: 312,
                width: 299,
                height: 24,
                fontSize: 18,
                fontWeight: 400,
                color: "rgba(74, 146, 241, 1)",
                cursor: "pointer",
              }}>
              Changer de photo de profil
            </div>

            {/* Label Nom */}
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 408,
                width: 65,
                height: 24,
                fontSize: 25,
                fontWeight: 400,
                color: "rgba(255, 255, 255, 1)",
              }}>
              Nom
            </div>

            {/* Input Nom */}
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              style={{
                position: "absolute",
                left: 60,
                top: 454,
                width: 450,
                height: 60,
                borderRadius: 10,
                border: "none",
                outline: "none",
                paddingLeft: 15,
                paddingRight: 15,
                fontSize: 16,
                backgroundColor: "rgba(236, 230, 240, 1)",
                color: "rgba(0, 0, 0, 1)",
              }}
            />

            {/* Label Nom d'utilisateur */}
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 548,
                width: 200,
                height: 24,
                fontSize: 25,
                fontWeight: 400,
                color: "rgba(255, 255, 255, 1)",
              }}>
              Nom d&apos;utilisateur
            </div>

            {/* Container Input Nom d'utilisateur avec @ fixe */}
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 588,
                width: 450,
                height: 60,
                borderRadius: 10,
                backgroundColor: "rgba(236, 230, 240, 1)",
                display: "flex",
                alignItems: "center",
              }}>
              <span
                style={{
                  paddingLeft: 15,
                  fontSize: 16,
                  color: "rgba(132, 132, 132, 1)",
                  userSelect: "none",
                }}>
                @
              </span>
              <input
                type="text"
                value={handleInput}
                onChange={(e) => setHandleInput(e.target.value)}
                style={{
                  flex: 1,
                  height: "100%",
                  border: "none",
                  outline: "none",
                  paddingLeft: 5,
                  paddingRight: 15,
                  fontSize: 16,
                  backgroundColor: "transparent",
                  color: "rgba(0, 0, 0, 1)",
                }}
              />
            </div>

            {/* Label Email */}
            <div
              style={{
                position: "absolute",
                left: 556,
                top: 548,
                width: 200,
                height: 24,
                fontSize: 25,
                fontWeight: 400,
                color: "rgba(255, 255, 255, 1)",
              }}>
              Email
            </div>

            {/* Input Email */}
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              style={{
                position: "absolute",
                left: 556,
                top: 588,
                width: 450,
                height: 60,
                borderRadius: 10,
                border: "none",
                outline: "none",
                paddingLeft: 15,
                paddingRight: 15,
                fontSize: 16,
                backgroundColor: "rgba(236, 230, 240, 1)",
                color: "rgba(0, 0, 0, 1)",
              }}
            />

            {/* Label Bio */}
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 668,
                width: 200,
                height: 24,
                fontSize: 25,
                fontWeight: 400,
                color: "rgba(255, 255, 255, 1)",
              }}>
              Bio
            </div>

            {/* Input Bio */}
            <input
              type="text"
              value={bioInput}
              onChange={(e) => setBioInput(e.target.value)}
              placeholder="Entrez votre bio ici !"
              style={{
                position: "absolute",
                left: 60,
                top: 708,
                width: 946,
                height: 60,
                borderRadius: 10,
                border: "none",
                outline: "none",
                paddingLeft: 15,
                paddingRight: 15,
                fontSize: 16,
                backgroundColor: "rgba(236, 230, 240, 1)",
                color: "rgba(0, 0, 0, 1)",
              }}
            />

            {/* Bouton Enregistrer */}
            <button
              onClick={() => {
                // Sauvegarder les modifications
                setUsername(nameInput);
                setUserHandle("@" + handleInput);
                localStorage.setItem("userUsername", nameInput);
                localStorage.setItem("userHandle", "@" + handleInput);
              }}
              style={{
                position: "absolute",
                left: 60,
                top: 820,
                width: 133,
                height: 36,
                borderRadius: 20,
                border: "none",
                backgroundColor: "rgba(190, 190, 190, 1)",
                color: "rgba(0, 0, 0, 1)",
                fontSize: 16,
                fontWeight: 600,
                cursor: "pointer",
              }}>
              Enregistrer
            </button>

            {/* Bouton Annuler */}
            <button
              onClick={() => {
                // Réinitialiser les inputs aux valeurs actuelles
                setNameInput(username);
                setHandleInput(userHandle.replace("@", ""));
                setEmailInput("ponsks34@example.com");
                setBioInput("");
              }}
              style={{
                position: "absolute",
                left: 220,
                top: 820,
                width: 99,
                height: 36,
                borderRadius: 10,
                border: "none",
                backgroundColor: "transparent",
                color: "rgba(190, 190, 190, 1)",
                fontSize: 16,
                fontWeight: 600,
                cursor: "pointer",
              }}>
              Annuler
            </button>
          </>
        )}
      </div>

      <Sidebar 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <Navbar 
        profileImage={profileImage}
        username={username}
        userHandle={userHandle}
      />

      </div>
    </>
  );
}
