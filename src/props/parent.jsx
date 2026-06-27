import ChildComponent from "./child";

const state= {
    name: "Anmol Kumar Ojha",
    setname: (name) => {   
        this.name = name;
    }
}

export default () => <>
    <h1>Parent Component</h1>
    <ChildComponent state={state} />
</>