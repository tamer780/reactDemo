export default function Btn({ label, isActive, ...props }) {
  return (
    <button {...props} className={isActive ? "active" : undefined}>
      {label}
    </button>
  );
}
