import React, { useEffect, useRef, useState } from "react";

export default function FadeInSection({ children, delay }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`fade-in-section${visible ? " is-visible" : ""}`}
      style={{ transitionDelay: delay }}
    >
      {children}
    </div>
  );
}
