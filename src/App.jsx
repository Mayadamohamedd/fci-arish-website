import { Routes, Route } from "react-router-dom";

/* ====== Website Components ====== */
import Navbar from "./components/Navbar";
import Hero from "./components/hero";
import About from "./components/About";
import Highlights from "./components/Highlights";
import Academic from "./components/Academic";
import Footer from "./components/Footer";

/* ====== Admin Components ====== */
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/pages/Dashboard";
import Students from "./admin/pages/Students";
import Professors from "./admin/pages/Professors";
import Departments from "./admin/pages/Departments";
import Courses from "./admin/pages/Courses";
import News from "./admin/pages/News";
import Schedules from "./admin/pages/Schedules";
import Settings from "./admin/pages/Settings";

import "./index.css";

/* ====== Website Home Page ====== */
function WebsiteHome() {
  const sectionStyle = {
    paddingTop: "100px",
    minHeight: "100vh",
  };

  return (
    <>
      <Navbar />

      <section id="home" style={sectionStyle}>
        <Hero />
      </section>

      <section id="about" style={sectionStyle}>
        <About />
      </section>

      <section id="departments" style={sectionStyle}>
        <Highlights />
      </section>

      <section id="programs" style={sectionStyle}>
        <Academic />
      </section>

      <section id="news" style={sectionStyle}>
        <h2 style={{ marginBottom: "10px" }}>What’s New?</h2>
        <p style={{ marginBottom: "30px", color: "gray" }}>
          Discover recent highlights, important notices, and faculty achievements.
        </p>

        <div className="news-grid">
          <div className="news-card">
            <img
              src="https://images.unsplash.com/photo-1556761175-4b46a572b786"
              className="news-img"
            />
            <h3>First Graduating Class of FCI Arish</h3>
            <span className="date">August 7, 2025</span>
            <p>
              Arish University celebrated the graduation of the first class of the
              Faculty of Computers and Information.
            </p>
            <button className="news-btn">Read More</button>
          </div>

          <div className="news-card">
            <img
              src="https://images.weserv.nl/?url=images.unsplash.com/photo-1581092160624-7f7c39c17c37"
              className="news-img"
            />
            <h3>Regional Conference – Tamkeen Initiative</h3>
            <span className="date">October 29, 2025</span>
            <p>
              A regional awareness conference within the presidential “Tamkeen”
              Initiative.
            </p>
            <button className="news-btn">Read More</button>
          </div>

          <div className="news-card">
            <img
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0"
              className="news-img"
            />
            <h3>Admission Opportunities in CS & AI</h3>
            <span className="date">August 6, 2025</span>
            <p>
              New admission openings for Computer Science and AI programs.
            </p>
            <button className="news-btn">Read More</button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

/* ====== App Routes ====== */
function App() {
  return (
    <Routes>
      {/* Website */}
      <Route path="/" element={<WebsiteHome />} />

      {/* Admin */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="students" element={<Students />} />
        <Route path="professors" element={<Professors />} />
        <Route path="departments" element={<Departments />} />
        <Route path="courses" element={<Courses />} />
        <Route path="news" element={<News />} />
        <Route path="schedules" element={<Schedules />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;



