import Image from "next/image";

export default function Hero() {
  return (
    <section
      style={{
        background: "#C8102E",
        color: "white",
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <Image
        src="/logo.png"
        alt="Cub Syndicate"
        width={180}
        height={180}
        style={{
          width: "clamp(120px, 35vw, 180px)",
          height: "auto",
        }}
      />

      <h1
        style={{
          fontSize: "clamp(42px, 10vw, 64px)",
          marginTop: "20px",
          letterSpacing: "3px",
          color: "#F4F1EA",
          fontWeight: 900,
        }}
      >
        CUB SYNDICATE
      </h1>

      <p
        style={{
          fontSize: "clamp(14px,4vw,17px)",
          lineHeight: "1.8",
          marginTop: "15px",
          letterSpacing: "2px",
          textTransform: "uppercase",
        }}
      >
        Specialist Honda Cub
        <br />
        Restoration • Detailing • Spareparts
      </p>
    </section>
  );
}
