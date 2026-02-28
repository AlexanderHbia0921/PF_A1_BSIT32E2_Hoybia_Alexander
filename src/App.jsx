import "./App.css";
import Navbar from "./components/Navbar";
import PricingCard from "./components/PricingCard";
import CompareTable from "./components/CompareTable";
import Footer from "./components/Footer";

const plans = [
  {
    name: "Free",
    price: 0,
    period: "/mo",
    features: [
      "Follow 1 idol",
      "View public posts",
      "Basic notifications",
      "Community access",
    ],
    button: { text: "Join for free", variant: "outline" },
    highlight: false,
  },
  {
    name: "Pro",
    price: 25,
    period: "/mo",
    features: [
      "Follow up to 10 idols",
      "Exclusive posts + photos",
      "Priority chat support",
      "Early event announcements",
    ],
    button: { text: "Get started", variant: "primary" },
    highlight: false,
  },
  {
    name: "Enterprise",
    price: 69,
    period: "/mo",
    features: [
      "Unlimited idol follows",
      "VIP content + live sessions",
      "Direct message priority",
      "Merch discounts",
    ],
    button: { text: "Go VIP", variant: "primary" },
    highlight: true,
  },
];

const compareColumns = [
  { key: "free", label: "Free" },
  { key: "pro", label: "Pro" },
  { key: "enterprise", label: "Enterprise" },
];

const compareRows = [
  { label: "Public", free: true, pro: true, enterprise: true },
  { label: "Private", free: false, pro: true, enterprise: true },
  { label: "Permissions", free: true, pro: true, enterprise: true },
  { label: "Sharing", free: false, pro: true, enterprise: true },
  { label: "Unlimited members", free: false, pro: true, enterprise: true },
  { label: "Extra security", free: false, pro: false, enterprise: true },
];

export default function App() {
  return (
    <div className="page">
      <div className="container">
        <Navbar />

        {/* HERO */}
        <section className="hero">
          <h1>Pricing</h1>
          <p>Support your Idol for an affordable price!</p>
        </section>

        {/* PRICING CARDS */}
        <section className="cards">
          {plans.map((p) => (
            <PricingCard
              key={p.name}
              name={p.name}
              price={p.price}
              period={p.period}
              features={p.features}
              buttonText={p.button.text}
              buttonVariant={p.button.variant}
              highlight={p.highlight}
            />
          ))}
        </section>

        {/* COMPARE TABLE */}
        <h2 className="compareTitle">Compare plans</h2>
        <CompareTable columns={compareColumns} rows={compareRows} />
      </div>

      {/* FOOTER (Component) */}
      <Footer />
    </div>
  );
}