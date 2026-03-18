import AboutUs from "./components/Aboutus";
import Banner from "./components/Banner";
import BrowseMenu from "./components/BrowseMenu";
import Footer from "./components/Footer";
import Menu from "./components/Menu";

export default function App() {
  return (
    <div>
      <Menu />
      <Banner />
      <BrowseMenu/>
      <AboutUs/>
      <Footer/>
    </div>
  );
}
