export default function Feed() {
  let user = null;

  if (typeof window !== "undefined") {
    user = JSON.parse(localStorage.getItem("user"));
  }

  return (
    <div>
      <h1>Page accueil</h1>
      {user ? (
        <p>Connecté en tant que {user.name} ({user.email})</p>
      ) : (
        <p>Pas connecté</p>
      )}
    </div>
  );
}
