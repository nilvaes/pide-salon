import { useEffect, useRef, useState } from 'react';

const MAP_SRC =
  'https://www.google.com/maps?q=Frankfurter%20Str.%2055%2C%2051065%20K%C3%B6ln&z=16&output=embed';

/**
 * Google Maps embed that always fills its container.
 *
 * The embedded map measures its size only once, when it loads. If the box changes
 * size afterwards (phone rotation, responsive layout switch, loaded in a hidden tab),
 * the map would stay drawn in the top-left corner only. So we remount the iframe
 * whenever the container size really changes.
 */
export function GoogleMap({ title }: { title: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    let last = { w: box.clientWidth, h: box.clientHeight };
    let timer: number | undefined;

    const observer = new ResizeObserver(() => {
      const w = box.clientWidth;
      const h = box.clientHeight;
      // ignore tiny changes (scrollbars, sub-pixel rounding)
      if (Math.abs(w - last.w) < 8 && Math.abs(h - last.h) < 8) return;
      last = { w, h };
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setReloadKey((k) => k + 1), 250);
    });

    observer.observe(box);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={boxRef} className="relative h-full w-full">
      <iframe
        key={reloadKey}
        title={title}
        src={MAP_SRC}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 block h-full w-full border-0"
      />
    </div>
  );
}
