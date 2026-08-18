import {
  About,
  AIEngineering,
  Contact,
  Footer,
  Hero,
  Industries,
  Navbar,
  Process,
  Services,
  Tech,
  Team,
  Works,
} from "./components";

const App = () => {
  return (
    <div className='relative z-0 bg-primary'>
      <Navbar />
      <Hero />
      <About />
      <AIEngineering />
      <Services />
      <Industries />
      <Tech />
      <Works />
      <Process />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
