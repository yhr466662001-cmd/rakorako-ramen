import Image from "next/image";
import { DoodleArrow, DoodleStar } from "@/components/Doodle";

const BUY_LINK = ""; // 先留空：以后你把 Stripe 付款链接贴这里即可

const products = [
  {
    key: "classic",
    titleEn: "Classic Tonkotsu",
    titleCn: "原味豚骨拉面",
    color: "orange",
    note: "Creamy • Rich • Comforting"
  },
  {
    key: "spicy",
    titleEn: "Spicy Tonkotsu",
    titleCn: "辣味豚骨拉面",
    color: "spicy",
    note: "Bold heat • Still creamy"
  },
  {
    key: "black",
    titleEn: "Black Garlic Tonkotsu",
    titleCn: "黑蒜油豚骨拉面",
    color: "garlic",
    note: "Deep aroma • Addictive"
  }
];

const badgeBg: Record<string, string> = {
  orange: "bg-orange",
  spicy: "bg-spicy",
  garlic: "bg-garlic"
};

function Cta() {
  if (!BUY_LINK) {
    return (
      <button
        className="rounded-full bg-ink text-cream px-6 py-3 text-sm font-extrabold shadow-soft hover:opacity-90 transition"
        onClick={() => alert("Checkout coming soon. (Stripe link will be added here.)")}
      >
        Buy (Coming Soon)
      </button>
    );
  }
  return (
    <a
      href={BUY_LINK}
      target="_blank"
      rel="noreferrer"
      className="rounded-full bg-ink text-cream px-6 py-3 text-sm font-extrabold shadow-soft hover:opacity-90 transition"
    >
      Checkout with Stripe
    </a>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen">
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-butter/80 backdrop-blur border-b border-ink/10">
        <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/rako-logo.jpeg" alt="Rako Rako Ramen logo" width={44} height={44} className="rounded-2xl shadow-soft" />
            <div className="leading-tight">
              <div className="font-black tracking-tight text-lg">RAKO RAKO RAMEN</div>
              <div className="text-xs text-ink/60">Frozen Tonkotsu Ramen</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-5 text-sm font-semibold">
            <a className="hover:opacity-80" href="#menu">Menu</a>
            <a className="hover:opacity-80" href="#why">Why us</a>
            <a className="hover:opacity-80" href="#how">How to cook</a>
            <a className="hover:opacity-80" href="#faq">FAQ</a>
          </nav>

          <div className="flex items-center gap-3">
            <Cta />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-10 pb-8">
        <div className="relative overflow-hidden rounded-[36px] bg-cream border border-ink/10 shadow-soft">
          {/* doodles */}
          <DoodleStar className="absolute -left-6 -top-6 h-20 w-20 text-orange/70 rotate-12" />
          <DoodleStar className="absolute right-10 top-10 h-12 w-12 text-spicy/70 -rotate-6" />
          <div className="absolute -right-12 -bottom-12 h-52 w-52 rounded-full bg-butter2" />

          <div className="relative grid md:grid-cols-2 gap-8 p-8 md:p-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-butter px-4 py-2 text-xs font-black tracking-wide">
                12 HOURS • HOUSE-MADE BONE BROTH
              </div>

              <h1 className="mt-5 text-4xl md:text-5xl font-black leading-tight tracking-tight">
                Ramen shop taste,
                <span className="block">from your freezer.</span>
              </h1>

              <p className="mt-4 text-ink/70 leading-relaxed">
                我们坚持 <b>12小时</b> 自己熬制豚骨骨汤，冷冻锁鲜。想吃的时候，几分钟就能热好开吃。
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Cta />
                <a
                  href="#menu"
                  className="rounded-full border border-ink/20 px-6 py-3 text-sm font-extrabold hover:bg-ink hover:text-cream transition"
                >
                  View menu
                </a>
              </div>

              <div className="mt-7 flex items-center gap-3 text-sm text-ink/60">
                <DoodleArrow className="h-10 w-24 text-ink/40" />
                <span>三种口味：原味 / 辣味 / 黑蒜油</span>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl bg-butter border border-ink/10 p-5">
                <div className="rounded-2xl overflow-hidden border border-ink/10 bg-white">
                  <Image
                    src="/rako-products.jpeg"
                    alt="Rako Rako Ramen products"
                    width={1000}
                    height={1000}
                    className="w-full h-auto"
                    priority
                  />
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="text-sm">
                    <div className="font-black">Tonkotsu Trio</div>
                    <div className="text-ink/60">Classic • Spicy • Black Garlic</div>
                  </div>
                  <span className="text-xs font-black rounded-full bg-ink text-cream px-3 py-1">FROZEN</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu cards */}
      <section id="menu" className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-black">Menu</h2>
            <p className="mt-2 text-ink/70">三款豚骨冷冻拉面套装，随时开吃。</p>
          </div>
          <Cta />
        </div>

        <div className="mt-7 grid md:grid-cols-3 gap-5">
          {products.map((p) => (
            <div key={p.key} className="rounded-[28px] bg-cream border border-ink/10 shadow-soft overflow-hidden">
              <div className="p-6">
                <div className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-black text-cream ${badgeBg[p.color]}`}>
                  {p.titleEn.toUpperCase()}
                </div>
                <div className="mt-4 text-xl font-black">{p.titleCn}</div>
                <div className="text-sm text-ink/60">{p.note}</div>

                <ul className="mt-5 text-sm text-ink/70 space-y-2">
                  <li>• 12小时自熬豚骨骨汤</li>
                  <li>• 冷冻锁鲜，方便储存</li>
                  <li>• 加热 5–8 分钟即可食用</li>
                </ul>

                <div className="mt-6">
                  <Cta />
                </div>
              </div>
              <div className="h-20 bg-butter2 border-t border-ink/10 flex items-center justify-center text-xs font-semibold text-ink/70">
                Add your price & weight later
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section id="why" className="mx-auto max-w-6xl px-5 py-10">
        <div className="rounded-[36px] bg-cream border border-ink/10 shadow-soft p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-black">Why Rako Rako?</h2>
          <p className="mt-2 text-ink/70">不是速成汤粉味，我们做的是“真熬骨汤”的冷冻拉面。</p>

          <div className="mt-7 grid md:grid-cols-3 gap-5">
            {[
              { t: "12-hour broth", d: "长时间慢熬，让汤底更浓厚更干净。" },
              { t: "Frozen = fresh", d: "在风味最佳时冷冻，锁住香气与口感。" },
              { t: "Easy at home", d: "晚饭/宵夜/加班救星：几分钟就能吃上。" }
            ].map((x) => (
              <div key={x.t} className="rounded-3xl border border-ink/10 bg-butter/40 p-6">
                <div className="font-black">{x.t}</div>
                <div className="mt-2 text-sm text-ink/70 leading-relaxed">{x.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How */}
      <section id="how" className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-[36px] bg-cream border border-ink/10 shadow-soft p-8">
            <h2 className="text-2xl font-black">How to cook</h2>
            <p className="mt-2 text-ink/70">三步开吃（先用通用版，后面按你实际包装再改）。</p>

            <ol className="mt-6 space-y-4 text-sm text-ink/70">
              <li><b>1)</b> 解冻：最佳是冷藏过夜；也可以流水/微波低功率解冻。</li>
              <li><b>2)</b> 加热：汤包加热到冒热气；面条按说明煮/微波。</li>
              <li><b>3)</b> 组合：倒汤、放面，喜欢的话加溏心蛋/海苔/葱花。</li>
            </ol>

            <div className="mt-7"><Cta /></div>
          </div>

          <div className="rounded-[36px] bg-cream border border-ink/10 shadow-soft p-8">
            <h2 className="text-2xl font-black">For your packaging vibe</h2>
            <p className="mt-2 text-ink/70">
              网站整体按你这个“手绘可爱 + 日系包装”走：米黄色底、粗线条、小涂鸦、少量点色。
            </p>

            <div className="mt-6 rounded-3xl bg-butter/40 border border-ink/10 p-6 text-sm text-ink/70 leading-relaxed">
              下一步我可以把三款口味做成更像“包装标签”的卡片（带小猫插画、对应色条：原味橙/辣味红/黑蒜蓝），
              也可以补一个“Roro酱特别推荐”的栏目，和你图里一致。
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-6xl px-5 py-10">
        <div className="rounded-[36px] bg-cream border border-ink/10 shadow-soft p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-black">FAQ</h2>

          <div className="mt-6 grid md:grid-cols-2 gap-5">
            {[
              { q: "冷冻能放多久？", a: "建议 -18°C 冷冻保存；为了最佳风味，2–3个月内吃完更好。" },
              { q: "需要锅吗？", a: "有锅最好；也可以微波炉加热（按包装说明）。" },
              { q: "过敏原信息？", a: "后面你给我配方/成分，我把 UK 常见过敏原标注加上（小麦/大豆/芝麻等）。" },
              { q: "什么时候开放购买？", a: "你准备好 Stripe link / 发货方式后，按钮一键改成可支付。" }
            ].map((f) => (
              <div key={f.q} className="rounded-3xl border border-ink/10 bg-butter/35 p-6">
                <div className="font-black">{f.q}</div>
                <div className="mt-2 text-sm text-ink/70 leading-relaxed">{f.a}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-ink/70">
              想先收集意向订单的话，我也可以加一个 “Join waitlist” 表单（Google Form / Mailchimp）。
            </div>
            <Cta />
          </div>
        </div>
      </section>

      <footer className="mt-10 border-t border-ink/10">
        <div className="mx-auto max-w-6xl px-5 py-10 text-sm text-ink/60 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image src="/rako-logo.jpeg" alt="Rako Rako Ramen logo" width={36} height={36} className="rounded-xl" />
            <div>
              <div className="font-black text-ink">RAKO RAKO RAMEN</div>
              <div>Japanese-style frozen ramen • 12-hour broth</div>
            </div>
          </div>
          <div className="flex gap-4">
            <a className="hover:opacity-80" href="#">Instagram</a>
            <a className="hover:opacity-80" href="#">TikTok</a>
            <a className="hover:opacity-80" href="#">Email</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
