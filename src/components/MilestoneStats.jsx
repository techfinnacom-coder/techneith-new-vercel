import { useEffect, useRef, useState } from 'react';

export default function MilestoneStats({ milestones }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {milestones.map((m, i) => (
        <div
          key={m.label}
          className={`bg-white shadow-lg rounded-xl py-10 flex flex-col items-center justify-center gap-3 transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: `${i * 100}ms` }}
        >
          <img src={`/images/milestone-${i + 1}.png`} alt={m.label} className="w-12 h-12" />
          <span className="text-2xl font-bold text-brand-navy">{m.value}</span>
          <span className="text-sm text-gray-600 font-medium uppercase tracking-wide text-center px-2">{m.label}</span>
        </div>
      ))}
    </div>
  );
}
