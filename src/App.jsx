import Assistant from "./components/Assistant";
import BookingForm from "./components/BookingForm";
import Comparison from "./components/Comparison";
import Contact from "./components/Contact";
import Features from "./components/Features";
import Hero from "./components/Hero";
import Models from "./components/Models";
import Pricing from "./components/Pricing";
import { cars } from "./data/cars";
import { useState } from "react";

const App = () => {
  const [selectedType, setSelectedType] = useState("");
  const [maxPrice, setMaxPrice] = useState(null);
  const [comparisonIds, setComparisonIds] = useState([1, 4]);
  const [highlightedCarId, setHighlightedCarId] = useState([]);
  const [currency, setCurrency] = useState("INR");

  const [bookingData, setBookingData] = useState({
    name: "",
    contact: "",
    model: "",
    city: "",
    date: "",
    notes: "",
  });

  const [assistantReply, setAssistantReply] = useState(
    "Ask me to find cars, compare models, or book a test drive.",
  );

  const visibleCars = cars.filter((car) => {
    const typeMatch = selectedType ? car.type === selectedType : true;
    const priceMatch = maxPrice ? car.price <= maxPrice : true;

    return typeMatch && priceMatch;
  });

  const getNextSaturday = () => {
    const currentDate = new Date();
    const day = currentDate.getDay();

    let daysUntilSaturday = 6 - day;

    if (daysUntilSaturday <= 0) {
      daysUntilSaturday += 7;
    }

    currentDate.setDate(currentDate.getDate() + daysUntilSaturday);

    return currentDate.toISOString().split("T")[0];
  };

  const handleAssistantQuery = (query) => {
    const text = query.toLowerCase();

    if (text.includes("dollar") || text.includes("usd")) {
      setCurrency("USD");
      setAssistantReply("I changed the pricing section to US dollars.");
      document.getElementById("pricing")?.scrollIntoView({
        behavior: "smooth",
      });
      return;
    }
    if (text.includes("rupee") || text.includes("inr")) {
      setCurrency("INR");
      setAssistantReply("I changed the pricing section to INR rupee.");
      document.getElementById("pricing")?.scrollIntoView({
        behavior: "smooth",
      });
      return;
    }

    if (text.includes("family")) {
      const familyCar = cars.filter((item) => item.tags.includes("Family"));
      setHighlightedCarId(familyCar.map((car) => car.id));
      setAssistantReply(
        `I found ${familyCar.length} family-friendly model${
          familyCar.length > 1 ? "s" : ""
        }: ${familyCar.map((car) => car.name).join(", ")}. These are good for families because they offer practical seating, strong safety, and comfortable range.`,
      );

      document.getElementById("models")?.scrollIntoView({
        behavior: "smooth",
      });
      return;
    }

    if (text.includes("book") || text.includes("test drive")) {
      let selectedCar;
      if (text.includes("crossover")) {
        selectedCar = cars.find((car) => car.tags.includes("Crossover"));
      }
      if (text.includes("flagship")) {
        selectedCar = cars.find((car) => car.tags.includes("Flagship"));
      }
      if (!selectedCar) {
        selectedCar = cars.find((car) => car.tags.includes("Flagship"));
      }
      setBookingData((current) => ({
        ...current,
        model: selectedCar.name,
        date: text.includes("saturday") ? getNextSaturday() : current.date,
        city: text.includes("kochi") ? "Kochi" : current.city,
      }));
      setAssistantReply(
        `I filled the booking form for ${selectedCar.name} in ${text.includes("kochi") ? "Kochi" : "your selected city"}.`,
      );

      document.getElementById("booking")?.scrollIntoView({
        behavior: "smooth",
      });
      return;
    }
    if (text.includes("compare") && text.includes("top")) {
      let topTwoCars = [...cars].sort((a, b) => b.price - a.price).slice(0, 2);
      setAssistantReply(
        `I compared ${topTwoCars[0].name} and ${topTwoCars[1].name}, our top two models by price.`,
      );
      let Top = topTwoCars.map((i) => i.id);
      setComparisonIds(Top);
      document.getElementById("comparison")?.scrollIntoView({
        behavior: "smooth",
      });
      return;
    }

    if (text.includes("reset") || text.includes("all cars")) {
      setSelectedType("");
      setMaxPrice(null);
      setAssistantReply("Showing all DriveAI models again.");
      setBookingData((current) => ({
        ...current,
        model: "",
        date: "",
        city: "",
      }));

      document.getElementById("models")?.scrollIntoView({
        behavior: "smooth",
      });

      return;
    }
    if (text.includes("suv") && text.includes("under 20")) {
      setSelectedType("SUV");
      setMaxPrice(20);
      setAssistantReply("I found SUVs under 20 lakhs for you.");

      document.getElementById("models")?.scrollIntoView({
        behavior: "smooth",
      });

      return;
    }

    if (text.includes("suv")) {
      setSelectedType("SUV");
      setMaxPrice(null);
      setAssistantReply("I found SUV models for you.");

      document.getElementById("models")?.scrollIntoView({
        behavior: "smooth",
      });
      return;
    }
    if (text.includes("sedan")) {
      setSelectedType("Sedan");
      setMaxPrice(null);
      setAssistantReply("I found Sedan models for you.");

      document.getElementById("models")?.scrollIntoView({
        behavior: "smooth",
      });
      return;
    }
  };

  return (
    <main>
      <Hero />
      <Models cars={visibleCars} highlightedCarId={highlightedCarId} />
      <Features />
      <Comparison cars={cars} comparisonIds={comparisonIds} />
      <Pricing cars={cars} currency={currency} />
      <BookingForm
        cars={cars}
        bookingData={bookingData}
        setBookingData={setBookingData}
      />
      <Contact />
      <Assistant onAsk={handleAssistantQuery} reply={assistantReply} />
    </main>
  );
};

export default App;
