import Navbar from "../../components/Navbar/Navbar";
import HeroSection from "../../components/HeroSection/HeroSection";
import SearchBar from "../../components/SearchBar/SearchBar";
import Categories from "../../components/Categories/Categories";
import FeaturedProperties from "../../components/FeaturedProperties/FeaturedProperties";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";
import StatsSection from "../../components/StatsSection/StatsSection";
import Footer from "../../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <SearchBar />
      <Categories />
      <FeaturedProperties />
      <WhyChooseUs />
      <StatsSection />
      <Footer />
    </>
  );
}

export default Home;