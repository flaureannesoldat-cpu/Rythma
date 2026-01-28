"use client";

interface NavbarProps {
  profileImage: string;
  username: string;
  userHandle: string;
}

export default function Navbar({ profileImage, username, userHandle }: NavbarProps) {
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
        left: 0,
        top: 0,
        width: 1920,
        height: 106,
        backgroundColor: "rgba(58, 61, 69, 1)",
        boxShadow: "0px 5px 5px rgba(0, 0, 0, 0.25)",
        zIndex: 10,
      }}>
      
      {/* Logo */}
      <div
        style={{
          position: "absolute",
          left: 33,
          top: 19,
          width: 131,
          height: 66,
        }}>
        <img 
          src="/Logo.png" 
          alt="Logo" 
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      </div>

      {/* Icône Home */}
      <div
        onClick={() => {}}
        className="icon-hover"
        style={{
          position: "absolute",
          left: 183,
          top: 10,
          width: 103,
          height: 87,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <img 
          src="/Home.png" 
          alt="Home" 
          style={{
            width: 53,
            height: 48,
            objectFit: "contain",
          }}
        />
      </div>

      {/* Icône Music */}
      <div
        onClick={() => {}}
        className="icon-hover"
        style={{
          position: "absolute",
          left: 286,
          top: 10,
          width: 103,
          height: 87,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <img 
          src="/Music.png" 
          alt="Music" 
          style={{
            width: 53,
            height: 48,
            objectFit: "contain",
          }}
        />
      </div>

      {/* Icône Message */}
      <div
        onClick={() => {}}
        className="icon-hover"
        style={{
          position: "absolute",
          left: 389,
          top: 10,
          width: 103,
          height: 87,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <img 
          src="/Message.png" 
          style={{
            width: 53,
            height: 48,
            objectFit: "contain",
          }}
        />
      </div>

      {/* Icône Notification */}
      <div
        onClick={() => {}}
        className="icon-hover"
        style={{
          position: "absolute",
          left: 492,
          top: 10,
          width: 103,
          height: 87,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <img 
          src="/Notification.png" 
          alt="Notification" 
          style={{
            width: 53,
            height: 48,
            objectFit: "contain",
          }}
        />
      </div>

      {/* Icône Paramètre */}
      <div
        onClick={() => {}}
        className="icon-hover"
        style={{
          position: "absolute",
          left: 595,
          top: 10,
          width: 103,
          height: 87,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <img 
          src="/Paramètre.png" 
          alt="Paramètre" 
          style={{
            width: 53,
            height: 48,
            objectFit: "contain",
          }}
        />
      </div>

      {/* Barre sous l'icône Paramètre */}
      <div
        style={{
          position: "absolute",
          left: 605,
          top: 86,
          width: 85,
          height: 11,
          backgroundColor: "rgba(24,179,9,1)",
          borderRadius: 30,
        }}>
      </div>

      {/* Barre de recherche */}
      <div
        style={{
          position: "absolute",
          left: 750,
          top: 18,
          width: 600,
          height: 67,
          backgroundColor: "rgba(236, 230, 240, 1)",
          borderRadius: 50,
          padding: 5,
          display: "flex",
          alignItems: "center",
        }}>
        <input
          type="text"
          placeholder="Recherche"
          style={{
            width: "100%",
            height: "100%",
            outline: "none",
            paddingLeft: 20,
            paddingRight: 20,
            fontSize: 16,
            color: "rgb(0, 0, 0)",
          }}
        />
      </div>

      {/* Photo de profil */}
      <div
        style={{
          position: "absolute",
          left: 1500,
          top: 20,
          width: 69,
          height: 69,
          borderRadius: "50%",
          overflow: "hidden",
        }}>
        <img 
          src={profileImage}
          alt="Photo de profil" 
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Pseudo */}
      <div
        style={{
          position: "absolute",
          left: 1584,
          top: 28,
          width: 169,
          height: 24,
          fontSize: 18,
          fontWeight: 600,
          color: "rgba(255, 255, 255, 1)",
          display: "flex",
          alignItems: "center",
        }}>
        {username}
      </div>

      {/* @ */}
      <div
        style={{
          position: "absolute",
          left: 1584,
          top: 52,
          width: 207,
          height: 24,
          fontSize: 16,
          color: "rgba(176, 176, 176, 1)",
          display: "flex",
          alignItems: "center",
        }}>
        {userHandle}
      </div>
    </div>
    </>
  );
}