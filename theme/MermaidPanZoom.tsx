import { useEffect } from 'react';
import svgPanZoom from 'svg-pan-zoom';

export default function MermaidPanZoom() {
  useEffect(() => {
    const instances = new Map<SVGSVGElement, SvgPanZoom.Instance>();

    const attachToSvg = (svg: SVGSVGElement) => {
      if (instances.has(svg)) return;

      // Make sure the SVG has actually rendered with non-zero dimensions
      const rect = svg.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      // Give svg-pan-zoom a bounded viewport box
      svg.style.width = '100%';
      svg.style.maxWidth = '100%';
      svg.style.height = `${Math.max(rect.height, 360)}px`;
      svg.style.border = '1px solid var(--rp-c-divider-light, #e2e8f0)';
      svg.style.borderRadius = '8px';
      svg.style.cursor = 'grab';

      // Allow text selection inside nodes & edge labels without triggering diagram panning
      const labels = svg.querySelectorAll<HTMLElement>(
        '.nodeLabel, .edgeLabel, foreignObject div, foreignObject span, foreignObject p'
      );
      labels.forEach((el) => {
        el.style.userSelect = 'text';
        el.style.webkitUserSelect = 'text';
        el.style.cursor = 'text';
        el.addEventListener('mousedown', (e) => {
          e.stopPropagation();
        });
      });

      try {
        const instance = svgPanZoom(svg, {
          zoomEnabled: true,
          panEnabled: true,
          controlIconsEnabled: true,
          fit: true,
          center: true,
          minZoom: 0.5,
          maxZoom: 8,
          mouseWheelZoomEnabled: false,
        });
        instances.set(svg, instance);
      } catch (err) {
        console.warn('svg-pan-zoom skipped an SVG:', err);
      }
    };

    const scanDiagrams = () => {
      const svgs = document.querySelectorAll<SVGSVGElement>(
        'svg.flowchart, svg[id^="mermaid"], .mermaid svg, [class*="mermaid"] svg'
      );
      svgs.forEach(attachToSvg);
    };

    scanDiagrams();
    const observer = new MutationObserver(() => {
      scanDiagrams();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      instances.forEach((inst) => { inst.destroy() });
      instances.clear();
    };
  }, []);

  return null;
}
