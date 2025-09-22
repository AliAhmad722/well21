"use client"

export default function Page() {
  const year = new Date().getFullYear()

  return (
    <main style={{ fontFamily: "sans-serif", padding: "20px" }}>
      {/* Navbar */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", background: "#0d9488", padding: "12px 20px", borderRadius: "8px" }}>
        <h1 style={{ color: "white" }}>🌍 TravelMate</h1>
        <nav>
          <a href="#destinations" style={{ margin: "0 12px", color: "white", textDecoration: "none" }}>Destinations</a>
          <a href="#tips" style={{ margin: "0 12px", color: "white", textDecoration: "none" }}>Travel Tips</a>
          <a href="#contact" style={{ margin: "0 12px", color: "white", textDecoration: "none" }}>Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section style={{ textAlign: "center", marginBottom: "40px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "10px", color: "#0f766e" }}>Discover the World with TravelMate</h2>
        <p style={{ fontSize: "16px", color: "#374151" }}>
          Explore breathtaking destinations, plan your trips, and get inspired for your next adventure.
        </p>
        <img 
          src="https://via.placeholder.com/800x250?text=Adventure+Banner" 
          alt="Travel Banner" 
          style={{ marginTop: "20px", borderRadius: "10px", width: "100%", maxWidth: "800px" }}
        />
      </section>

      {/* Destinations Section */}
      <section id="destinations" style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "#2563eb", marginBottom: "15px" }}>🏔️ Top Destinations</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: "16px" }}>
          <li>🇨🇭 Switzerland - Alps Adventure</li>
          <li>🇯🇵 Japan - Cherry Blossom Season</li>
          <li>🇹🇷 Turkey - Cappadocia Hot Air Balloons</li>
          <li>🇲🇽 Mexico - Beaches & Culture</li>
          <li>🇪🇬 Egypt - Pyramids & Nile Cruise</li>
        </ul>
      </section>

      {/* Travel Tips */}
      <section id="tips" style={{ marginBottom: "40px" }}>
        <h3 style={{ color: "#f59e0b", marginBottom: "15px" }}>✈️ Travel Tips</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: "16px" }}>
          <li>🎒 Pack light and smart</li>
          <li>💵 Keep local currency handy</li>
          <li>📱 Always carry a power bank</li>
          <li>🗺️ Learn basic phrases of the local language</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ textAlign: "center", marginBottom: "40px" }}>
        <h3 style={{ color: "#ef4444", marginBottom: "10px" }}>📩 Contact Us</h3>
        
      </section>

      {/* Footer */}
      <footer style={{ textAlign: "center", fontSize: "14px", color: "#6b7280", marginTop: "30px" }}>
        © {year} TravelMate. All rights reserved.
      </footer>
    </main>
  )
}
