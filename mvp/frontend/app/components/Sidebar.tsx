"use client";

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onLogoutClick: () => void;
}

export default function Sidebar({ activeSection, setActiveSection, onLogoutClick }: SidebarProps) {
  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        .icon-hover {
          transition: transform 0.2s ease;
        }
        .icon-hover:hover {
          transform: scale(0.97);
        }
      `}} />
      <div
      style={{
        position: "absolute",
        left: 100,
        top: 192,
        width: 350,
        height: 391,
        backgroundColor: "rgba(58, 61, 69, 1)",
        borderRadius: 20,
        boxShadow: "0px 5px 5px rgba(0, 0, 0, 0.25)",
        zIndex: 5,
      }}>
      
      {/* Icône User + Texte */}
      <div
        onClick={() => setActiveSection("profile")}
        className="icon-hover"
        style={{
          position: "absolute",
          left: 55,
          top: 54,
          display: "flex",
          alignItems: "center",
          gap: 15,
          cursor: "pointer",
        }}>
        <img 
          src={activeSection === "profile" ? "/User.png" : "/UserG.png"}
          alt="User" 
          style={{
            width: 30,
            height: 30,
            objectFit: "contain",
          }}
        />
        <span
          style={{
            fontSize: 18,
            fontWeight: 400,
            color: activeSection === "profile" ? "rgba(255, 255, 255, 1)" : "rgba(179, 179, 179, 1)",
          }}>
          Modifier le profil
        </span>
      </div>

      {/* Icône Music2 + Texte */}
      <div
        onClick={() => setActiveSection("music")}
        className="icon-hover"
        style={{
          position: "absolute",
          left: 55,
          top: 138,
          display: "flex",
          alignItems: "center",
          gap: 15,
          cursor: "pointer",
        }}>
        <img 
          src={activeSection === "music" ? "/MusicW.png" : "/Music2.png"}
          alt="Music2" 
          style={{
            width: 30,
            height: 30,
            objectFit: "contain",
          }}
        />
        <span
          style={{
            fontSize: 16,
            fontWeight: 400,
            color: activeSection === "music" ? "rgba(255, 255, 255, 1)" : "rgba(179, 179, 179, 1)",
          }}>
          Musiques préférées
        </span>
      </div>

      {/* Icône Settings + Texte */}
      <div
        onClick={() => setActiveSection("settings")}
        className="icon-hover"
        style={{
          position: "absolute",
          left: 55,
          top: 222,
          display: "flex",
          alignItems: "center",
          gap: 15,
          cursor: "pointer",
        }}>
        <img 
          src={activeSection === "settings" ? "/SettingsW.png" : "/Settings.png"}
          alt="Settings" 
          style={{
            width: 30,
            height: 30,
            objectFit: "contain",
          }}
        />
        <span
          style={{
            fontSize: 16,
            fontWeight: 400,
            color: activeSection === "settings" ? "rgba(255, 255, 255, 1)" : "rgba(179, 179, 179, 1)",
          }}>
          Paramètres
        </span>
      </div>

      {/* Icône Log out + Texte */}
      <div
        onClick={onLogoutClick}
        className="icon-hover"
        style={{
          position: "absolute",
          left: 55,
          top: 306,
          display: "flex",
          alignItems: "center",
          gap: 15,
          cursor: "pointer",
        }}>
        <img 
          src="/Log out.png" 
          alt="Log out" 
          style={{
            width: 30,
            height: 30,
            objectFit: "contain",
          }}
        />
        <span
          style={{
            fontSize: 16,
            fontWeight: 400,
            color: "rgba(228, 76, 76, 1)",
          }}>
          Se déconnecter
        </span>
      </div>
    </div>
    </>
  );
}
