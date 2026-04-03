import { useEffect, useMemo, useState } from "react";

const SOCIAL_LINKS = {
  line: "https://lin.ee/SqGKar3",
  facebook: "https://www.facebook.com/share/1C96dHYtSd/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/dongbeijifen?igsh=MWltaWdlbDJmcHIxYg%3D%3D&utm_source=qr",
  phone: "tel:0979010890",
  mapSearch:
    "https://www.google.com/maps/search/?api=1&query=%E6%9D%B1%E5%8C%97%E5%AD%A3%E8%B1%90%E9%9B%BB%E6%A2%AF%E6%B0%91%E5%AE%BF",
};

const HERO_IMAGES = [
  "https://img2.pixhost.to/images/6910/711391224_gemini_generated_image_3634rq3634rq3634.png",
  "https://img2.pixhost.to/images/6911/711392806_s__3203075_0.jpg",
  "https://img2.pixhost.to/images/6910/711391917_clean_gemini_generated_image_2e1n9j2e1n9j2e1n.png"
];

const ROOM_CAROUSEL = [
  {
    title: "精緻雙人房",
    people: "2人入住",
    price: "$2000 起",
    img: "https://img2.pixhost.to/images/6910/711391917_clean_gemini_generated_image_2e1n9j2e1n9j2e1n.png",
  },
  {
    title: "溫馨四人房",
    people: "4人入住",
    price: "$3000 起",
    img: "https://img2.pixhost.to/images/6910/711392434_clean_gemini_generated_image_zbyqozzbyqozzbyq.png",
  },
  {
    title: "溫馨四人房 B",
    people: "4人入住",
    price: "$3000 起",
    img: "https://img2.pixhost.to/images/6910/711392136_clean_gemini_generated_image_2sl8nd2sl8nd2sl8.png",
  },
];

const GALLERY = [
  {
    title: "公共空間 A",
    img: "https://img2.pixhost.to/images/6911/711392806_s__3203075_0.jpg",
  },
  {
    title: "公共空間 B",
    img: "https://img2.pixhost.to/images/6911/711393038_s__3203076_0.jpg",
  },
  {
    title: "雙人房",
    img: "https://img2.pixhost.to/images/6910/711391917_clean_gemini_generated_image_2e1n9j2e1n9j2e1n.png",
  },
  {
    title: "四人房 A",
    img: "https://img2.pixhost.to/images/6910/711392434_clean_gemini_generated_image_zbyqozzbyqozzbyq.png",
  },
  {
    title: "四人房 B",
    img: "https://img2.pixhost.to/images/6910/711392136_clean_gemini_generated_image_2sl8nd2sl8nd2sl8.png",
  },
];

const GOOGLE_REVIEW_URL =
  "https://maps.app.goo.gl/4UfFbo5CokQ65ReE7?g_st=ic";

const REVIEWS = [
  {
    name: "旅客好評",
    text: "房間乾淨舒服，整體空間很放鬆，小團體包棟住起來很自在。",
  },
  {
    name: "旅客好評",
    text: "離機場和隘門沙灘很近，第一天和最後一天安排都很方便。",
  },
  {
    name: "旅客好評",
    text: "KTV、麻將和公共空間很加分，很適合朋友出遊或家庭旅行。",
  },
];

function runDataChecks() {
  const checks = [
    {
      name: "ROOM_CAROUSEL should contain at least 3 slides",
      pass: ROOM_CAROUSEL.length >= 3,
    },
    {
      name: "GALLERY should contain at least 5 images",
      pass: GALLERY.length >= 5,
    },
    {
      name: "REVIEWS should contain at least 3 items",
      pass: REVIEWS.length >= 3,
    },
    {
      name: "All room slides should have title, people, price, and image",
      pass: ROOM_CAROUSEL.every(
        (room) => room.title && room.people && room.price && room.img,
      ),
    },
  ];

  if (typeof console !== "undefined") {
    checks.forEach((check) => {
      if (!check.pass) {
        console.error(`Data check failed: ${check.name}`);
      }
    });
  }

  return checks;
}

