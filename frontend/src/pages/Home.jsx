function Home() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div>
      <h1>Reddit Home</h1>

      <h2>Welcome, {user?.username}</h2>

      <p>This is your Reddit home page.</p>
    </div>
  );
}

export default Home;