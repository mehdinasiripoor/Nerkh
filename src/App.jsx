// Import React hooks for state management and side effects
import { useState, useEffect } from "react";
// Import axios library for making HTTP requests
import axios from "axios";
import "./App.css";
import logo from "./assets/nasir_gold.webp";
import instagram_logo from "./assets/instagram.png";
import whatsapp_logo from "./assets/whatsapp.png";
import telegram_logo from "./assets/telegram.png";

// Main application component
function App() {
  // State for storing API response data
  const [data, setData] = useState([]);
  // State for tracking loading status
  const [loading, setLoading] = useState(true);
  // State for storing any error messages
  const [error, setError] = useState(null);

  // Effect hook that runs after component mounts
  useEffect(() => {
    getData();
    const myInterval = setInterval(() => {
      getData();
    }, 30000);
    return () => clearInterval(myInterval);
  }, []);

  const CardView = ({ title, value }) => {
    return (
      <div className="Card">
        <div className="CardTop">{title}</div>
        <div className="CardBot">{value}</div>
      </div>
    );
  };

  const getData = () => {
    axios
      .get(
        "/api/banner/?rnd=LfAnOs3rAA&ids=1001,&is-mobile=0&android=0&ios=0&rnd=1263&h=900&w=1440",
        {
          timeout: 40000, // Setting timeout to 40 seconds
          mode: "cors", // Using CORS mode for cross-origin requests
          withCredentials: true, // ارسال کوکی‌ها با درخواست
          headers: {
            "Access-Control-Allow-Origin": "*", // Allow any origin
            "Content-Type": "application/json", // Setting content type
            "Cache-Control": "no-cache", // Preventing caching
            Pragma: "no-cache", // Additional cache prevention
            Expires: "0", // Setting expiration for cache
            "User-Agent": navigator.userAgent, // Using browser's user agent
            Accept: "application/json, text/plain, */*", // Acceptable response formats
            "Accept-Language": "fa,en-US;q=0.9,en;q=0.8", // Language preferences
            Referer: window.location.href, // Setting referer to current URL
            Origin: window.location.origin, // Setting origin to current origin
          },
        }
      )
      .then((response) => {
        // Logging response data to debug console
        console.log("response: ", response.data);
        // Update state with response data
        setData(() => response.data.price);
        // Set loading state to false after successful request
        setLoading(false);
      })
      .catch((error) => {
        // Log error to console
        console.error("Error fetching data:", error);
        // Set error message in Persian
        setError("مشکلی در دریافت داده‌ها بوجود آمده است.");
        // Set loading state to false after failed request
        setLoading(false);
      });
  };
  const cal_buy_price = (str) => {
    const val = Number(str.replaceAll(",", ""));
    const buy = Math.floor((val * 730) / 750);
    return buy.toLocaleString("EN-US");
  };

  // Conditional rendering based on loading state
  if (loading) {
    return (
      <div className="Main">
        <p>{"در حال بارگذاری..."}</p>
      </div>
    );
  }

  // Conditional rendering based on error state
  if (error) {
    return <div>{error}</div>; // Show error message
  }

  // Main component render
  return (
    <div className="Main">
      <div className="Header">
        <h1>{"گالری طلای نصیری"}</h1>
        <img className="Logo Logo1" src={logo} />
        <img className="Logo Logo2" src={logo} />
      </div>
      <div className="CardContainer">
        <CardView title={"هر گرم طلای ۱۸ عیار"} value={data?.geram18} />
        <CardView title={"هر گرم طلای ۲۴ عیار"} value={data?.geram24} />
        <CardView title={"خرید طلا"} value={cal_buy_price(data?.geram18)} />
        <CardView title={"انس"} value={data?.ounce} />
        <CardView title={"سکه امامی"} value={data?.sekkejad} />
        <CardView title={"سکه نیم"} value={data?.sekkenim} />
        <CardView title={"سکه ربع"} value={data?.sekkerob} />
        <CardView title={"پارسیان گرمی"} value={data?.parsian1} />
        <CardView title={"حباب سکه"} value={data?.hobab} />
        <CardView title={"بیت کوین"} value={data?.BTC_USDT} />
        <CardView title={"دلار"} value={data?.usd} />
        <CardView title={"یورو"} value={data?.eur} />
      </div>
      <div className="Footer">
        <div className="SocialBox">
          <img className="SocialLogo" src={instagram_logo} />
          <p>{"Nassir_Gold"}</p>
        </div>

        <div className="SocialBox">
          <img className="SocialLogo" src={telegram_logo} />
          <p>{"09169847256"}</p>
        </div>
        <div className="SocialBox">
          <img className="SocialLogo" src={whatsapp_logo} />
          <p>{"09169847256"}</p>
        </div>
      </div>
    </div>
  );
}

// Export App component as default export
export default App;
