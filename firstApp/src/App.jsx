import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import HomeClasss from "./ClassComponenets/HomeClass";
import AboutClass from "./ClassComponenets/AboutClass";
import ContactClass from "./ClassComponenets/ContactClass";
import Greetings from "./Greetings";

//functional component

function App() {
  let name = "Parvathy";
  let age = 24;
  return (
    <div>
      <h1>Hello everyone welcome to react</h1>
      <h5>Thank you for today</h5>
      <Home />
      <HomeClasss />
      <About />
      <AboutClass />
      <Contact />
      <ContactClass />
      <Greetings fn={name} age ={age} />
    </div>
  );
}

export default App;