export default function DongbeiJifengWebsite() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);

  const checks = useMemo(() => runDataChecks(), []);
  const hasDataIssue = checks.some((check) => !check.pass);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % ROOM_CAROUSEL.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const heroTimer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4000);

    return () => window.clearInterval(heroTimer);
  }, []);

  const activeRoom = ROOM_CAROUSEL[currentSlide];

  return (
    <div className="min-h-screen bg-[#f7f4ef] text-[#2f2a24]">
      <header className="sticky top-0 z-40 border-b border-[#e4d8c8] bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-lg font-semibold">東北季豐電梯民宿</div>
            <div className="text-xs text-[#7c6f63]">DongbeiJifeng NO.1416</div>
          </div>

          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#rooms" className="hover:text-[#9f7a45]">
              房型
            </a>
            <a href="#reviews" className="hover:text-[#9f7a45]">
              Google評論
            </a>
            <a href="#gallery" className="hover:text-[#9f7a45]">
              空間
            </a>
            <a href="#fireworks" className="hover:text-[#9f7a45]">
              花火節住宿
            </a>
            <a href="#location" className="hover:text-[#9f7a45]">
              交通
            </a>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <img
          src={HERO_IMAGES[heroIndex]}
          alt="東北季豐民宿外觀"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2b211799] via-[#2b211780] to-[#2b2117aa]" />

        <div className="relative mx-auto max-w-6xl px-6 py-28 text-center text-white md:py-36">
          <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
            東北季豐電梯民宿｜DongbeiJifeng NO.1416
          </div>

          <h1 className="mt-8 text-5xl font-semibold leading-tight md:text-6xl">
            <span className="block">8–16人小團體包棟</span>
            <span className="mt-3 block text-[#f0d3a8]">KTV・麻將・戶外烤肉</span>
            <span className="mt-4 block text-lg md:text-xl text-white/90">
              澎湖花火節住宿｜朋友旅行｜家庭出遊
            </span>
          </h1>

          <p className="mt-6 text-lg text-white/85">機場2分鐘｜隘門3分鐘｜林投公園5分鐘</p>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/80 md:text-lg">
            澎湖民宿、澎湖包棟民宿、澎湖花火節住宿首選，適合朋友旅行、家庭出遊與小團體住宿安排。
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={SOCIAL_LINKS.line}
              className="rounded-full bg-[#7a5b32] px-6 py-3 text-white shadow-lg"
            >
              LINE 訂房
            </a>

            <a href="#rooms" className="rounded-full border border-white/40 px-6 py-3">
              查看房型
            </a>
          </div>
        </div>
      </section>

      {hasDataIssue ? (
        <section className="bg-red-50 px-6 py-4 text-center text-sm text-red-700">
          網站資料有缺漏，請檢查房型、評論或圖片設定。
        </section>
      ) : null}

      <section id="rooms" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-4 text-center text-3xl font-semibold">房型照片滑動輪播</h2>
          <p className="mx-auto mb-12 max-w-3xl text-center leading-8 text-[#6b5a47]">
            雙人房、四人房與小團體住宿空間一覽，讓旅客在官網就能先看見住宿氛圍與房價方向。
          </p>

          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div className="overflow-hidden rounded-[2rem] bg-[#faf6f0] shadow-sm">
              <img
                src={activeRoom.img}
                alt={activeRoom.title}
                className="h-[420px] w-full object-cover transition-all duration-500"
              />
            </div>

            <div className="rounded-[2rem] bg-[#faf6f0] p-8">
              <div className="text-sm text-[#8a7762]">目前展示房型</div>
              <h3 className="mt-3 text-3xl font-semibold">{activeRoom.title}</h3>
              <p className="mt-2 text-[#6b5a47]">{activeRoom.people}</p>
              <div className="mt-6 text-3xl font-semibold text-[#9f7a45]">{activeRoom.price}</div>
              <p className="mt-6 leading-8 text-[#6b5a47]">
                試營運房價可依平日、假日與花火節檔期調整，包棟與實際日期建議直接加入 LINE 詢問。
              </p>

              <div className="mt-8 flex gap-3">
                {ROOM_CAROUSEL.map((room, index) => (
                  <button
                    key={room.title}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-3 w-3 rounded-full ${
                      currentSlide === index ? "bg-[#9f7a45]" : "bg-[#d9caba]"
                    }`}
                    aria-label={room.title}
                    type="button"
                  />
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  onClick={() =>
                    setCurrentSlide((prev) => (prev - 1 + ROOM_CAROUSEL.length) % ROOM_CAROUSEL.length)
                  }
                  className="rounded-full border px-5 py-2"
                  type="button"
                >
                  上一張
                </button>
                <button
                  onClick={() => setCurrentSlide((prev) => (prev + 1) % ROOM_CAROUSEL.length)}
                  className="rounded-full border px-5 py-2"
                  type="button"
                >
                  下一張
                </button>
                <a href={SOCIAL_LINKS.line} target="_blank" rel="noreferrer" className="rounded-full bg-[#7a5b32] px-5 py-2 text-white">
                  LINE 詢問
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-4 text-center text-3xl font-semibold">Google 五星評論</h2>
          <p className="mx-auto mb-12 max-w-3xl text-center leading-8 text-[#6b5a47]">
            旅客可直接查看 Google 評論，增加信任感，也能更快了解住宿體驗。
          </p>

          <div className="mb-8 text-center">
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-full border border-[#cdb9a0] px-6 py-3 text-sm font-medium text-[#7a5b32] transition hover:bg-[#7a5b32] hover:text-white"
            >
              查看 Google 評論
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {REVIEWS.map((review, index) => (
              <div key={`${review.name}-${index}`} className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-[#eadfce]">
                <div className="text-[#b38a56]">★★★★★</div>
                <div className="mt-4 font-medium">{review.name}</div>
                <p className="mt-4 leading-8 text-[#6b5a47]">“{review.text}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-3xl font-semibold">民宿空間</h2>

          <div className="grid gap-6 md:grid-cols-3">
            {GALLERY.map((item) => (
              <div key={item.title} className="overflow-hidden rounded-2xl bg-[#faf6f0]">
                <img src={item.img} alt={item.title} className="h-60 w-full object-cover transition duration-300 hover:scale-105" />
                <div className="p-4 text-sm text-[#6b5a47]">{item.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="bg-[#f7f4ef] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-semibold text-center mb-12">包棟設備</h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            {[
              { icon: "🎤", name: "KTV歡唱" },
              { icon: "🀄", name: "電動麻將" },
              { icon: "🍖", name: "戶外烤肉" },
              { icon: "🛗", name: "電梯民宿" },
              { icon: "🏡", name: "包棟住宿" },
            ].map((item) => (
              <div key={item.name} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="text-sm text-[#6b5a47]">{item.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl font-semibold mb-12">房價參考</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "雙人房", price: "$2000 起", desc: "適合情侶或朋友入住" },
              { name: "四人房", price: "$3000 起", desc: "家庭或朋友旅行" },
              { name: "包棟", price: "8–16人", desc: "KTV・麻將・烤肉空間" },
            ].map((item) => (
              <div key={item.name} className="rounded-2xl border border-[#eadfce] p-8">
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <div className="text-3xl text-[#9f7a45] mt-4">{item.price}</div>
                <p className="mt-4 text-sm text-[#6b5a47]">{item.desc}</p>
                <a
                  href={SOCIAL_LINKS.line}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-6 rounded-full bg-[#7a5b32] px-5 py-2 text-white"
                >
                  詢問訂房
                </a>
              </div>
            ))}
          </div>

          <p className="text-sm text-[#8a7762] mt-8">實際價格依平日、假日與花火節檔期調整，建議加入 LINE 詢問。</p>
        </div>
      </section>

      <section id="about" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6 grid gap-10 md:grid-cols-2 md:items-center">
          <div className="overflow-hidden rounded-2xl">
            <img
              src={HERO_IMAGES[heroIndex]}
              alt="東北季豐民宿外觀"
              className="h-[420px] w-full object-cover"
            />
          </div>

          <div>
            <h2 className="text-3xl font-semibold mb-6">關於東北季豐</h2>

            <p className="leading-8 text-[#6b5a47] mb-4">
              東北季豐電梯民宿位於澎湖隘門附近，距離澎湖機場約2分鐘、隘門沙灘約3分鐘、林投公園約5分鐘，交通便利，
              非常適合作為澎湖旅遊的住宿選擇。
            </p>

            <p className="leading-8 text-[#6b5a47] mb-4">
              民宿提供 8–16 人小團體包棟住宿空間，設有 KTV 歡唱設備、電動麻將桌與戶外烤肉區，
              很適合朋友旅行、家庭出遊或團體旅遊入住。
            </p>

            <p className="leading-8 text-[#6b5a47]">
              我們希望每位來到澎湖的旅客，都能在旅途中找到一個放鬆自在的住宿空間，
              讓旅行不只是住宿，而是留下美好回憶的一部分。
            </p>
          </div>
        </div>
      </section>

      <section id="fireworks" className="bg-[#f2ebe1] py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="text-sm tracking-[0.2em] text-[#9f7a45]">PENGHU FIREWORKS FESTIVAL</div>
          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">澎湖花火節住宿專頁 SEO</h2>

          <p className="mt-6 text-lg text-[#6b5a47]">白天看海 🌊｜晚上看花火 🎆</p>

          <p className="mx-auto mt-6 max-w-4xl leading-8 text-[#6b5a47]">
            如果你正在找澎湖花火節住宿、澎湖包棟民宿、隘門沙灘附近民宿，東北季豐電梯民宿會是很適合的選擇。
            機場約2分鐘、隘門約3分鐘、林投公園約5分鐘，朋友出遊、家庭旅行、小團體包棟都很方便。
          </p>

          <div className="mt-8 rounded-[2rem] bg-white p-8 text-left shadow-sm ring-1 ring-[#eadfce]">
            <h3 className="text-xl font-semibold">SEO 建議關鍵字</h3>
            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              {[
                "澎湖民宿",
                "澎湖包棟民宿",
                "澎湖花火節住宿",
                "隘門沙灘民宿",
                "澎湖電梯民宿",
                "澎湖機場附近民宿",
              ].map((tag) => (
                <span key={tag} className="rounded-full bg-[#f6ecdf] px-4 py-2 text-[#7a5b32]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="location" className="bg-[#2e251d] py-20 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-3xl font-semibold">Google 地圖位置</h2>

          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div className="space-y-4 text-center md:text-left">
              <p>澎湖機場 約2分鐘</p>
              <p>隘門沙灘 約3分鐘</p>
              <p>林投公園 約5分鐘</p>
              <p className="pt-4 leading-8 text-white/75">
                因部分瀏覽環境會封鎖 Google 地圖 iframe，這裡改成安全穩定的地圖導覽卡片，旅客點一下就能直接開啟 Google 地圖導航。
              </p>

              <a
                href={SOCIAL_LINKS.mapSearch}
                target="_blank"
                rel="noreferrer"
                className="inline-block rounded-full bg-white px-6 py-3 text-[#2e251d]"
              >
                開啟 Google 地圖
              </a>
            </div>

            <a
              href={SOCIAL_LINKS.mapSearch}
              target="_blank"
              rel="noreferrer"
              className="group block overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-3 transition hover:bg-white/10"
            >
              <div className="flex h-[360px] flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-white/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] text-center">
                <div className="text-5xl">📍</div>
                <div className="mt-4 text-2xl font-semibold">東北季豐電梯民宿</div>
                <div className="mt-3 max-w-sm text-sm leading-7 text-white/75">
                  點擊直接在 Google 地圖開啟位置與導航，避免嵌入地圖被封鎖無法顯示。
                </div>
                <div className="mt-6 rounded-full border border-white/30 px-5 py-2 text-sm transition group-hover:bg-white group-hover:text-[#2e251d]">
                  點我開啟導航
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 text-center">
        <h2 className="text-3xl font-semibold">立即安排澎湖旅行</h2>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href={SOCIAL_LINKS.line} target="_blank" rel="noreferrer" className="rounded-full bg-[#7a5b32] px-6 py-3 text-white">
            LINE 官方訂房
          </a>

          <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noreferrer" className="rounded-full border px-6 py-3">
            Facebook
          </a>

          <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" className="rounded-full border px-6 py-3">
            Instagram
          </a>
        </div>
      </section>

      <a
        href={SOCIAL_LINKS.line}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 rounded-full bg-green-500 px-5 py-3 text-white shadow-lg"
      >
        LINE 訂房
      </a>
    </div>
  );
}
