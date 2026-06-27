import CompStatefull from "./components/statefull";
import CompStateless from "./components/stateless";

import ParentProp from "./props/parent";

import CountController from "./hooks/counting";

const App= ()=> <>
  <a href="https://github.com/ojhaanmol/anmol-demoing-react">code</a>

  <CompStatefull/>
  { new CompStatefull().render() }

  <CompStateless/>
  { CompStateless() }

  <h1> PROP EXP </h1>
  <ParentProp />

  <CountController />

</>


export default App;
