function PrincipalMessage() {
  return (
    <section
      style={{
        padding: "60px 10%",
        display: "flex",
        alignItems: "center",
        gap: "40px",
      }}
    >
      <img
        src="https://via.placeholder.com/250"
        alt="Principal"
        style={{
          width: "250px",
          borderRadius: "10px",
        }}
      />

      <div>
        <h2>Principal's Message</h2>

        <p>
          Welcome to XYZ College. Our institution is committed
          to academic excellence, innovation, and holistic
          student development.
        </p>

        <p>
          We aim to prepare students with knowledge, skills,
          and values needed to succeed in their careers and
          contribute positively to society.
        </p>

        <h4>Dr. ABC</h4>
        <p>Principal</p>
      </div>
    </section>
  );
}

export default PrincipalMessage;