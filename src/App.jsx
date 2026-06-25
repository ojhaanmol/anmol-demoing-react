import CompStatefull from "./components/statefull";
import CompStateless from "./components/stateless";

const App= ()=> <>
  Hii

  <CompStatefull/>
  { new CompStatefull().render() }

  <CompStateless/>
  { CompStateless() }

</>


export default App;
