import Header from "./components/Header";
import NewsList from "./components/NewsList";
import ErrorNotice from "./components/ErrorNotice";
import Banner from "./components/Banner";
import Weather from "./components/Weather";
import MapSection from "./components/MapSection";
import TvProgram from "./components/TvProgram";
import Popular from "./components/Popular";

export default function App() {
  return (
    <div>
      <Header />
      <NewsList />
      <ErrorNotice />
      <Banner />
      <Weather />
      <MapSection />
      <TvProgram />
      <Popular />
    </div>
  );
}