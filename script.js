(() => {
  let lang = "ja";
  const langToggle = document.getElementById("langToggle");

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    langToggle.textContent = lang === "ja" ? "EN" : "JA";
    document.querySelectorAll("[data-ja][data-en]").forEach((el) => {
      el.textContent = lang === "ja" ? el.dataset.ja : el.dataset.en;
    });
    try { localStorage.setItem("velourn_lang", lang); } catch (e) {}
  }

  let saved = null;
  try { saved = localStorage.getItem("velourn_lang"); } catch (e) {}
  if (saved === "en") applyLang("en");

  langToggle.addEventListener("click", () => {
    applyLang(lang === "ja" ? "en" : "ja");
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCap = document.getElementById("lightboxCap");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, cap) {
    lightboxImg.src = src;
    lightboxImg.alt = cap || "";
    lightboxCap.textContent = cap || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }

  document.querySelectorAll("[data-full]").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn.dataset.full, btn.dataset.caption));
  });
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Legal Modal (exact PHASEDRIFT wording adapted to VELOURN v1.0)
  const LEGAL = {
    eula: {
      ja: {
        title: "使用許諾契約（EULA）",
        html: `
          <p>本契約は、Vivit（以下「制作者」）が提供するデジタルフォント「VELOURN v1.0」（以下「本フォント」）の利用条件を定めるものです。購入またはダウンロードした時点で、本契約に同意したものとみなします。</p>
          <h3>1. 個人・同人・インディー利用（商用／非商用OK）</h3>
          <ul>
            <li>配信／CDジャケット、フライヤー、ポスター、グッズ、Webサイトへの利用</li>
            <li>YouTube・SNSサムネイル、MV、リリックビデオ、配信画面への利用</li>
            <li>文字の変形（成果物としての加工）、アウトライン化、カラー・エフェクト加工</li>
            <li>インディーゲーム／アプリへの .ttf 組み込み（※単体抽出・再配布不可の形に限る）</li>
          </ul>
          <h3>2. 法人・大規模案件</h3>
          <p>画像・映像などの成果物（ジャケット、MV、告知画像等）としての利用は通常版で問題ありません。商業ゲーム／アプリへのフォントファイル埋め込み、複数端末での一括利用、大規模案件については、事前に <strong>vivit.music@gmail.com</strong> までご相談ください。</p>
          <h3>3. 禁止事項</h3>
          <ul>
            <li>本フォントファイル（.ttf等）そのものの再配布、譲渡、共有、貸与、再販売</li>
            <li>フォントデータの改変（ファイル自体の書き換え）・抽出、および類似フォントの作成・配布・販売</li>
            <li>本フォントの文字そのものを、未加工または軽微な変更のみで独占的に商標登録すること</li>
            <li>違法行為、公序良俗に反する用途、制作者を詐称する用途</li>
          </ul>
          <h3>4. クレジット・免責事項</h3>
          <p>クレジット表記は不要です（「VELOURN by Vivit」等の記載は大歓迎です）。本フォントの使用により生じた損害・トラブルについて、制作者は一切の責任を負いません。</p>
          <p class="legal-meta">最終更新日：2027年1月1日 / 制作者：Vivit</p>
        `
      },
      en: {
        title: "End User License Agreement (EULA)",
        html: `
          <p>This agreement governs the use of the digital font "VELOURN v1.0" (the "Font") provided by Vivit (the "Creator"). By purchasing or downloading the Font, you agree to these terms.</p>
          <h3>1. Personal / Doujin / Indie Use (Commercial & Non-Commercial)</h3>
          <ul>
            <li>Digital/CD covers, flyers, posters, merch, and websites</li>
            <li>YouTube/SNS thumbnails, MVs, lyric videos, and stream overlays</li>
            <li>Styling, outlining, coloring, effects, and visual distortion inside final outputs</li>
            <li>Embedding .ttf files in indie games/apps (must not be extractable standalone)</li>
          </ul>
          <h3>2. Corporate / Large-Scale Use</h3>
          <p>Static/video outputs (covers, MVs, promos) are covered by the standard pack. For commercial game/app font embedding, multi-seat licensing, or large-scale projects, please contact <strong>vivit.music@gmail.com</strong> in advance.</p>
          <h3>3. Prohibited Actions</h3>
          <ul>
            <li>Redistributing, transferring, sharing, lending, or reselling the font files (.ttf)</li>
            <li>Modifying/extracting font file data or distributing derivative/lookalike fonts</li>
            <li>Exclusive trademarking of raw unmodified glyphs as a logo</li>
            <li>Illegal use, offensive content, or misrepresenting the Creator</li>
          </ul>
          <h3>4. Credit & Disclaimer</h3>
          <p>Credit is optional (though "VELOURN by Vivit" is always appreciated). The Creator assumes no liability for any damages or issues arising from use of the Font.</p>
          <p class="legal-meta">Last updated: January 1, 2027 / Creator: Vivit</p>
        `
      }
    },
    privacy: {
      ja: {
        title: "プライバシーポリシー",
        html: `
          <p>本ページ（VELOURN 紹介サイト）は、制作者 Vivit が運営しています。</p>
          <h3>1. 本ページで取り扱う情報</h3>
          <p>本ページは静的な紹介サイトであり、氏名・住所・クレジットカード情報などの個人情報を直接取得しません。また、アクセス解析ツールや広告トラッキングは使用していません。</p>
          <p>言語設定（日本語／英語）の切り替え状態を保持するためのみ、お使いのブラウザの <code>localStorage</code> を利用しています。</p>
          <h3>2. 購入・決済時の個人情報</h3>
          <p>商品の購入・決済・領収書・ダウンロード管理は外部プラットフォーム（BOOTH / ピクシブ株式会社、および Gumroad）上で行われます。購入時に入力される情報は、各サービスのプライバシーポリシーに従って管理されます。</p>
          <h3>3. お問い合わせ情報</h3>
          <p>メール（vivit.music@gmail.com）やSNS経由でお問い合わせいただいた場合、いただいた連絡先・内容は回答および必要なサポート対応のみに利用し、法令に基づく場合を除き第三者へ提供しません。</p>
          <p class="legal-meta">最終更新日：2027年1月1日 / 運営：Vivit</p>
        `
      },
      en: {
        title: "Privacy Policy",
        html: `
          <p>This page (VELOURN product site) is operated by Vivit.</p>
          <h3>1. Data on This Site</h3>
          <p>This is a static showcase site and does not directly collect personal information, payment details, or analytics/advertising cookies. Browser <code>localStorage</code> is used only to remember your JP/EN language toggle.</p>
          <h3>2. Purchases & Checkout</h3>
          <p>Purchases, payments, receipts, and file downloads are handled by BOOTH (pixiv Inc.) and Gumroad under each platform's own privacy policy.</p>
          <h3>3. Inquiries</h3>
          <p>Information sent via email (vivit.music@gmail.com) or social media is used solely to respond to your inquiry and provide support, and is never shared with third parties except as required by law.</p>
          <p class="legal-meta">Last updated: January 1, 2027 / Operator: Vivit</p>
        `
      }
    },
    refund: {
      ja: {
        title: "返金ポリシー",
        html: `
          <h3>デジタル商品の返品・返金について</h3>
          <p>「VELOURN v1.0」はダウンロード販売のデジタルデータであるため、<strong>購入後の返品・返金・キャンセル・交換はお受けできません。</strong></p>
          <h3>ご購入前の確認事項</h3>
          <ul>
            <li>収録文字は英数字・基本記号（全96文字＋スペース）です。日本語（ひらがな・カタカナ・漢字）は収録していません。</li>
            <li>Windows / Mac 両対応の TrueType（.ttf）形式（4書体：Regular / Bold / Italic / Black）です。</li>
            <li>フォントのデザイン・雰囲気・収録文字は、本ページおよびBOOTH商品ページのサンプル画像をご確認ください。</li>
          </ul>
          <h3>ファイル破損・不具合があった場合</h3>
          <p>万が一ZIPファイルが破損している、またはダウンロードできない等の不具合がある場合は、<strong>vivit.music@gmail.com</strong> までご連絡ください。</p>
          <p class="legal-meta">最終更新日：2027年1月1日 / 販売：Vivit</p>
        `
      },
      en: {
        title: "Refund Policy",
        html: `
          <h3>All Sales Final</h3>
          <p>Due to the nature of downloadable digital products, <strong>all sales of VELOURN v1.0 are final. Refunds, returns, exchanges, and cancellations are not available after purchase.</strong></p>
          <h3>Before You Purchase</h3>
          <ul>
            <li>Includes 96 Latin characters, digits, and basic symbols + space (no Japanese/CJK characters).</li>
            <li>Standard TrueType (.ttf) format — 4 styles (Regular / Bold / Italic / Black), compatible with Windows and Mac.</li>
            <li>Please inspect the glyph specimen and mockups before buying.</li>
          </ul>
          <h3>Corrupted or Missing Files</h3>
          <p>If your downloaded ZIP file is corrupted or inaccessible, please contact <strong>vivit.music@gmail.com</strong>.</p>
          <p class="legal-meta">Last updated: January 1, 2027 / Seller: Vivit</p>
        `
      }
    },
    tokushoho: {
      ja: {
        title: "特定商取引法に基づく表記",
        html: `
          <table class="legal-table">
            <tr><th>販売事業者</th><td>Vivit</td></tr>
            <tr><th>運営統括責任者</th><td>請求があった場合に遅滞なく開示いたします</td></tr>
            <tr><th>所在地</th><td>請求があった場合に遅滞なく開示いたします</td></tr>
            <tr><th>電話番号</th><td>請求があった場合に遅滞なく開示いたします</td></tr>
            <tr><th>メールアドレス</th><td>vivit.music@gmail.com</td></tr>
            <tr><th>販売URL</th><td>BOOTH：<a href="https://h-k-sea.booth.pm/items/9591802" target="_blank" rel="noopener">https://h-k-sea.booth.pm/items/9591802</a><br>Gumroad：<a href="https://vivitmusic.gumroad.com/l/VELOURN" target="_blank" rel="noopener">https://vivitmusic.gumroad.com/l/VELOURN</a></td></tr>
            <tr><th>販売価格</th><td>BOOTH：¥1,000（税込） / Gumroad：$10</td></tr>
            <tr><th>商品代金以外の必要料金</th><td>インターネット接続料金、決済方法に応じた各種手数料</td></tr>
            <tr><th>お支払い方法</th><td>BOOTH：クレジットカード、PayPal、楽天ペイ、銀行振込、コンビニ決済等<br>Gumroad：クレジットカード等（※PayPalは非対応）</td></tr>
            <tr><th>引き渡し時期</th><td>決済完了後、BOOTH / Gumroad の購入履歴（ライブラリ）より即時ダウンロード可能</td></tr>
            <tr><th>返品・返金・キャンセル</th><td>デジタル商品の性質上、購入後の返品・返金・キャンセルはお受けできません。</td></tr>
            <tr><th>動作環境</th><td>Windows / Mac（TrueType .ttf 形式に対応したソフトウェア）</td></tr>
          </table>
          <p class="legal-meta">最終更新日：2027年1月1日</p>
        `
      },
      en: {
        title: "Specified Commercial Transactions Act Notice (Japan)",
        html: `
          <table class="legal-table">
            <tr><th>Seller</th><td>Vivit</td></tr>
            <tr><th>Responsible Person</th><td>Disclosed without delay upon request</td></tr>
            <tr><th>Address</th><td>Disclosed without delay upon request</td></tr>
            <tr><th>Phone</th><td>Disclosed without delay upon request</td></tr>
            <tr><th>Email</th><td>vivit.music@gmail.com</td></tr>
            <tr><th>Sales URL</th><td>BOOTH: <a href="https://h-k-sea.booth.pm/items/9591802" target="_blank" rel="noopener">https://h-k-sea.booth.pm/items/9591802</a><br>Gumroad: <a href="https://vivitmusic.gumroad.com/l/VELOURN" target="_blank" rel="noopener">https://vivitmusic.gumroad.com/l/VELOURN</a></td></tr>
            <tr><th>Price</th><td>BOOTH: ¥1,000 (tax incl.) / Gumroad: $10</td></tr>
            <tr><th>Additional Fees</th><td>Internet connection fees and any payment-method fees</td></tr>
            <tr><th>Payment Methods</th><td>BOOTH: credit card, PayPal, Rakuten Pay, bank transfer, convenience store, etc.<br>Gumroad: card payments (PayPal is NOT supported)</td></tr>
            <tr><th>Delivery Timing</th><td>Available for immediate download from your BOOTH / Gumroad library after payment</td></tr>
            <tr><th>Returns / Refunds</th><td>No returns, refunds, or cancellations after purchase due to digital download nature</td></tr>
            <tr><th>Environment</th><td>Windows / Mac (software supporting TrueType .ttf fonts)</td></tr>
          </table>
          <p class="legal-meta">Last updated: January 1, 2027</p>
        `
      }
    }
  };

  const legalModal = document.getElementById("legalModal");
  const legalTitle = document.getElementById("legalTitle");
  const legalContent = document.getElementById("legalContent");
  const legalClose = document.getElementById("legalClose");

  function openLegal(key) {
    const entry = LEGAL[key] && LEGAL[key][lang];
    if (!entry) return;
    legalTitle.textContent = entry.title;
    legalContent.innerHTML = entry.html;
    legalModal.classList.add("open");
    legalModal.setAttribute("aria-hidden", "false");
  }
  function closeLegal() {
    legalModal.classList.remove("open");
    legalModal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll("[data-legal]").forEach((btn) => {
    btn.addEventListener("click", () => openLegal(btn.dataset.legal));
  });
  legalClose.addEventListener("click", closeLegal);
  legalModal.addEventListener("click", (e) => {
    if (e.target === legalModal) closeLegal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeLegal();
    }
  });
})();


