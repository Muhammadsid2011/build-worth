import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import PredictorForm from "../components/PredictorForm";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-slate-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <PredictorForm />
      </main>
      <Footer />
    </div>
  );
}
