import { ColorRing } from "react-loader-spinner";

function Loader() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        width: "100%",
        minHeight: "1000px",
        paddingTop: "100px",
      }}
    >
      <ColorRing
        visible={true}
        height="130"
        width="130"
        ariaLabel="color-ring-loading"
        wrapperClass="color-ring-wrapper"
        colors={["#e15b64", "#f47e60", "#f8b26a", "#abbd81", "#78d3fdff"]}
      />
    </div>
  );
}

export default Loader;
