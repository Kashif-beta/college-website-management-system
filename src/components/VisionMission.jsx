function VisionMission() {
  return (
    <section
      style={{
        padding: "60px 10%",
        display: "flex",
        gap: "20px",
      }}
    >
      <div
        style={{
          flex: 1,
          padding: "20px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2>Vision</h2>
        <p>
          To become a leading institution providing quality
          education and innovation.
        </p>
      </div>

      <div
        style={{
          flex: 1,
          padding: "20px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2>Mission</h2>
        <p>
          To empower students through knowledge, skills,
          research, and ethical values.
        </p>
      </div>
    </section>
  );
}

export default VisionMission;