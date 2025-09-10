import { BrowserRouter } from "react-router-dom";
import { useState } from "react";
import AboutUs from "./pages/AboutUs";
import NavBar from "./components/navbar/Navbar";
import Developers from "./pages/Developers";
import Footer from "./pages/Footer";
import Join from "./pages/Join";
import Loading from "./pages/Header";
import Partners from "./pages/Partners";
import Properties from "./pages/Properties";
import Subscribe from "./pages/Subscribe";

function App() {
  const [walletAddress, setWalletAddress] = useState(null);

  const handleWalletConnect = (address) => {
    localStorage.setItem('walletAddress', address);
  };

  const handleWalletDisconnect = () => {
    setWalletAddress(null);
    localStorage.removeItem('walletAddress');
  };

  return (
    <>
      <BrowserRouter>
        <NavBar
          walletAddress={walletAddress}
          setWalletAddress={setWalletAddress}
          onWalletConnect={handleWalletConnect}
          onWalletDisconnect={handleWalletDisconnect}
        />
        <Loading />
        <Partners />
        <Properties walletAddress={walletAddress} />
        <AboutUs />
        <Developers />
        <Join />
        <Subscribe />
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;