/* =========================================================
   VELOURN 3D Background — Floating Golden Ink Ribbons & Dust
   Zero external dependencies, smooth mouse parallax & scroll
   ========================================================= */
(() => {
  const canvas = document.getElementById("bg3d");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, dpr = 1;
  let mx = 0, my = 0, tx = 0, ty = 0;
  let scrollY = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  window.addEventListener("mousemove", (e) => {
    tx = (e.clientX / Math.max(w, 1) - 0.5) * 2;
    ty = (e.clientY / Math.max(h, 1) - 0.5) * 2;
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (!e.touches.length) return;
    tx = (e.touches[0].clientX / Math.max(w, 1) - 0.5) * 1.4;
    ty = (e.touches[0].clientY / Math.max(h, 1) - 0.5) * 1.4;
  }, { passive: true });

  window.addEventListener("scroll", () => {
    scrollY = window.scrollY || 0;
  }, { passive: true });

  // Deterministic seeded RNG
  let seed = 20270101;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // 5 flowing 3D calligraphic ink ribbons
  const RIBBONS = [
    { z: 320, yOff: -240, ampX: 480, ampY: 160, freq: 1.5, speed: 0.22, width: 18, color: [218, 186, 118], alpha: 0.26, phase: 0.0 },
    { z: 540, yOff: 40,   ampX: 560, ampY: 210, freq: 1.9, speed: 0.17, width: 28, color: [52, 118, 98],  alpha: 0.24, phase: 1.7 },
    { z: 420, yOff: 260,  ampX: 520, ampY: 180, freq: 1.3, speed: 0.20, width: 14, color: [236, 206, 142], alpha: 0.20, phase: 3.1 },
    { z: 720, yOff: -120, ampX: 620, ampY: 240, freq: 2.2, speed: 0.13, width: 34, color: [42, 92, 82],   alpha: 0.22, phase: 4.5 },
    { z: 260, yOff: 120,  ampX: 440, ampY: 135, freq: 1.7, speed: 0.26, width: 10, color: [246, 232, 196], alpha: 0.18, phase: 5.4 },
  ];

  // Floating golden dust & diamond facets
  const PARTICLES = Array.from({ length: 68 }, () => ({
    x: (rand() - 0.5) * 1800,
    y: (rand() - 0.5) * 1400,
    z: 140 + rand() * 820,
    r: 1.2 + rand() * 3.4,
    vy: 8 + rand() * 18,
    drift: (rand() - 0.5) * 0.5,
    diamond: rand() > 0.68,
    rot: rand() * Math.PI * 2,
    rotSpd: (rand() - 0.5) * 0.7,
    hue: rand() > 0.35 ? [226, 196, 128] : [132, 194, 174],
    alpha: 0.18 + rand() * 0.42,
  }));

  function project(x, y, z) {
    const fov = 560;
    const pz = z + 180;
    if (pz <= 20) return null;
    const s = fov / pz;
    return {
      x: w * 0.5 + (x - mx * 75) * s,
      y: h * 0.5 + (y - my * 55) * s,
      s,
    };
  }

  function drawBgGradient(t) {
    const gx = w * (0.28 + Math.sin(t * 0.11) * 0.08 + mx * 0.04);
    const gy = h * (0.24 + Math.cos(t * 0.09) * 0.06 + my * 0.03);
    const g1 = ctx.createRadialGradient(gx, gy, 20, gx, gy, Math.max(w, h) * 0.85);
    g1.addColorStop(0, "#17342e");
    g1.addColorStop(0.45, "#0b1816");
    g1.addColorStop(1, "#060c0b");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h);

    // Subtle antique gold candle glow in bottom-right
    const gx2 = w * (0.82 - mx * 0.03);
    const gy2 = h * (0.78 - my * 0.02);
    const g2 = ctx.createRadialGradient(gx2, gy2, 10, gx2, gy2, Math.max(w, h) * 0.52);
    g2.addColorStop(0, "rgba(182, 142, 68, 0.18)");
    g2.addColorStop(1, "rgba(182, 142, 68, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, w, h);
  }

  function drawRibbon(r, t) {
    const steps = 64;
    const scrollShift = (scrollY * 0.18) % 600;
    const left = [];
    const right = [];
    for (let i = 0; i <= steps; i++) {
      const u = i / steps; // 0..1 across width
      const a = u * Math.PI * 2 * r.freq + t * r.speed + r.phase;
      const x = (u - 0.5) * 2.35 * r.ampX + Math.sin(a * 0.55) * 60;
      const y = r.yOff + Math.sin(a) * r.ampY + Math.cos(a * 0.65) * 45 - scrollShift * 0.35 + (u - 0.5) * -220;
      const z = r.z + Math.cos(a * 0.85 + r.phase) * 180;
      const pt = project(x, y, z);
      if (!pt) continue;
      // Calligraphic swell along ribbon
      const taper = Math.sin(u * Math.PI);
      const swell = (0.35 + 0.65 * Math.abs(Math.sin(a * 0.7))) * taper;
      const hw = r.width * pt.s * swell;
      left.push([pt.x, pt.y - hw]);
      right.push([pt.x, pt.y + hw]);
    }
    if (left.length < 4) return;

    ctx.beginPath();
    ctx.moveTo(left[0][0], left[0][1]);
    for (let i = 1; i < left.length; i++) ctx.lineTo(left[i][0], left[i][1]);
    for (let i = right.length - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
    ctx.closePath();

    const grad = ctx.createLinearGradient(left[0][0], left[0][1], left[left.length - 1][0], left[left.length - 1][1]);
    const [cr, cg, cb] = r.color;
    grad.addColorStop(0, `rgba(${cr},${cg},${cb},0)`);
    grad.addColorStop(0.28, `rgba(${cr},${cg},${cb},${r.alpha})`);
    grad.addColorStop(0.68, `rgba(${cr},${cg},${cb},${r.alpha * 1.15})`);
    grad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
    ctx.fillStyle = grad;
    ctx.fill();
  }

  function drawParticles(t, dt) {
    const scrollOffset = scrollY * 0.14;
    for (const p of PARTICLES) {
      if (!prefersReduced) {
        p.y -= p.vy * dt;
        p.x += Math.sin(t * 0.4 + p.rot) * p.drift;
        p.rot += p.rotSpd * dt;
        if (p.y < -760) p.y = 760;
      }
      const py = ((p.y - scrollOffset) % 1520 + 1520) % 1520 - 760;
      const pt = project(p.x, py, p.z);
      if (!pt) continue;
      const sz = Math.max(0.8, p.r * pt.s * 1.45);
      const twinkle = 0.72 + 0.28 * Math.sin(t * 1.8 + p.rot * 2.0);
      const [cr, cg, cb] = p.hue;
      ctx.fillStyle = `rgba(${cr},${cg},${cb},${(p.alpha * twinkle).toFixed(3)})`;

      if (p.diamond && sz > 1.8) {
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(p.rot);
        ctx.beginPath();
        ctx.moveTo(0, -sz * 1.6);
        ctx.lineTo(sz * 0.9, 0);
        ctx.lineTo(0, sz * 1.6);
        ctx.lineTo(-sz * 0.9, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, sz, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  let last = performance.now();
  let elapsed = 0;

  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    elapsed += dt;

    mx += (tx - mx) * 0.05;
    my += (ty - my) * 0.05;

    drawBgGradient(elapsed);
    // Depth sort far -> near
    for (let i = RIBBONS.length - 1; i >= 0; i--) {
      drawRibbon(RIBBONS[i], elapsed);
    }
    drawParticles(elapsed, dt);

    if (!prefersReduced) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
