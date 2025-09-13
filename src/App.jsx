import { BrowserRouter, Routes, Route } from "react-router-dom";
import Overview from "./Components/Overview/Overview";
import Navbar from "./Components/Navbar";
import Car from "./Components/Cars/Car";
import User from "./Components/User/User";
import Sales from "./Components/Sales/Sales";
import Order from "./Components/Order/Order";
import Blogs from "./Components/Blogs/Blogs";

// 👇 import LanguageProvider
import { LanguageProvider } from "./Components/LanguageContext";

function App() {
  return (
    // 👇 Wrap the whole app with LanguageProvider
    <LanguageProvider>
      <BrowserRouter>
        <div className="flex">
          <div>
            <Navbar />
          </div>

          <div className="w-full md:w-[80%] lg:w-[80%]">
            <Routes>
              <Route path="/overview" element={<Overview />} />
              <Route path="/cars" element={<Car />} />
              <Route path="/users" element={<User />} />
              <Route path="/sales" element={<Sales />} />
              <Route path="/orders" element={<Order />} />
              <Route path="/blogs" element={<Blogs />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
