import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Student from "./components/Student";

import Education from "./pages/Education";
import Hobby from "./pages/Hobby";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      <Header />

      <div className="container mt-4">
        <Routes>
    
          <Route
            path="/"
            element={
              <Student
                name="Kanokpol Dachudomphan"
                nickname="Pong"
                id="6802041510074"
                ig="ppkxnq._"
              />
            }
          />

          
          <Route path="/education" element={<Education />} />
          <Route path="/hobby" element={<Hobby />} />

          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
    </Router>
  );
}

export default App;
