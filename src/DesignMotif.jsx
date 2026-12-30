import "./DesignMotif.css";

export default function DesignMotif({
  name = "flower",
  width = 180,
  opacity = 0.8,
  rotate = 0,
  animated = true,
  className = "",
}) {
  const filename = name === "rose" ? "flower" : name;

  return (
    <img
      src={`${import.meta.env.BASE_URL}images/design/${filename}.png`}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`design-motif ${
        animated ? "design-motif-animated" : ""
      } ${className}`}
      style={{
        width,
        opacity,
        "--motif-rotation": `${rotate}deg`,
      }}
    />
  );
}