"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "../../components/settings/Navbar";
import Sidebar from "../../components/settings/Sidebar";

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
  const [theme, setTheme] = useState("dark");
  const [language, setLanguage] = useState("Français");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedImage = localStorage.getItem("userProfileImage");
    if (savedImage) setProfileImage(savedImage);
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
      <div className="w-screen h-screen bg-[rgba(28,28,28,1)] fixed top-0 left-0 overflow-hidden">
        <div className="absolute left-[580px] top-0 w-[1050px] h-screen bg-[rgba(58,61,69,1)] z-[1]">
          <div className="absolute left-[50px] top-[174px] w-20 h-[72px]">
            <img src={activeSection === "profile" ? "/User1.png" : activeSection === "music" ? "/Music2.png" : "/SettingsW.png"} alt="Logo" className="w-full h-full object-contain" />
          </div>
          <div className="absolute left-40 top-[175px] text-[50px] font-normal text-[rgba(215,215,215,1)]">
            {activeSection === "profile" ? "Modifier le profil" : activeSection === "music" ? "Musiques préférées" : "Paramètres"}
          </div>

          {activeSection === "music" && (
            <>
              {favoriteMusics.map((music, index) => (
                <div key={index}>
                  <div className="absolute rounded-[20px] bg-[rgba(149,149,149,1)] flex items-center justify-center w-[250px] h-[310px] top-[350px]" style={{left: 60 + index * 340}}>
                    <span className="text-2xl text-white">{music}</span>
                  </div>
                  <div onClick={() => setFavoriteMusics(favoriteMusics.filter((_, i) => i !== index))} className="absolute w-[55px] h-[55px] rounded-full bg-[rgba(197,119,119,1)] flex items-center justify-center cursor-pointer top-[676px]" style={{left: 60 + index * 340 + 97.5}}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z" stroke="rgba(135,33,33,1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              ))}
              {favoriteMusics.length < 3 && (
                <div onClick={() => {const musicName = prompt("Entrez le nom de la musique:"); if (musicName) setFavoriteMusics([...favoriteMusics, musicName]);}} className="absolute w-[250px] h-[310px] rounded-[20px] bg-[rgba(149,149,149,1)] flex items-center justify-center cursor-pointer top-[350px]" style={{left: 60 + favoriteMusics.length * 340}}>
                  <span className="text-[80px] font-light text-white">+</span>
                </div>
              )}
              <div className="absolute left-[60px] top-[780px] w-[930px] text-center">
                <div className="text-[32px] font-normal text-white mb-2.5">
                  Sélectionnes tes 3 musiques préférées
                </div>
                <div className="text-[28px] font-normal text-[rgba(215,215,215,1)] mb-2">
                  Pour créer ton univers sonore unique
                </div>
                <div className="text-[28px] font-normal text-[rgba(215,215,215,1)]">
                  Et recevoir des recommandations adaptés
                </div>
              </div>
            </>
          )}

          {activeSection === "settings" && (
            <>
              <div className="absolute left-[60px] top-[290px] text-[38px] font-medium text-white">
                Apparence
              </div>
              <div onClick={() => setTheme("dark")} className="absolute left-[60px] top-[360px] w-40 h-[180px] rounded-[20px] bg-[rgba(58,61,69,1)] flex flex-col items-center justify-center cursor-pointer gap-[5px] transition-all duration-200">
                <img src="/Dark.png" alt="Dark" className="w-[138px] h-[136px] object-contain" />
                <span className="text-xl font-medium text-white">
                  Sombre
                </span>
              </div>
              <div className={`absolute left-20 top-[363px] w-[120px] h-[132px] rounded-[20px] border-4 ${theme === "dark" ? "border-[rgba(76,175,80,1)]" : "border-[rgba(100,100,100,0.3)]"} pointer-events-none transition-all duration-200`} />
              <div onClick={() => setTheme("light")} className="absolute left-[260px] top-[360px] w-40 h-[180px] rounded-[20px] bg-[rgba(58,61,69,1)] flex flex-col items-center justify-center cursor-pointer gap-2 transition-all duration-200">
                <img src="/Clair.png" alt="Light" className="w-[140px] h-[140px] object-contain" />
                <span className="text-xl font-medium text-white">
                  Clair
                </span>
              </div>
              <div className={`absolute left-[278px] top-[360px] w-[126px] h-[133px] rounded-[20px] border-4 ${theme === "light" ? "border-[rgba(76,175,80,1)]" : "border-[rgba(100,100,100,0.3)]"} pointer-events-none transition-all duration-200`} />
              <div className="absolute left-[60px] top-[610px] text-[38px] font-medium text-white">
                Langage
              </div>
              <select value={language} onChange={(e) => setLanguage(e.target.value)} className="absolute left-[60px] top-[680px] w-[400px] h-[60px] rounded-[15px] border-2 border-[rgba(100,100,100,0.3)] outline-none px-5 text-xl font-normal bg-[rgba(58,61,69,1)] text-white cursor-pointer shadow-[0px_2px_4px_rgba(0,0,0,0.2)]">
                <option value="Français" className="bg-[rgba(58,61,69,1)] text-white">
                  Français
                </option>
              </select>
            </>
          )}

          {activeSection === "profile" && (
            <>
              <div className="absolute left-[60px] top-[270px] w-[117px] h-[117px]">
                <img src={profileImage} alt="Photo de profil" className="w-full h-full object-cover rounded-full" />
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden"/>
              <div onClick={() => fileInputRef.current?.click()} className="absolute left-[200px] top-[312px] w-[299px] h-6 text-lg font-normal text-[rgba(74,146,241,1)] cursor-pointer">
                  Changer de photo de profil
              </div>
              <div className="absolute left-[60px] top-[408px] w-[65px] h-6 text-[25px] font-normal text-white">
                Nom
              </div>
              <input type="text" value={nameInput} onChange={(e) => setNameInput(e.target.value)} className="absolute left-[60px] top-[454px] w-[450px] h-[60px] rounded-[10px] border-none outline-none px-[15px] text-base bg-[rgba(236,230,240,1)] text-black" />
              <div className="absolute left-[60px] top-[548px] w-[200px] h-6 text-[25px] font-normal text-white">
                Nom d&apos;utilisateur
              </div>
              <div className="absolute left-[60px] top-[588px] w-[450px] h-[60px] rounded-[10px] bg-[rgba(236,230,240,1)] flex items-center">
                <span className="pl-[15px] text-base text-[rgba(132,132,132,1)] select-none">
                  @
                </span>
                <input type="text" value={handleInput} onChange={(e) => setHandleInput(e.target.value)} className="flex-1 h-full border-none outline-none pl-[5px] pr-[15px] text-base bg-transparent text-black" />
              </div>
              <div className="absolute left-[556px] top-[548px] w-[200px] h-6 text-[25px] font-normal text-white">
                Email
              </div>
              <input type="email" value={emailInput} onChange={(e) => setEmailInput(e.target.value)} className="absolute left-[556px] top-[588px] w-[450px] h-[60px] rounded-[10px] border-none outline-none px-[15px] text-base bg-[rgba(236,230,240,1)] text-black" />
              <div className="absolute left-[60px] top-[668px] w-[200px] h-6 text-[25px] font-normal text-white">
                Bio
              </div>
              <input type="text" value={bioInput} onChange={(e) => setBioInput(e.target.value)} placeholder="Entrez votre bio ici !" className="absolute left-[60px] top-[708px] w-[946px] h-[60px] rounded-[10px] border-none outline-none px-[15px] text-base bg-[rgba(236,230,240,1)] text-black" />
              <button onClick={() => {setUsername(nameInput); setUserHandle("@" + handleInput); localStorage.setItem("userUsername", nameInput); localStorage.setItem("userHandle", "@" + handleInput);}} className="absolute left-[60px] top-[820px] w-[133px] h-9 rounded-[20px] border-none bg-[rgba(190,190,190,1)] text-black text-base font-semibold cursor-pointer">
                Enregistrer
              </button>
              <button onClick={() => {setNameInput(username); setHandleInput(userHandle.replace("@", "")); setEmailInput("ponsks34@example.com"); setBioInput("");}} className="absolute left-[220px] top-[820px] w-[99px] h-9 rounded-[10px] border-none bg-transparent text-[rgba(190,190,190,1)] text-base font-semibold cursor-pointer">
                Annuler
              </button>
            </>
          )}
        </div>

        {showLogoutModal && (
          <div className="fixed top-0 left-0 w-screen h-screen bg-[rgba(0,0,0,0.7)] flex items-center justify-center z-[1000]">
            <div className="w-[500px] h-[250px] bg-[rgba(58,61,69,1)] rounded-[25px] flex flex-col items-center justify-center p-10 gap-[30px] shadow-[0px_10px_30px_rgba(0,0,0,0.5)]">
              <div className="text-[28px] font-medium text-white text-center">
                Êtes-vous sûr de vouloir vous déconnecter ?
              </div>
              <div className="flex gap-5">
                <button onClick={() => setShowLogoutModal(false)} className="w-[150px] h-[50px] rounded-[15px] border-2 border-[rgba(190,190,190,1)] bg-transparent text-white text-lg font-medium cursor-pointer transition-all duration-200">
                  Annuler
                </button>
                <button onClick={() => {localStorage.removeItem("userProfileImage"); localStorage.removeItem("userUsername"); localStorage.removeItem("userHandle"); window.location.href = "/";}} className="w-[150px] h-[50px] rounded-[15px] border-none bg-[rgba(228,76,76,1)] text-white text-lg font-medium cursor-pointer transition-all duration-200">
                  Déconnecter
                </button>
              </div>
            </div>
          </div>
        )}

        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} onLogoutClick={() => setShowLogoutModal(true)} />
        <Navbar profileImage={profileImage} username={username} userHandle={userHandle} />
      </div>
    </>
  );
}
