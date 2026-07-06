import React, {useState} from "react";

export default function TrafficSignal() {

    const [pedestrianState, setPedestrianState] = useState({
        from: "left"
    });

    return <div>
        <Signal />
        <Ajji />
    </div>;
    
}

function Ajji(){
    return <div
        style={{
            position: "absolute",
            // left: walkingRight ? "620px" : "20px",
        //     top: 25,
        //     fontSize: 60,
        //     transition: "left 3s linear",
        //     transform: walkingRight
        //         ? "scaleX(1)"
        //         : "scaleX(-1)",
        }}
    >
        👵
    </div>
}

function Signal({signalPedesterian}) {

    const defaultState = {
        ready: false,
        set: false,
        go: false
    };

    const [state, setState] = React.useState({
        ready: true,
        set: false,
        go: false
    });

    function activateReady() {
        setState(() => ({ ...defaultState, ready: true }));
    }

    function activateSet() {
        setState(() => ({ ...defaultState, set: true }));
    }

    function activateGo() {
        setState(() => ({ ...defaultState, go: true }));
    }

    return <div 
        style={{
            width: "120px",
            padding: "16px",
            backgroundColor: "#2c2c2c",
            borderRadius: "20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
            border: "4px solid #111",
            boxShadow:
                "0 8px 20px rgba(0,0,0,0.4), inset 0 2px 4px rgba(255,255,255,0.1)",
        }}
    >
        <Ready activated={state.ready} activation={activateReady} />
        <Set activated={state.set} activation={activateSet} />
        <Go activated={state.go} activation={activateGo} />
    </div>

}

function Ready({ activated = false, activation }) {
    return <Light
        color={activated ? "red" : "black"}
        activation={activation}
    />;
}

function Set({ activated = false, activation }) {
    return <Light
        color={activated ? "yellow" : "black"}
        activation={activation}
    />;
}

function Go({ activated = false, activation }) {
    return <Light
        color={activated ? "green" : "black"}
        activation={activation}
    />;
}

function Light({color="black",activation}) {
    return <div 
        style={{
            backgroundColor: color,
            width: 100,
            height: 100,
            borderRadius: 50,
        }}
        onClick={activation}
    />;
}
