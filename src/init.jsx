import { createRoot,
    // hydrateRoot 
} from "react-dom/client";

const root= createRoot( document.getElementById("root") )

console.log(root)



// root.render(
//     <>Hii</>
// );

// setTimeout(
//     ()=>{
//         root.unmount();
//     },
//     3000
// )