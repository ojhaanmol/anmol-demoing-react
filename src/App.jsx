import CompStatefull from "./components/statefull";
import CompStateless from "./components/stateless";

const App= ()=> <>
  <a href="https://github.com/ojhaanmol/anmol-demoing-react">code</a>

  <CompStatefull/>
  { new CompStatefull().render() }

  <CompStateless/>
  { CompStateless() }

</>


export default App;
