export default (props) => <>
    <h1>Child Component</h1>


    <button onClick={() => props.state.setName("Anmol")}>
        Change Name
    </button>

    <p>{props.state.name}</p>

</>