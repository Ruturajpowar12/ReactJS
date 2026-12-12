import React from "react";

function ImageComponent(props) {
  return (
    <img
      src={props.url}
      alt="Technology"
      style={{
        width: "200px",
        height: "140px",
        objectFit: "cover",
        borderRadius: "10px",
        border: "2px solid #cbd5e1",
      }}
    />
  );
}

export default ImageComponent;
