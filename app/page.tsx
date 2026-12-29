"use client";

export default function Home() {
  return (
    <main className="home">
      <div className="overlay" />

      <div className="petal petal-one">✿</div>
      <div className="petal petal-two">♡</div>
      <div className="petal petal-three">✿</div>

      <section className="welcome">
        <p className="eyebrow">A LITTLE PLACE MADE FOR TWO</p>

        <div className="heart">♡</div>

        <h1>Our Little World</h1>

        <div className="divider" />

        <p className="message">
          In a world full of places,
          <br />
          you're my favourite place to be.
          <br />
          <span>And this little world belongs to us.</span>
        </p>
   <a className="enter" href="/login">

     Enter Our World ♡

   </a>

        <p className="footer">
          JUST YOU · JUST ME · FOREVER US
        </p>
      </section>

      <style jsx>{`
        .home {
          min-height: 100svh;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          overflow: hidden;
          background:
            linear-gradient(
              180deg,
              rgba(40, 15, 35, .15),
              rgba(35, 12, 35, .65)
            ),
            url('/our-world-bg.webp') center 48% / cover no-repeat,
            linear-gradient(135deg, #d58cae, #77618c);
          color: white;
          text-align: center;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            circle,
            transparent 10%,
            rgba(35, 10, 30, .28)
          );
        }

        .welcome {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 650px;
          padding: 55px 28px;
          border: 1px solid rgba(255,255,255,.45);
          border-radius: 30px;
          background: rgba(255,235,241,.13);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 20px 70px rgba(35,10,30,.25);
          animation: appear 1.2s ease;
        }

        .eyebrow {
          font: 11px Arial, sans-serif;
          letter-spacing: 5px;
          color: #ffe3ed;
          margin-bottom: 25px;
        }

        .heart {
          font-size: 58px;
          margin-bottom: 18px;
          animation: beat 2s infinite;
          text-shadow: 0 0 25px #ffb4d2;
        }

        h1 {
          font-size: clamp(42px, 9vw, 76px);
          font-weight: normal;
          line-height: 1.1;
          margin-bottom: 22px;
          text-shadow: 0 3px 25px rgba(60,10,40,.4);
        }

        .divider {
          width: 70px;
          height: 1px;
          background: white;
          margin: 0 auto 28px;
        }

        .message {
          font-size: 17px;
          line-height: 2;
          color: #fff0f4;
          margin-bottom: 30px;
        }

        .message span {
          color: #ffd0e2;
        }

        .enter {
          display: inline-block;
          text-decoration: none;
          border: none;
          border-radius: 50px;
          padding: 16px 32px;
          background: linear-gradient(120deg,#fff0f4,#ffd2e0);
          color: #8f4567;
          font-size: 13px;
          letter-spacing: 1px;
          cursor: pointer;
          transition: .3s;
        }

        .enter:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 30px #ffb4d255;
        }

        .footer {
          margin-top: 42px;
          font: 10px Arial, sans-serif;
          letter-spacing: 3px;
          color: #ffe0eb;
        }

        .petal {
          position: absolute;
          z-index: 1;
          top: -30px;
          color: #ffe0eb;
          pointer-events: none;
          animation: fall 14s linear infinite;
        }

        .petal-one { left: 12%; }
        .petal-two { left: 55%; animation-delay: 3s; }
        .petal-three { left: 85%; animation-delay: 6s; }

        @keyframes fall {
          to { transform: translate(50px, 110vh) rotate(360deg); }
        }

        @keyframes beat {
          50% { transform: scale(1.15); }
        }

        @keyframes appear {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media(max-width: 480px) {
          .welcome { padding: 45px 18px; }
          .message { font-size: 15px; }
          .eyebrow { letter-spacing: 3px; }
        }

        @media(prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </main>
  );
}
