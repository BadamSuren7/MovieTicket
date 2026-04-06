import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import NowShowing from "../components/NowShowing";
import Footer from "../components/Footer";

export default function Home() {
    return (
        <main className="bg-black min-h-screen">
            <Navbar />
            <HeroSection />
            <NowShowing />
            <Footer />
        </main>
    );
}