
import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';
import { WORLD_DATA_URL, COLORS, OCEANS_COLOR, GLOBE_GRATICULE_COLOR, HISTORICAL_PLACES } from '../constants';
import { HistoricalPlace } from '../types';

interface GlobeProps {
  onCountryClick: (countryName: string) => void;
  onPlaceClick: (place: HistoricalPlace) => void;
  selectedCountry: string | null;
  selectedPlaceId: string | null;
}

const Globe: React.FC<GlobeProps> = ({ onCountryClick, onPlaceClick, selectedCountry, selectedPlaceId }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [world, setWorld] = useState<any>(null);
  const [hoverInfo, setHoverInfo] = useState<{ name: string, x: number, y: number } | null>(null);
  const rotationRef = useRef<[number, number, number]>([0, -15, 0]);
  const isDragging = useRef(false);
  const lastMousePos = useRef<[number, number] | null>(null);

  useEffect(() => {
    d3.json(WORLD_DATA_URL).then((data: any) => {
      setWorld(topojson.feature(data, data.objects.countries));
    });
  }, []);

  useEffect(() => {
    if (!world || !svgRef.current) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const initialScale = Math.min(width, height) * 0.4;

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height);

    svg.selectAll('*').remove();

    const projection = d3.geoOrthographic()
      .scale(initialScale)
      .translate([width / 2, height / 2])
      .rotate(rotationRef.current)
      .clipAngle(90);

    const path = d3.geoPath().projection(projection);

    // Definitions for image patterns
    const defs = svg.append('defs');
    
    HISTORICAL_PLACES.forEach(place => {
      defs.append('pattern')
        .attr('id', `img-${place.id}`)
        .attr('patternUnits', 'objectBoundingBox')
        .attr('width', 1)
        .attr('height', 1)
        .append('image')
        .attr('xlink:href', place.thumbnailUrl)
        .attr('width', 40)
        .attr('height', 40)
        .attr('preserveAspectRatio', 'xMidYMid slice');
    });

    // Glow Effect
    const filter = defs.append('filter').attr('id', 'glow');
    filter.append('feGaussianBlur').attr('stdDeviation', '10').attr('result', 'blur');
    filter.append('feComposite').attr('in', 'SourceGraphic').attr('in2', 'blur').attr('operator', 'over');

    // Ocean / Atmosphere
    svg.append('circle')
      .attr('cx', width / 2)
      .attr('cy', height / 2)
      .attr('r', projection.scale())
      .attr('fill', OCEANS_COLOR)
      .attr('filter', 'url(#glow)');

    // Graticule
    const graticule = d3.geoGraticule();
    svg.append('path')
      .datum(graticule())
      .attr('class', 'graticule')
      .attr('d', path as any)
      .attr('fill', 'none')
      .attr('stroke', GLOBE_GRATICULE_COLOR)
      .attr('stroke-width', 0.5);

    // Countries
    const countryGroup = svg.append('g');
    countryGroup.selectAll('.country')
      .data(world.features)
      .enter()
      .append('path')
      .attr('class', 'country')
      .attr('d', path as any)
      .attr('fill', (d: any, i: number) => {
        if (d.properties.name === selectedCountry) return '#ffffff';
        return COLORS[i % COLORS.length];
      })
      .attr('stroke', '#1e293b')
      .attr('stroke-width', 0.5)
      .style('cursor', 'pointer')
      .on('mousemove', function(event, d: any) {
        d3.select(this).attr('opacity', 0.7);
        setHoverInfo({
          name: d.properties.name,
          x: event.clientX,
          y: event.clientY
        });
      })
      .on('mouseleave', function() {
        d3.select(this).attr('opacity', 1);
        setHoverInfo(null);
      })
      .on('click', (event, d: any) => {
        event.stopPropagation();
        onCountryClick(d.properties.name);
      });

    // Historical Places Markers (Images)
    const placeGroup = svg.append('g').attr('class', 'places');
    
    const updateMarkers = () => {
      const markers = placeGroup.selectAll('.place-marker')
        .data(HISTORICAL_PLACES, (d: any) => d.id);

      const markersEnter = markers.enter()
        .append('g')
        .attr('class', 'place-marker')
        .style('cursor', 'pointer')
        .on('click', (event, d) => {
          event.stopPropagation();
          onPlaceClick(d);
        })
        .on('mouseenter', (event, d) => {
           setHoverInfo({
            name: d.name,
            x: event.clientX,
            y: event.clientY
          });
        })
        .on('mouseleave', () => setHoverInfo(null));

      // Marker Background Ring
      markersEnter.append('circle')
        .attr('r', 18)
        .attr('fill', 'white')
        .attr('stroke', '#fbbf24')
        .attr('stroke-width', 2);

      // Marker Image
      markersEnter.append('circle')
        .attr('r', 16)
        .attr('fill', (d: any) => `url(#img-${d.id})`);

      const allMarkers = markersEnter.merge(markers as any);

      allMarkers.each(function(d) {
        const coords = projection(d.coordinates);
        const g = d3.select(this);
        
        // Accurate visibility check based on projection's current rotation
        const r = projection.rotate();
        const distance = d3.geoDistance(d.coordinates, [-r[0], -r[1]]);
        const isVisible = distance < Math.PI / 2;

        if (coords && isVisible) {
          const scale = d.id === selectedPlaceId ? 1.5 : 1;
          g.style('display', 'block')
           .attr('transform', `translate(${coords[0]}, ${coords[1]}) scale(${scale})`);
        } else {
          g.style('display', 'none');
        }
      });
    };

    updateMarkers();

    // Interaction handling
    const handleMouseDown = (event: MouseEvent) => {
      isDragging.current = true;
      lastMousePos.current = [event.clientX, event.clientY];
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!isDragging.current || !lastMousePos.current) return;

      const dx = event.clientX - lastMousePos.current[0];
      const dy = event.clientY - lastMousePos.current[1];

      const r = projection.rotate();
      rotationRef.current = [r[0] + dx * 0.25, r[1] - dy * 0.25, r[2]];
      projection.rotate(rotationRef.current);
      
      svg.selectAll('path.country').attr('d', path as any);
      svg.selectAll('path.graticule').attr('d', path as any);
      updateMarkers();
      
      lastMousePos.current = [event.clientX, event.clientY];
    };

    const handleMouseUp = () => {
      isDragging.current = false;
      lastMousePos.current = null;
    };

    let timer: d3.Timer;
    if (!isDragging.current) {
      timer = d3.timer(() => {
        if (isDragging.current) return;
        const r = projection.rotate();
        rotationRef.current = [r[0] + 0.1, r[1], r[2]];
        projection.rotate(rotationRef.current);
        svg.selectAll('path.country').attr('d', path as any);
        svg.selectAll('path.graticule').attr('d', path as any);
        updateMarkers();
      });
    }

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      if (timer) timer.stop();
    };
  }, [world, selectedCountry, selectedPlaceId, onCountryClick, onPlaceClick]);

  return (
    <div className="w-full h-full relative overflow-hidden flex items-center justify-center">
      <svg ref={svgRef} className="globe-container" />
      
      {/* Dynamic Tooltip */}
      {hoverInfo && (
        <div 
          className="fixed z-50 pointer-events-none transition-transform duration-75 ease-out"
          style={{ 
            left: hoverInfo.x, 
            top: hoverInfo.y - 40,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="bg-white px-4 py-2 rounded-2xl shadow-xl border-2 border-blue-400 text-slate-800 font-bold text-lg flex items-center gap-2 animate-in fade-in zoom-in duration-200">
            <span className="text-xl">📍</span>
            {hoverInfo.name}
          </div>
          {/* Tooltip Arrow */}
          <div className="w-4 h-4 bg-white border-r-2 border-b-2 border-blue-400 rotate-45 mx-auto -mt-2 shadow-xl"></div>
        </div>
      )}

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/50 text-sm select-none pointer-events-none flex flex-col items-center gap-1 text-center px-4">
        <span className="flex items-center gap-2">Drag to rotate • Move over countries to see their names! 🌍</span>
      </div>
    </div>
  );
};

export default Globe;
