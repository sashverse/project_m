import React from "react";
import ReactDOM from "react-dom";

const modalRoot = document.getElementById("portal") as HTMLElement;

const CssModal = ({ show, setShow }: any) => {
  if (!show) return null;

  return ReactDOM.createPortal(
    <div style={overlay}>
      <div style={modal}>
        <button style={closeBtn} onClick={() => setShow(false)}>
          ✕
        </button>

        <h1>Welcome</h1>
      </div>
    </div>,
    modalRoot
  );
};

export default CssModal;

const overlay: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  height: "100vh",
  width: "100vw",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modal: React.CSSProperties = {
  background: "#fff",
  padding: "30px",
  borderRadius: "8px",
  minWidth: "400px",
  position: "relative",
};

const closeBtn: React.CSSProperties = {
  position: "absolute",
  top: "10px",
  right: "10px",
  border: "none",
  background: "transparent",
  fontSize: "18px",
  cursor: "pointer",
};