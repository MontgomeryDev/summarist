export default function Skeleton({
  width = "100%",
  height = "20px",
  borderRadius = "4px",
}) {
  return (
    <div
      className="skeleton"
      aria-hidden="true"
      style={{
        width,
        height,
        borderRadius,
      }}
    />
  );
}