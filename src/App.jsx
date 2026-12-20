import "./App.css";
import Header from "./components/Header";
import AboutNew from "./components/AboutNew";
import Skills from "./components/Skills";
import Likes from "./components/Likes";
import Projects from "./components/Projects";
import GitHubSummary from "./components/GithubSummary";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Header />

      <main>
        {/* About section */}
        <AboutNew />

        {/* Skills section */}
        <Skills />

        {/* Likes section */}
        <Likes />

        {/* Projects section */}
        <Projects />

        {/* GitHub Summary section */}
        <GitHubSummary />

        {/* Education section */}
        <Education />

        {/* Contact section */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
