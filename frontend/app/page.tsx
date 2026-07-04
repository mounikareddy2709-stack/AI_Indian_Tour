import Navbar from "../components/navbar/navbar";
import Hero from "../components/hero/hero";
import Stats from "../components/stats/stats";
import Search from "../components/search/search";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Search />
    </>
  );
}