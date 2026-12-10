import Link from "next/link";
import Icon from "../components/Icons";
import { PHOTOS } from "../lib/photos";

const FEATURES = [
  { href: "/checker", icon: "search", title: "Food Checker", text: "28 packaged foods children eat most — biscuits, chips, noodles, juices, chocolates — scored sugar, salt and fat in red, amber and green, with a healthier swap." },
  { href: "/label", icon: "tag", title: "Label Checker", text: "A food not in the list? Read the nutrition table on the back of the packet and type the values per 100g. Same score, in seconds." },
  { href: "/pantry", icon: "box", title: "Pantry Audit", text: "Add the foods you keep at home, get a home health score, and take the 7-day junk-food-reduction challenge." },
  { href: "/meals", icon: "lunch", title: "Tiffin Planner", text: "A 7-day balanced tiffin plan built on cheap, local foods — ragi, dal, egg, curd, seasonal vegetables and fruit — plus a weekly shopping list." },
  { href: "/learn", icon: "book", title: "Learn in 2 minutes", text: "Protein, iron, calcium, vitamins, the sugar trap, salt as sodium, how ads mislead children, and how to read a label in 30 seconds." },
  { href: "/quiz", icon: "quiz", title: "Nutrition Quiz", text: "5 questions on label reading, junk food and balanced diets. Take it before and after — and watch the score go up." },
];

// Same tiffins as backend/data/meals.json, so today's cover line always matches the planner.
const TIFFINS = {
  Monday: "Ragi dosa + curd",
  Tuesday: "Veg pulao + dal",
  Wednesday: "Paneer paratha + guava",
  Thursday: "Moong chilla + chutney",
  Friday: "Idli + sambar",
  Saturday: "Poha + peanuts",
  Sunday: "Veg uttapam + curd",
};
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function Home() {
  const today = DAYS[new Date().getDay()];
  const todaysTiffin = TIFFINS[today];
  return (
    <div>
      <section className="cover">
        <div className="cover-copy">
          <p className="kicker">NutriParent &middot; A parent&rsquo;s guide to food labels</p>
          <h1>Help your child eat better &mdash; one packet at a time.</h1>
          <p className="lead">
            NutriParent helps parents of school children read food labels, spot hidden sugar and salt,
            and plan healthy, affordable tiffins &mdash; with foods you already buy: ragi, dal, egg, curd, chana.
          </p>
          <p>
            Many parents find it hard to cut down children&rsquo;s junk food &mdash; in one study, 46.2% of surveyed
            parents said it was very difficult (JETIR). This app makes the choice simple. Every food gets
            one of three marks, per 100g:
          </p>
          <div className="legend">
            <span><span className="dot dot-green"></span><strong>Green</strong> &mdash; good choice</span>
            <span><span className="dot dot-amber"></span><strong>Amber</strong> &mdash; okay sometimes</span>
            <span><span className="dot dot-red"></span><strong>Red</strong> &mdash; best once in a while</span>
          </div>
          <Link className="btn" href="/checker">Check a food now <Icon name="arrow" size={18} /></Link>
          <p className="byline">
            <strong>Today&rsquo;s tiffin &mdash; {today}:</strong> {todaysTiffin}.{" "}
            <Link href="/meals">See the whole week</Link>
          </p>
        </div>
        <figure style={{ margin: 0 }}>
          <div className="cover-photo">
            <img src={PHOTOS.hero} alt="Curry and rice served in steel bowls" />
          </div>
          <figcaption className="caption">Home food, as it should be: dal, rice, vegetables &mdash; the plate this app is built around.</figcaption>
        </figure>
      </section>

      <section className="fotd" aria-label="Food of the day">
        <img src={PHOTOS.chana} alt="Roasted chana in a bowl" />
        <div className="fotd-body">
          <p className="kicker">Food of the day</p>
          <h3>Roasted chana <span className="badge badge-green">Green</span></h3>
          <p>
            The cheapest protein in the kitchen. A handful of roasted chana gives a school child
            protein and fibre for a few rupees &mdash; no packet, no label to decode, no added sugar.
            Keep a dabba of it where the biscuits used to be.
          </p>
          <p className="fact-line">
            About <b>20g protein</b> and <b>12g fibre</b> per 100g, plus iron.{" "}
            <Link href="/checker">See it in the Food Checker</Link>
          </p>
        </div>
      </section>

      <h2 style={{ marginTop: 36 }}>Inside this issue</h2>
      <div className="index-list">
        {FEATURES.map((f, i) => (
          <Link href={f.href} className="index-row" key={f.href}>
            <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="index-icon"><Icon name={f.icon} size={20} /></span>
            <span>
              <span className="index-title">{f.title}</span>
              <span className="index-text" style={{ display: "block" }}>{f.text}</span>
            </span>
            <span className="index-go">Read <Icon name="arrow" size={15} /></span>
          </Link>
        ))}
      </div>
      <p className="muted" style={{ marginTop: 18 }}>
        Food values shown are typical values per 100g for guidance &mdash; always check the packet label,
        because recipes change. This app is for education only, not medical advice.
      </p>
    </div>
  );
}
