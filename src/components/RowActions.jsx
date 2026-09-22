import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MoreVertical } from "lucide-react";
const logs = console;
export default function RowActions({
  items,
  label = "Row actions",
  disabled = false,
}) {
  const [position, setPosition] = useState(null),
    button = useRef(null),
    panel = useRef(null);
  useEffect(() => {
    if (!position) return;
    panel.current?.querySelector("button:not(:disabled)")?.focus();
    const close = (e) => {
      if (
        !panel.current?.contains(e.target) &&
        !button.current?.contains(e.target)
      )
        setPosition(null);
    };
    const key = (e) => {
      if (e.key === "Escape") {
        setPosition(null);
        button.current?.focus();
      }
    };
    const scroll = () => setPosition(null);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", key);
    window.addEventListener("resize", scroll);
    window.addEventListener("scroll", scroll, true);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", key);
      window.removeEventListener("resize", scroll);
      window.removeEventListener("scroll", scroll, true);
    };
  }, [position]);
  const toggle = () => {
    if (position) {
      setPosition(null);
      return;
    }
    const box = button.current.getBoundingClientRect();
    const height = items.length * 42 + 12;
    setPosition({
      left: Math.max(8, Math.min(box.right - 190, window.innerWidth - 198)),
      top:
        box.bottom + height > window.innerHeight
          ? Math.max(8, box.top - height)
          : box.bottom + 4,
    });
    logs.info("Opened row actions");
  };
  return (
    <>
      <button
        ref={button}
        type="button"
        className="icon-btn"
        aria-label={label}
        aria-expanded={!!position}
        aria-haspopup="true"
        disabled={disabled}
        onClick={toggle}
      >
        <MoreVertical size={18} />
      </button>
      {position &&
        createPortal(
          <div ref={panel} className="row-actions-popup" style={position}>
            {items.map((item) => (
              <button
                type="button"
                key={item.label}
                disabled={item.disabled}
                className={item.danger ? "danger-action" : ""}
                onClick={async () => {
                  setPosition(null);
                  button.current?.focus();
                  try {
                    logs.info("Selected row action", { action: item.label });
                    await item.onClick();
                  } catch (error) {
                    logs.error("Row action failed", { message: error.message });
                  }
                }}
              >         
                {item.label}
              </button>
            ))}
          </div>,
          document.body,
        )}
    </>
  );
}
