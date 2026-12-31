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
  }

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

  // Legal Modal
  const LEGAL = {
    eula: {
      ja: {
        title: "利用規約（EULA）",
        html: `
          <p><strong>許可される用途：</strong>個人利用・商用利用を問わず、企業・ブランドロゴ、CD/配信ジャケット、動画テロップ、同人誌、グッズ、SNS画像等にご利用いただけます。クレジット表記は任意です。</p>
          <p><strong>禁止事項：</strong>フォントファイル（.ttf）自体の再配布、共有、譲渡、転売、および改変しての再配布を禁止します。</p>
          <p><strong>免責：</strong>本フォントの利用によって生じたトラブルや損害について、制作者（Vivit）は責任を負いかねます。</p>
        `
      },
      en: {
        title: "End User License Agreement (EULA)",
        html: `
          <p><strong>Allowed:</strong> Personal and commercial use including logos, album covers, videos, merch, and print/digital design. Attribution is optional.</p>
          <p><strong>Prohibited:</strong> Redistributing, sharing, transferring, reselling, or modifying and redistributing the .ttf font files themselves.</p>
          <p><strong>Disclaimer:</strong> The font is provided as-is without warranty of any kind.</p>
        `
      }
    },
    privacy: {
      ja: {
        title: "プライバシーポリシー",
        html: `
          <p>当ページ（GitHub Pages）は個人情報を収集せず、独自のアクセス解析や広告トラッキングCookieを使用しません。</p>
          <p>購入手続き・決済情報・メール通知は、各販売プラットフォーム（BOOTH / Gumroad）のプライバシーポリシーに基づいて管理されます。</p>
        `
      },
      en: {
        title: "Privacy Policy",
        html: `
          <p>This static page does not collect personal information or use custom tracking cookies.</p>
          <p>Checkout, payment processing, and receipts are handled directly by BOOTH or Gumroad under their respective privacy policies.</p>
        `
      }
    },
    refund: {
      ja: {
        title: "返金ポリシー",
        html: `
          <p>デジタルコンテンツの性質上、購入完了後の返品・返金・キャンセルはお受けできません。</p>
          <p>ファイル破損やダウンロード不良がある場合は、<code>vivit.music@gmail.com</code> または各ストアのメッセージ機能よりご連絡ください。</p>
        `
      },
      en: {
        title: "Refund Policy",
        html: `
          <p>Due to the nature of digital downloads, all sales are final and non-refundable.</p>
          <p>If you encounter a corrupted file or download issue, please contact <code>vivit.music@gmail.com</code> or message via the storefront.</p>
        `
      }
    },
    tokushoho: {
      ja: {
        title: "特定商取引法に基づく表記",
        html: `
          <p><strong>販売事業者：</strong>Vivit（H-K-Sea）</p>
          <p><strong>連絡先：</strong>vivit.music@gmail.com</p>
          <p><strong>所在地・電話番号：</strong>請求があった場合に遅滞なく開示いたします。</p>
          <p><strong>販売価格：</strong>各販売ページ（BOOTH / Gumroad）に表示された金額</p>
          <p><strong>引渡時期：</strong>決済完了後、即時ダウンロード可能</p>
          <p><strong>支払方法：</strong>BOOTH（クレカ・コンビニ・PayPal等）／ Gumroad（カード決済 ※PayPal非対応）</p>
          <p><strong>返品・返金：</strong>デジタル商品のため原則不可</p>
        `
      },
      en: {
        title: "Legal Notice (Japan Specified Commercial Transactions Act)",
        html: `
          <p><strong>Seller:</strong> Vivit (H-K-Sea)</p>
          <p><strong>Contact:</strong> vivit.music@gmail.com</p>
          <p><strong>Address / Phone:</strong> Disclosed promptly upon request.</p>
          <p><strong>Price:</strong> As listed on each storefront (BOOTH / Gumroad).</p>
          <p><strong>Delivery:</strong> Immediate digital download after payment confirmation.</p>
          <p><strong>Payment:</strong> BOOTH (cards, convenience store, PayPal, etc.) / Gumroad (cards; PayPal not supported).</p>
          <p><strong>Returns:</strong> Non-refundable digital product.</p>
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
