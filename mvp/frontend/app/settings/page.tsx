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
  const [theme, setTheme] = useState("dark"); // "dark" ou "light"
  const [language, setLanguage] = useState("Français");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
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
            src={activeSection === "profile" ? "/User1.png" : activeSection === "music" ? "/Music2.png" : "/SettingsW.png"}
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
          {activeSection === "profile" ? "Modifier le profil" : activeSection === "music" ? "Musiques préférées" : "Paramètres"}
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

        {activeSection === "settings" && (
          <>
            {/* Titre Apparence */}
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 290,
                fontSize: 38,
                fontWeight: 500,
                color: "rgba(255, 255, 255, 1)",
              }}>
              Apparence
            </div>

            {/* Option Sombre */}
            <div
              onClick={() => setTheme("dark")}
              style={{
                position: "absolute",
                left: 60,
                top: 360,
                width: 160,
                height: 180,
                borderRadius: 20,
                backgroundColor: "rgba(58, 61, 69, 1)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                gap: 5,
                transition: "all 0.2s ease",
              }}>
              <img
                src="/Dark.png"
                alt="Dark"
                style={{
                  width: 138,
                  height: 136,
                  objectFit: "contain",
                }}
              />
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 500,
                  color: "rgba(255, 255, 255, 1)",
                }}>
                Sombre
              </span>
            </div>

            {/* Bordure verte/grise Sombre - AJUSTABLE */}
            {theme === "dark" && (
              <div
                style={{
                  position: "absolute",
                  left: 80,  // Ajustez ce left pour déplacer horizontalement
                  top: 363,  // Ajustez ce top pour déplacer verticalement
                  width: 120,  // Ajustez ce width pour la largeur de la bordure
                  height: 132,  // Ajustez ce height pour la hauteur de la bordure
                  borderRadius: 20,  // Ajustez le borderRadius pour les coins
                  border: "4px solid rgba(76, 175, 80, 1)",
                  pointerEvents: "none",
                  transition: "all 0.2s ease",
                }}
              />
            )}
            {theme !== "dark" && (
              <div
                style={{
                  position: "absolute",
                  left: 80,
                  top: 363,
                  width: 120,
                  height: 132,
                  borderRadius: 20,
                  border: "4px solid rgba(100, 100, 100, 0.3)",
                  pointerEvents: "none",
                  transition: "all 0.2s ease",
                }}
              />
            )}

            {/* Option Clair */}
            <div
              onClick={() => setTheme("light")}
              style={{
                position: "absolute",
                left: 260,
                top: 360,
                width: 160,
                height: 180,
                borderRadius: 20,
                backgroundColor: "rgba(58, 61, 69, 1)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                gap: 8,
                transition: "all 0.2s ease",
              }}>
              <img
                src="/Clair.png"
                alt="Light"
                style={{
                  width: 140,
                  height: 140,
                  objectFit: "contain",
                }}
              />
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 500,
                  color: "rgba(255, 255, 255, 1)",
                }}>
                Clair
              </span>
            </div>

            {/* Bordure verte/grise Clair - AJUSTABLE */}
            {theme === "light" && (
              <div
                style={{
                  position: "absolute",
                  left: 278,  // Ajustez ce left pour déplacer horizontalement
                  top: 360,  // Ajustez ce top pour déplacer verticalement
                  width: 126,  // Ajustez ce width pour la largeur de la bordure
                  height: 133,  // Ajustez ce height pour la hauteur de la bordure
                  borderRadius: 20,  // Ajustez le borderRadius pour les coins
                  border: "4px solid rgba(76, 175, 80, 1)",
                  pointerEvents: "none",
                  transition: "all 0.2s ease",
                }}
              />
            )}
            {theme !== "light" && (
              <div
                style={{
                  position: "absolute",
                  left: 280,
                  top: 360,
                  width: 120,
                  height: 132,
                  borderRadius: 20,
                  border: "4px solid rgba(100, 100, 100, 0.3)",
                  pointerEvents: "none",
                  transition: "all 0.2s ease",
                }}
              />
            )}

            {/* Titre Langage */}
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 610,
                fontSize: 38,
                fontWeight: 500,
                color: "rgba(255, 255, 255, 1)",
              }}>
              Langage
            </div>

            {/* Menu déroulant Langage */}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              style={{
                position: "absolute",
                left: 60,
                top: 680,
                width: 400,
                height: 60,
                borderRadius: 15,
                border: "2px solid rgba(100, 100, 100, 0.3)",
                outline: "none",
                paddingLeft: 20,
                paddingRight: 20,
                fontSize: 20,
                fontWeight: 400,
                backgroundColor: "rgba(58, 61, 69, 1)",
                color: "rgba(255, 255, 255, 1)",
                cursor: "pointer",
                boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.2)",
              }}>
              <option value="Français" style={{ backgroundColor: "rgba(58, 61, 69, 1)", color: "rgba(255, 255, 255, 1)" }}>
                Français
              </option>
            </select>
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

      {/* Modal de déconnexion personnalisée */}
      {showLogoutModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}>
          <div
            style={{
              width: 500,
              height: 250,
              backgroundColor: "rgba(58, 61, 69, 1)",
              borderRadius: 25,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 40,
              gap: 30,
              boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.5)",
            }}>
            {/* Titre de la modal */}
            <div
              style={{
                fontSize: 28,
                fontWeight: 500,
                color: "rgba(255, 255, 255, 1)",
                textAlign: "center",
              }}>
              Êtes-vous sûr de vouloir vous déconnecter ?
            </div>

            {/* Boutons */}
            <div
              style={{
                display: "flex",
                gap: 20,
              }}>
              {/* Bouton Annuler */}
              <button
                onClick={() => setShowLogoutModal(false)}
                style={{
                  width: 150,
                  height: 50,
                  borderRadius: 15,
                  border: "2px solid rgba(190, 190, 190, 1)",
                  backgroundColor: "transparent",
                  color: "rgba(255, 255, 255, 1)",
                  fontSize: 18,
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}>
                Annuler
              </button>

              {/* Bouton Déconnecter */}
              <button
                onClick={() => {
                  // Nettoyer le localStorage
                  localStorage.removeItem("userProfileImage");
                  localStorage.removeItem("userUsername");
                  localStorage.removeItem("userHandle");
                  // Rediriger vers la page d'accueil ou de connexion
                  window.location.href = "/";
                }}
                style={{
                  width: 150,
                  height: 50,
                  borderRadius: 15,
                  border: "none",
                  backgroundColor: "rgba(228, 76, 76, 1)",
                  color: "rgba(255, 255, 255, 1)",
                  fontSize: 18,
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}>
                Déconnecter
              </button>
            </div>
          </div>
        </div>
      )}

      <Sidebar 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onLogoutClick={() => setShowLogoutModal(true)}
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
