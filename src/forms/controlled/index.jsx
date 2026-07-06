import { useState } from "react";

export default function App() {
  const [formData, updateFormData] = useState({});
  const [showPopup, setShowPopup] = useState(false);

  const themes= {

    dark: {
      message: "light",
      style: {
        color: "white",
        backgroundColor: "black"
      }
    },

    light: {
      message: "dark",
      style: {
        color: "black",
        backgroundColor: "white"
      }
    }

  }

  function selectTheme( theme ){

    if( !themes[ theme ] )
      theme= 'light';

    toggelTheme( themes[ theme ] );

  }

  const [ theme, toggelTheme ] = useState( themes.light );

  const formUpdate = (e) => {
    const { name, value, type, files, checked } = e.target;

    updateFormData((lastForm) => ({
      ...lastForm,
      [name]:
        type === "file"
          ? files[0]?.name
          : type === "radio"
          ? checked
          : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setShowPopup( true );
  };

  return (
    <>
    <button style={{...theme.style}} onClick={(e)=>{ selectTheme( theme.message ) }} >{ theme.message }</button>

    <form onSubmit={handleSubmit} style={{...theme.style}}>
      <div>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          onChange={formUpdate}
        />
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          onChange={formUpdate}
        />
      </div>

      <div>
        <label htmlFor="color">Color</label>
        <input
          type="color"
          id="color"
          name="color"
          onChange={formUpdate}
        />
      </div>

      <div>
        <label htmlFor="date">Date</label>
        <input
          type="date"
          id="date"
          name="date"
          onChange={formUpdate}
        />
      </div>

      <div>
        <label htmlFor="datetime-local">Date & Time</label>
        <input
          type="datetime-local"
          id="datetime-local"
          name="datetime-local"
          onChange={formUpdate}
        />
      </div>

      <div>
        <label htmlFor="file">File</label>
        <input
          type="file"
          id="file"
          name="file"
          onChange={formUpdate}
        />
      </div>

      <div>
        <input
          type="hidden"
          id="hidden"
          name="hidden"
          value="Hidden Value"
          onChange={formUpdate}
        />
      </div>

      <div>
        <label htmlFor="radio">Radio</label>
        <input
          type="radio"
          id="radio"
          name="radio"
          onChange={formUpdate}
        />
      </div>

      <div>
        <label htmlFor="search">Search</label>
        <input
          type="search"
          id="search"
          name="search"
          onChange={formUpdate}
        />
      </div>

      <br />

      <button type="submit">Submit</button>
    </form>
    <Popup
      isOpen={false}
      data={formData}
      onClose={()=>{setShowPopup(false)}}
    />
    </>
  );
}

const overlayStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalStyle = {
  background: "#fff",
  padding: "25px",
  borderRadius: "10px",
  minWidth: "350px",
  maxWidth: "500px",
};

function Popup({ isOpen, data, onClose }) {
  if (!isOpen) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2>Submitted Data</h2>

        <div style={{ margin: "20px 0" }}>
          {Object.entries(data).map(([key, value]) => (
            <p key={key}>
              <strong>{key}:</strong> {String(value)}
            </p>
          ))}
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button type="button" onClick={() => {}}>
            Submit
          </button>

          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}