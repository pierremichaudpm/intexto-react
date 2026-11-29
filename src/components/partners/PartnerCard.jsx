import { motion } from "framer-motion";

const visionMaxCard = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { margin: 0; padding: 0; overflow: hidden; }
  a.wrap { text-decoration: none; display: inline-block; }
  .card-wrap {
    width: 300px; height: 250px;
    background: linear-gradient(135deg, #1a1a2e 0%, #2d2d3f 50%, #1a1a2e 100%);
    position: relative; overflow: hidden; cursor: pointer;
    display: flex; flex-direction: column;
  }
  .accent-bar {
    position: absolute; top: 0; left: 0; width: 100%; height: 3px;
    background: linear-gradient(90deg, #E91E8C, #ff5eac, #E91E8C);
    background-size: 200% auto; animation: shimmer 3s linear infinite;
  }
  @keyframes shimmer { 0% { background-position: 0% center; } 100% { background-position: 200% center; } }
  .glow { position: absolute; right: -30px; top: -30px; width: 160px; height: 160px; background: radial-gradient(circle, rgba(233,30,140,0.08) 0%, transparent 70%); }
  .glow2 { position: absolute; left: -20px; bottom: -20px; width: 120px; height: 120px; background: radial-gradient(circle, rgba(233,30,140,0.05) 0%, transparent 70%); }
  .inner {
    display: flex; flex-direction: column; align-items: center;
    justify-content: center; height: 100%; padding: 20px;
    position: relative; z-index: 1; text-align: center; gap: 10px;
  }
  .logo img { height: 50px; width: auto; }
  .sep { width: 50px; height: 2px; background: linear-gradient(90deg, transparent, #E91E8C, transparent); }
  .title { font-family: 'Playfair Display', serif; font-size: 17px; font-weight: 800; color: #fff; line-height: 1.2; }
  .pink { color: #E91E8C; }
  .items { display: flex; gap: 5px; flex-wrap: wrap; justify-content: center; }
  .item {
    font-family: 'Open Sans', sans-serif; font-size: 8px;
    color: rgba(255,255,255,0.55); font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.6px;
    padding: 3px 7px; border: 1px solid rgba(233,30,140,0.25);
  }
  .foot { display: flex; align-items: center; gap: 14px; }
  .stat { text-align: center; }
  .stat-num { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 800; color: #E91E8C; line-height: 1; }
  .stat-lbl { font-family: 'Open Sans', sans-serif; font-size: 7px; color: rgba(255,255,255,0.45); text-transform: uppercase; letter-spacing: 0.5px; }
  .action {
    display: flex; align-items: center; gap: 5px;
    padding: 9px 20px; background: #E91E8C; color: #fff;
    font-family: 'Open Sans', sans-serif; font-size: 10px;
    font-weight: 700; text-transform: uppercase;
    letter-spacing: 1px; border-radius: 20px; transition: all 0.3s ease;
  }
  .card-wrap:hover .action { background: #ff5eac; }
  .arrow { font-size: 12px; transition: transform 0.3s ease; }
  .card-wrap:hover .arrow { transform: translateX(3px); }
</style>
</head>
<body>
<a class="wrap" href="https://visionmaxservices.net/" target="_blank">
  <div class="card-wrap">
    <div class="accent-bar"></div>
    <div class="glow"></div>
    <div class="glow2"></div>
    <div class="inner">
      <div class="logo">
        <img src="https://visionmaxservices.net/wp-content/uploads/2024/10/Nouveau-logo-sans-bg-e1728259683259.webp" alt="Vision Max Services">
      </div>
      <div class="sep"></div>
      <div class="title">Services d'immigration<br><span class="pink">certifi&#233;s</span></div>
      <div class="items">
        <span class="item">Visa</span>
        <span class="item">Asile</span>
        <span class="item">Parrainage</span>
        <span class="item">Travail</span>
        <span class="item">&#201;tudes</span>
      </div>
      <div class="foot">
        <div class="stat">
          <div class="stat-num">20+</div>
          <div class="stat-lbl">ans exp.</div>
        </div>
        <div class="action">D&#233;couvrez <span class="arrow">&#8594;</span></div>
      </div>
    </div>
  </div>
</a>
</body>
</html>`;

const AdBox = ({ position = "sidebar" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`partner-card partner-card-${position}`}
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <iframe
        srcDoc={visionMaxCard}
        title="Vision Max Services"
        width="300"
        height="250"
        style={{ border: "none", overflow: "hidden" }}
        scrolling="no"
      />
      <div style={{ fontSize: "11px", color: "#999", marginTop: "4px" }}>
        {"Publicité"}
      </div>
    </motion.div>
  );
};

export default AdBox;
