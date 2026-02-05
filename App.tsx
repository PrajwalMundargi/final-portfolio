
import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, ChevronDown, ExternalLink, Menu, X, FileText } from 'lucide-react';
import * as THREE from 'three';
import { SKILLS, PROJECTS, ACHIEVEMENTS } from './constants';

const RESUME_LINK = "https://drive.google.com/file/d/1Q_VTEgLxLeoawFzMYPL9cvI6MFOpN1t3/view?usp=drivesdk";

// Custom X logo component to replace Twitter
const XIcon = ({ size = 20, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.933zm-1.292 19.49h2.039L6.486 3.24H4.298l13.311 17.403z" />
  </svg>
);

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({});
  const [videoLoaded, setVideoLoaded] = useState<Record<string, boolean>>({});
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  
  const mouseCoords = useRef({ x: 0, y: 0 });
  const circlePos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const normalizedMouse = useRef({ x: 0, y: 0 });

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of the navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseCoords.current = { x: e.clientX, y: e.clientY };
      normalizedMouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      normalizedMouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target;
      if (target instanceof Element && target.closest('.hoverable, a, button')) {
        cursorRef.current?.classList.add('scale-150', 'bg-hacker/10', 'border-hacker');
      }
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const target = e.target;
      if (target instanceof Element && target.closest('.hoverable, a, button')) {
        cursorRef.current?.classList.remove('scale-150', 'bg-hacker/10', 'border-hacker');
      }
    };

    let animationFrameId: number;
    const updateCursor = () => {
      circlePos.current.x += (mouseCoords.current.x - circlePos.current.x) * 0.15;
      circlePos.current.y += (mouseCoords.current.y - circlePos.current.y) * 0.15;
      
      dotPos.current.x += (mouseCoords.current.x - dotPos.current.x) * 0.45;
      dotPos.current.y += (mouseCoords.current.y - dotPos.current.y) * 0.45;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${circlePos.current.x}px, ${circlePos.current.y}px, 0) translate3d(-50%, -50%, 0)`;
      }
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate3d(-50%, -50%, 0)`;
      }

      animationFrameId = requestAnimationFrame(updateCursor);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeave, true);
    updateCursor();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter, true);
      document.removeEventListener('mouseleave', handleMouseLeave, true);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    let animationId: number;
    let particleSystem: THREE.Points;
    let velocities: number[] = [];
    let originalPositions: number[] = [];
    let symbolPositions: number[] = [];
    let contactPositions: number[] = [];
    let targetBurstProgress = 0;
    let currentBurstProgress = 0;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x0a0a0a, 1);

    const getLayoutConfig = () => {
      const isMobile = window.innerWidth < 768;
      return {
        centerX: isMobile ? 0 : 4.8,
        centerY: isMobile ? -0.5 : 0,
        centerZ: -1.5,
        radius: isMobile ? 1.8 : 2.5,
        ambientCount: isMobile ? 1200 : 3000
      };
    };

    let config = getLayoutConfig();

    function generateGlobeParticles() {
      const positions = [];
      const radius = config.radius;
      const totalParticles = window.innerWidth < 768 ? 4000 : 7000;
      
      for (let i = 0; i < totalParticles; i++) {
        const u = Math.random();
        const v = Math.random();
        const theta = 2 * Math.PI * u;
        const phi = Math.acos(2 * v - 1);
        const r = radius * Math.pow(Math.random(), 1/3);

        const x = r * Math.sin(phi) * Math.cos(theta) + config.centerX;
        const y = r * Math.sin(phi) * Math.sin(theta) + config.centerY;
        const z = r * Math.cos(phi) + config.centerZ;
        
        positions.push(x, y, z);
      }
      return new Float32Array(positions);
    }

    function getDevSymbolPoint(index: number, total: number) {
      const part = index / total;
      let tx = 0, ty = 0;
      const scale = 2.0;
      
      if (part < 0.3) {
        const sub = part / 0.3;
        if (sub < 0.5) {
          const t = sub * 2;
          tx = -1.2 + t;
          ty = 1.0 - t;
        } else {
          const t = (sub - 0.5) * 2;
          tx = -0.2 - t;
          ty = 0.0 - t;
        }
        tx -= 1.3;
      } else if (part < 0.7) {
        const sub = (part - 0.3) / 0.4;
        tx = 0.6 - sub * 1.2;
        ty = -1.8 + sub * 3.6;
      } else {
        const sub = (part - 0.7) / 0.3;
        if (sub < 0.5) {
          const t = sub * 2;
          tx = 1.2 - t;
          ty = 1.0 - t;
        } else {
          const t = (sub - 0.5) * 2;
          tx = 0.2 + t;
          ty = 0.0 - t;
        }
        tx += 1.3;
      }

      const strokeWidth = 0.85; 
      const messyJitter = 0.15;  
      
      tx = tx * scale + (Math.random() - 0.5) * strokeWidth + (Math.random() - 0.5) * messyJitter;
      ty = ty * scale + (Math.random() - 0.5) * strokeWidth + (Math.random() - 0.5) * messyJitter;
      
      return { 
        x: tx + config.centerX, 
        y: ty + config.centerY, 
        z: (Math.random() - 0.5) * 0.8 + config.centerZ 
      };
    }

    function getContactShapePoint() {
      const u = Math.random() * 2 - 1;
      const v = Math.random() * 2 - 1;
      const w = Math.random() * 2 - 1;
      const mag = Math.abs(u) + Math.abs(v) + Math.abs(w);
      const scale = 2.6;
      const cx = (u / (mag || 1)) * scale; 
      const cy = (v / (mag || 1)) * scale;
      const cz = (w / (mag || 1)) * scale + config.centerZ;
      return { x: cx, y: cy, z: cz };
    }

    function generateAmbientParticles() {
      const positions = [];
      const colors = [];
      const totalAmbient = config.ambientCount;
      const isMobile = window.innerWidth < 768;
      for (let i = 0; i < totalAmbient; i++) {
        const x = (Math.random() - 0.5) * (isMobile ? 15 : 30);
        const y = (Math.random() - 0.5) * (isMobile ? 20 : 20);
        const z = -3 - Math.random() * 15;
        if (z < -1) {
          positions.push(x, y, z);
          const gV = 0.5 + Math.random() * 0.5;
          if (Math.random() > 0.1) colors.push(0, gV * 0.8, gV * 0.6);
          else { const wV = 0.6 + Math.random() * 0.4; colors.push(wV, wV, wV); }
        }
      }
      return { positions: new Float32Array(positions), colors: new Float32Array(colors) };
    }

    function createParticles() {
      const globePos = generateGlobeParticles();
      const ambientData = generateAmbientParticles();
      const totalPositions = new Float32Array(globePos.length + ambientData.positions.length);
      totalPositions.set(globePos, 0);
      totalPositions.set(ambientData.positions, globePos.length);
      
      originalPositions = Array.from(totalPositions);
      const globeParticleCount = globePos.length / 3;
      const symPos = new Float32Array(totalPositions.length);
      const conPos = new Float32Array(totalPositions.length);

      for (let i = 0; i < globeParticleCount; i++) {
        const pSym = getDevSymbolPoint(i, globeParticleCount);
        symPos[i * 3] = pSym.x; symPos[i * 3 + 1] = pSym.y; symPos[i * 3 + 2] = pSym.z;
        const pCon = getContactShapePoint();
        conPos[i * 3] = pCon.x; conPos[i * 3 + 1] = pCon.y; conPos[i * 3 + 2] = pCon.z;
      }

      for (let i = globeParticleCount * 3; i < totalPositions.length; i++) {
        symPos[i] = totalPositions[i]; conPos[i] = totalPositions[i];
      }

      symbolPositions = Array.from(symPos);
      contactPositions = Array.from(conPos);

      const colors = new Float32Array(totalPositions.length);
      for (let i = 0; i < globeParticleCount * 3; i += 3) {
        colors[i] = 0; colors[i+1] = 0.8; colors[i+2] = 0.5;
      }
      colors.set(ambientData.colors, globePos.length);

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(totalPositions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const material = new THREE.PointsMaterial({ 
        size: window.innerWidth < 768 ? 0.025 : 0.02, 
        vertexColors: true, 
        transparent: true, 
        opacity: 0.8, 
        sizeAttenuation: true 
      });
      particleSystem = new THREE.Points(geometry, material);
      scene.add(particleSystem);
      (particleSystem.userData as any).globeParticleCount = globeParticleCount;
      velocities = new Array(totalPositions.length).fill(0);
    }

    function updateParticles() {
      if (!particleSystem) return;
      currentBurstProgress += (targetBurstProgress - currentBurstProgress) * 0.06;
      const positions = particleSystem.geometry.attributes.position.array as Float32Array;
      const globeParticleCount = (particleSystem.userData as any).globeParticleCount;
      const time = Date.now() * 0.0001;
      const mx = normalizedMouse.current.x * 6;
      const my = normalizedMouse.current.y * 4;

      for (let i = 0; i < positions.length; i += 3) {
        const particleIndex = i / 3;
        const isGlobeParticle = particleIndex < globeParticleCount;
        if (isGlobeParticle) {
          const ox = originalPositions[i], oy = originalPositions[i + 1], oz = originalPositions[i + 2];
          const sx = symbolPositions[i], sy = symbolPositions[i + 1], sz = symbolPositions[i + 2];
          const cx = contactPositions[i], cy = contactPositions[i + 1], cz = contactPositions[i + 2];
          let tx = ox, ty = oy, tz = oz;

          if (currentBurstProgress < 0.35) {
            const t = Math.max(0, Math.min(1, (currentBurstProgress - 0.05) / (0.35 - 0.05)));
            const ease = t * t * (3 - 2 * t);
            tx = ox * (1 - ease) + sx * ease; 
            ty = oy * (1 - ease) + sy * ease; 
            tz = oz * (1 - ease) + sz * ease;
          } else if (currentBurstProgress < 0.70) {
            const t = Math.max(0, Math.min(1, (currentBurstProgress - 0.40) / (0.70 - 0.40)));
            const ease = t * t * (3 - 2 * t);
            
            const relX = ox - config.centerX, relY = oy - config.centerY, relZ = oz - config.centerZ;
            const dist = Math.sqrt(relX * relX + relY * relY + relZ * relZ);
            const theta = Math.atan2(relY, relX), phi = Math.acos(relZ / Math.max(dist, 0.01));
            const tr = config.radius;
            const tox = config.centerX + tr * Math.sin(phi) * Math.cos(theta);
            const toy = config.centerY + tr * Math.sin(phi) * Math.sin(theta);
            const toz = config.centerZ + tr * Math.cos(phi);
            
            tx = sx * (1 - ease) + tox * ease; 
            ty = sy * (1 - ease) + toy * ease; 
            tz = sz * (1 - ease) + toz * ease;
          } else {
            const t = Math.max(0, Math.min(1, (currentBurstProgress - 0.70) / 0.30));
            const ease = t * t * (3 - 2 * t);
            const pulse = 1.0 + Math.sin(Date.now() * 0.003) * 0.15;
            const px = cx * pulse, py = cy * pulse, pz = cz * pulse;
            
            const relX = ox - config.centerX, relY = oy - config.centerY, relZ = oz - config.centerZ;
            const dist = Math.sqrt(relX * relX + relY * relY + relZ * relZ);
            const theta = Math.atan2(relY, relX), phi = Math.acos(relZ / Math.max(dist, 0.01));
            const tr = config.radius;
            const tox = config.centerX + tr * Math.sin(phi) * Math.cos(theta);
            const toy = config.centerY + tr * Math.sin(phi) * Math.sin(theta);
            const toz = config.centerZ + tr * Math.cos(phi);
            
            tx = tox * (1 - ease) + px * ease; 
            ty = toy * (1 - ease) + py * ease; 
            tz = toz * (1 - ease) + pz * ease;
          }

          const dx = positions[i] - mx, dy = positions[i+1] - my;
          const dm = Math.sqrt(dx * dx + dy * dy);
          if (dm < 1.5) {
            const force = (1.5 - dm) * 0.25;
            tx += (dx / dm) * force; ty += (dy / dm) * force;
          }
          velocities[i] += (tx - positions[i]) * 0.08; velocities[i+1] += (ty - positions[i+1]) * 0.08; velocities[i+2] += (tz - positions[i+2]) * 0.08;
          positions[i] += velocities[i]; positions[i+1] += velocities[i+1]; positions[i+2] += velocities[i+2];
          velocities[i] *= 0.82; velocities[i+1] *= 0.82; velocities[i+2] *= 0.82;
        } else {
            positions[i] = originalPositions[i] + Math.sin(time * 0.3 + particleIndex) * 3.0;
            positions[i+1] = originalPositions[i+1] + Math.cos(time * 0.4 + particleIndex) * 3.0;
        }
      }
      particleSystem.geometry.attributes.position.needsUpdate = true;
    }

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      updateParticles();
      renderer.render(scene, camera);
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      config = getLayoutConfig();
    };

    const handleScrollEvent = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      targetBurstProgress = Math.min(scrolled / Math.max(total, 1), 1);
      setScrollProgress(targetBurstProgress * 100);
    };

    createParticles();
    animate();
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScrollEvent);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScrollEvent);
      cancelAnimationFrame(animationId);
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const sections = ['hero', 'about', 'work', 'projects', 'achievements', 'contact'];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
          setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
        }
      });
    }, { threshold: 0.1 });
    sections.forEach(s => {
      const el = document.getElementById(s);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`relative min-h-screen text-slate-400 font-sans selection:bg-hacker/30 selection:text-white ${isMobileMenuOpen ? 'overflow-hidden' : ''}`}>
      {/* Custom Cursor */}
      <div ref={cursorRef} className="fixed w-10 h-10 border-2 border-hacker/50 rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block will-change-transform"></div>
      <div ref={cursorDotRef} className="fixed w-1.5 h-1.5 bg-hacker rounded-full pointer-events-none z-[9999] hidden md:block will-change-transform"></div>
      
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />
      <div className="fixed top-0 left-0 h-1 bg-hacker z-[1000] transition-all duration-100 shadow-[0_0_15px_#00ff41]" style={{ width: `${scrollProgress}%` }}></div>

      {/* Nav */}
      <nav className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-300 ${scrollProgress > 1 ? 'bg-zinc-950/90 backdrop-blur-lg shadow-lg py-3' : 'py-5 md:py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#hero" onClick={(e) => scrollToSection(e, 'hero')} className="font-mono text-hacker font-bold text-2xl hover:translate-y-[-2px] transition-transform hoverable">PM</a>
          
          <div className="hidden md:flex gap-8 items-center">
            {['About', 'Work', 'Projects', 'Achievements'].map((item, idx) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={(e) => scrollToSection(e, item.toLowerCase())}
                className={`font-mono text-sm hover:text-hacker transition-colors hoverable ${activeSection === item.toLowerCase() ? 'text-hacker' : ''}`}>
                <span className="text-hacker/60 mr-1">0{idx + 1}.</span> {item}
              </a>
            ))}
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="px-5 py-2 border border-hacker text-hacker rounded text-sm font-mono hover:bg-hacker/10 transition-all hoverable">Contact</a>
          </div>

          <button className="md:hidden text-hacker hoverable p-2 relative z-[210]" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu">
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[200] bg-zinc-950/98 backdrop-blur-xl transition-all duration-500 ease-in-out md:hidden flex flex-col items-center justify-center ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center gap-10">
          {['About', 'Work', 'Projects', 'Achievements'].map((item, idx) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={(e) => scrollToSection(e, item.toLowerCase())}
              className="text-3xl font-mono text-slate-200 hover:text-hacker transition-all active:scale-95">
              <span className="text-hacker/60 mr-2 text-xl">0{idx + 1}.</span> {item}
            </a>
          ))}
          <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} 
            className="mt-6 px-12 py-5 border-2 border-hacker text-hacker rounded-lg font-mono text-xl hover:bg-hacker/10 transition-all active:scale-95">
            Get In Touch
          </a>
          <div className="flex gap-10 mt-10">
            <a href="https://github.com/prajwalmundargi" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-hacker transition-all active:scale-125 p-2" aria-label="GitHub"><Github size={32} /></a>
            <a href="https://www.linkedin.com/in/prajwal-m-787b6733b/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-hacker transition-all active:scale-125 p-2" aria-label="LinkedIn"><Linkedin size={32} /></a>
            <a href="https://x.com/PraJwa1M" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-hacker transition-all active:scale-125 p-2" aria-label="X"><XIcon size={32} /></a>
            <a href={RESUME_LINK} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-hacker transition-all active:scale-125 p-2" aria-label="Resume"><FileText size={32} /></a>
          </div>
        </div>
      </div>

      {/* Socials Sidebar (Desktop) - Moved closer to screen edge */}
      <div className="fixed bottom-0 left-4 md:left-6 flex flex-col items-center gap-6 hidden md:flex z-[150] animate-fadeInUp">
        <a href="https://github.com/prajwalmundargi" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-hacker hover:-translate-y-1 transition-all hoverable p-2" title="GitHub"><Github size={20} /></a>
        <a href="https://www.linkedin.com/in/prajwal-m-787b6733b/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-hacker hover:-translate-y-1 transition-all hoverable p-2" title="LinkedIn"><Linkedin size={20} /></a>
        <a href="https://x.com/PraJwa1M" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-hacker hover:-translate-y-1 transition-all hoverable p-2" title="X"><XIcon size={20} /></a>
        <a href={RESUME_LINK} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-hacker hover:-translate-y-1 transition-all hoverable p-2" title="Resume"><FileText size={20} /></a>
        <a href="mailto:prajwalmundrigi@gmail.com" className="text-slate-400 hover:text-hacker hover:-translate-y-1 transition-all hoverable p-2" title="Email"><Mail size={20} /></a>
        <div className="w-[1px] h-24 bg-slate-800"></div>
      </div>
      <div className="fixed bottom-0 right-4 md:right-6 flex flex-col items-center gap-6 hidden md:flex z-[150] animate-fadeInUp">
        <a href="mailto:prajwalmundrigi@gmail.com" className="font-mono text-xs tracking-widest text-slate-400 hover:text-hacker hover:-translate-y-1 transition-all [writing-mode:vertical-rl] hoverable p-2">prajwalmundrigi@gmail.com</a>
        <div className="w-[1px] h-24 bg-slate-800"></div>
      </div>

      <main className="relative z-10 px-6 md:px-12">
        {/* Hero */}
        <section id="hero" className="min-h-[90vh] md:min-h-screen flex items-center pt-20 max-w-7xl mx-auto">
          <div className="max-w-4xl relative z-10">
            <p className="font-mono text-hacker mb-5 text-sm md:text-base animate-fadeInUp">Hi, my name is</p>
            <h1 className="text-slate-200 text-4xl sm:text-6xl md:text-8xl font-black mb-3 animate-fadeInUp delay-75 tracking-tight">Prajwal Mundargi.</h1>
            <h2 className="text-slate-400 text-3xl sm:text-5xl md:text-7xl font-bold mb-8 animate-fadeInUp delay-100 leading-[1.1]">I build things for the web.</h2>
            <p className="text-base sm:text-lg md:text-xl max-w-lg leading-relaxed mb-12 text-slate-400/90 animate-fadeInUp delay-150">
              I'm a software developer specializing in building exceptional digital experiences. Currently, I'm focused on creating accessible, human-centered web apps. Along with a keen interest in AI&ML.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fadeInUp delay-200">
              <a href="#projects" onClick={(e) => scrollToSection(e, 'projects')} className="px-8 md:px-10 py-4 md:py-5 border border-hacker text-hacker font-mono rounded text-center hover:bg-hacker/10 transition-all hoverable">Check out my work!</a>
              <a href="mailto:prajwalmundrigi@gmail.com" className="px-8 md:px-10 py-4 md:py-5 border border-slate-700 text-slate-400 font-mono rounded text-center hover:border-hacker hover:text-hacker transition-all hoverable">Get in Touch</a>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-24 md:py-40 max-w-7xl mx-auto scroll-mt-20">
          <div className={`transition-all duration-1000 ${isVisible.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="flex items-center gap-4 text-slate-200 text-2xl md:text-3xl font-bold mb-12">
              <span className="font-mono text-hacker text-lg md:text-xl font-normal">01.</span> About Me
              <div className="h-[1px] bg-slate-800 flex-grow max-w-xs md:max-w-sm"></div>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-20">
              <div className="md:col-span-3 space-y-6 text-base md:text-lg leading-relaxed order-2 md:order-1 text-slate-400/90">
                <p>Hello! I'm Prajwal, a passionate software developer based in Bangalore. I enjoy creating things that live on the internet, from sites to scalable applications.</p>
                <p>My interest in web development started in 2020. Since then, I have been constantly improving myself and keeping myself updated with new technologies and industry-standard skills to deliver cutting-edge solutions.</p>
                <p>Here are some technologies I've been working with recently:</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-5 pt-4">
                  {SKILLS.map(skill => (
                    <div key={skill.name} className="flex flex-col items-center gap-3 p-4 bg-zinc-900/40 border border-slate-800/60 rounded-xl group hover:border-hacker/40 transition-all hoverable text-center">
                      <img src={skill.logo} className="w-8 h-8 md:w-9 md:h-9 group-hover:scale-110 transition-all" alt={skill.name} />
                      <span className="font-mono text-[10px] md:text-xs tracking-tight">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="md:col-span-2 flex justify-center items-start order-1 md:order-2">
                <div className="relative group hoverable">
                  <div className="w-56 h-72 md:w-64 md:h-80 bg-hacker/10 rounded-2xl absolute -bottom-4 -right-4 border border-hacker/30 z-0 group-hover:-bottom-2 group-hover:-right-2 transition-all duration-500"></div>
                  <div className="w-56 h-72 md:w-64 md:h-80 bg-zinc-900 rounded-2xl overflow-hidden relative z-10 cursor-pointer border border-slate-800">
                    <img src="https://lh3.googleusercontent.com/d/14F1whLi82ZMMgzVkohyYgh20auNGbG4C" 
                      className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 hover:brightness-100 transition-all duration-700" 
                      alt="Prajwal Mundargi"
                      onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop"; }} />
                    <div className="absolute inset-0 bg-hacker/5 group-hover:bg-transparent transition-all pointer-events-none"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="py-24 md:py-40 max-w-7xl mx-auto scroll-mt-20">
          <div className={`transition-all duration-1000 ${isVisible.work ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
             <h2 className="flex items-center gap-4 text-slate-200 text-2xl md:text-3xl font-bold mb-16">
              <span className="font-mono text-hacker text-lg md:text-xl font-normal">02.</span> Experience
              <div className="h-[1px] bg-slate-800 flex-grow max-w-xs md:max-w-sm"></div>
            </h2>
            <div className="space-y-16 md:space-y-24 max-w-5xl">
              <div className="pl-6 border-l-[1px] border-hacker/20 relative">
                <div className="absolute top-0 left-[-4px] w-2 h-2 bg-hacker rounded-full shadow-[0_0_10px_#00ff41]"></div>
                <h3 className="text-slate-200 text-lg md:text-2xl font-bold leading-tight">Software Developer Intern <span className="text-hacker">@ GTTC</span></h3>
                <p className="font-mono text-xs mt-2 mb-6 text-slate-500 uppercase tracking-widest">Jan 2024 — June 2024 | Bangalore</p>
                <ul className="space-y-4 text-slate-400 list-none text-base md:text-lg leading-relaxed md:max-w-2xl">
                  <li className="relative pl-6 before:content-['▹'] before:absolute before:left-0 before:text-hacker">Architected and implemented a mission-critical inventory management system, streamlining procurement workflows for over 200 employees and reducing manual overhead by 30%.</li>
                  <li className="relative pl-6 before:content-['▹'] before:absolute before:left-0 before:text-hacker">Engineered high-concurrency RESTful APIs using Node.js and Express, improving overall system throughput and reliability by 40%.</li>
                  <li className="relative pl-6 before:content-['▹'] before:absolute before:left-0 before:text-hacker">Enhanced data persistence layer performance by optimizing complex PostgreSQL queries and indexing strategies, leading to a 25% reduction in latency.</li>
                  <li className="relative pl-6 before:content-['▹'] before:absolute before:left-0 before:text-hacker">Pioneered the migration of legacy services to a containerized Docker architecture, ensuring consistent deployment environments and accelerating onboarding.</li>
                </ul>
              </div>
              <div className="pl-6 border-l-[1px] border-slate-800 relative">
                <div className="absolute top-0 left-[-4px] w-2 h-2 bg-slate-700 rounded-full"></div>
                <h3 className="text-slate-200 text-lg md:text-2xl font-bold leading-tight">Project Intern <span className="text-hacker">@ ABB</span></h3>
                <p className="font-mono text-xs mt-2 mb-6 text-slate-500 uppercase tracking-widest">2024 | Industrial Automation</p>
                <ul className="space-y-4 text-slate-400 list-none text-base md:text-lg leading-relaxed md:max-w-2xl">
                  <li className="relative pl-6 before:content-['▹'] before:absolute before:left-0 before:text-slate-700">Developed sophisticated robotic pathfinding algorithms within NVIDIA Omniverse/Isaac Sim environments, achieving high-fidelity simulations for precision manufacturing.</li>
                  <li className="relative pl-6 before:content-['▹'] before:absolute before:left-0 before:text-slate-700">Significantly improved digital twin rendering efficiency by refactoring GLSL shaders and implementing Level-of-Detail (LoD) optimizations.</li>
                  <li className="relative pl-6 before:content-['▹'] before:absolute before:left-0 before:text-slate-700">Integrated real-time telemetry streams from physical industrial robots into digital twin models, enabling live monitoring and diagnostic capabilities.</li>
                  <li className="relative pl-6 before:content-['▹'] before:absolute before:left-0 before:text-slate-700">Researched and prototyped AI-driven collision avoidance mechanisms, utilizing sensor fusion data to enhance safety protocols in collaborative workspaces.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-24 md:py-40 max-w-7xl mx-auto scroll-mt-20">
          <div className={`transition-all duration-1000 ${isVisible.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="flex items-center gap-4 text-slate-200 text-2xl md:text-3xl font-bold mb-16 md:mb-24">
              <span className="font-mono text-hacker text-lg md:text-xl font-normal">03.</span> Projects
              <div className="h-[1px] bg-slate-800 flex-grow max-w-xs md:max-w-sm"></div>
            </h2>
            <div className="space-y-24 md:space-y-48">
              {PROJECTS.map((project, idx) => (
                <div key={project.title} className="grid grid-cols-1 md:grid-cols-12 items-center gap-8 group/item relative">
                  <div className={`absolute top-0 hidden lg:block text-slate-800/10 text-[10rem] font-black -z-10 select-none ${idx % 2 === 1 ? 'right-0' : 'left-0'}`}>
                    0{idx + 1}
                  </div>

                  <div className={`md:col-span-7 relative group overflow-hidden rounded-xl shadow-2xl hoverable aspect-video bg-zinc-900 border border-slate-800 ${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                    {project.videoUrl ? (
                      <div className="relative w-full h-full">
                        <video src={project.videoUrl} autoPlay loop muted playsInline
                          onLoadedData={() => setVideoLoaded(prev => ({ ...prev, [project.title]: true }))}
                          className={`w-full h-full object-cover transition-opacity duration-700 ${videoLoaded[project.title] ? 'opacity-100' : 'opacity-0'}`} />
                        {!videoLoaded[project.title] && (
                          <img src={project.image} className="absolute inset-0 w-full h-full object-cover brightness-[0.3]" alt={project.title} />
                        )}
                        <div className="absolute inset-0 bg-hacker/5 group-hover:bg-transparent transition-all pointer-events-none"></div>
                      </div>
                    ) : (
                      <img src={project.image} className="w-full h-full object-cover brightness-[0.6] group-hover:brightness-100 transition-all duration-700" alt={project.title} 
                        onError={(e) => { (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80`; }} />
                    )}
                  </div>

                  <div className={`md:col-span-5 relative z-20 flex flex-col ${idx % 2 === 1 ? 'md:order-1 items-start text-left' : 'items-start md:items-end text-left md:text-right md:-ml-20'}`}>
                    <p className="font-mono text-hacker text-xs md:text-sm mb-2">Featured Project</p>
                    <h3 className="text-slate-100 text-2xl md:text-3xl font-bold mb-5 hover:text-hacker transition-colors hoverable cursor-pointer">{project.title}</h3>
                    <div className="p-5 md:p-8 bg-zinc-900/90 backdrop-blur shadow-2xl rounded-xl text-slate-300 border border-slate-800/80 group-hover/item:border-hacker/20 transition-all text-base md:text-lg leading-relaxed">
                      <p>{project.description}</p>
                    </div>
                    <div className={`flex flex-wrap gap-x-4 gap-y-2 mt-6 font-mono text-[10px] md:text-xs text-slate-500 ${idx % 2 === 1 ? 'justify-start' : 'justify-start md:justify-end'}`}>
                      {project.tech.map(t => <span key={t}>{t}</span>)}
                    </div>
                    <div className={`flex gap-6 mt-6 ${idx % 2 === 1 ? 'justify-start' : 'justify-start md:justify-end'}`}>
                      {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-hacker hoverable transition-colors p-1"><Github size={22} /></a>}
                      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-hacker hoverable transition-colors p-1"><ExternalLink size={22} /></a>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section id="achievements" className="py-24 md:py-40 max-w-7xl mx-auto scroll-mt-20">
          <div className={`transition-all duration-1000 ${isVisible.achievements ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y(10)'}`}>
             <h2 className="flex items-center gap-4 text-slate-200 text-2xl md:text-3xl font-bold mb-12">
              <span className="font-mono text-hacker text-lg md:text-xl font-normal">04.</span> Honors
              <div className="h-[1px] bg-slate-800 flex-grow max-w-xs md:max-w-sm"></div>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {ACHIEVEMENTS.map((ach) => (
                <div key={ach.title} className="p-6 md:p-10 bg-zinc-900/30 border border-slate-800/80 rounded-2xl hover:border-hacker/30 transition-all group hoverable flex flex-col h-full active:bg-zinc-900/50">
                  <div className="w-12 h-12 flex items-center justify-center bg-hacker/5 rounded-lg mb-8 group-hover:scale-110 transition-transform border border-hacker/10">
                    <ach.icon className="text-hacker" size={24} />
                  </div>
                  <h3 className="text-slate-100 text-xl font-bold mb-3">{ach.title}</h3>
                  <p className="font-mono text-[10px] text-hacker/60 mb-5 uppercase tracking-widest">{ach.organization}</p>
                  <p className="text-slate-400/80 text-sm md:text-base leading-relaxed flex-grow">{ach.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-32 md:py-56 text-center max-w-3xl mx-auto relative scroll-mt-20">
          <div className={`transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="font-mono text-hacker mb-6 tracking-widest">05. WHAT'S NEXT?</p>
            <h2 className="text-slate-100 text-4xl sm:text-6xl md:text-7xl font-black mb-10 relative z-10 tracking-tight">Get In Touch</h2>
            <p className="text-base sm:text-lg md:text-xl leading-relaxed mb-16 text-slate-400/90 max-w-xl mx-auto">
              I'm currently open to new opportunities and interesting collaborations. Whether you have a specific project or just want to say hi, my inbox is always open.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
              <a href="mailto:prajwalmundrigi@gmail.com" className="w-full sm:w-auto px-12 py-5 bg-hacker text-zinc-950 font-bold font-mono rounded-lg hover:bg-white hover:text-zinc-950 transition-all shadow-[0_0_20px_rgba(0,255,65,0.3)] active:scale-95 flex items-center justify-center gap-2">
                <Mail size={20} /> Say Hello
              </a>
              <a href={RESUME_LINK} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-12 py-5 border-2 border-hacker/50 text-hacker font-bold font-mono rounded-lg hover:border-hacker hover:bg-hacker/5 transition-all active:scale-95 flex items-center justify-center gap-2">
                <FileText size={20} /> Resume
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 md:py-20 px-6 text-center border-t border-slate-900/50">
          <div className="flex md:hidden justify-center gap-10 mb-12">
            <a href="https://github.com/prajwalmundargi" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-hacker transition-all active:scale-125 p-2" aria-label="GitHub"><Github size={24} /></a>
            <a href="https://www.linkedin.com/in/prajwal-m-787b6733b/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-hacker transition-all active:scale-125 p-2" aria-label="LinkedIn"><Linkedin size={24} /></a>
            <a href="https://x.com/PraJwa1M" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-hacker transition-all active:scale-125 p-2" aria-label="X"><XIcon size={24} /></a>
            <a href={RESUME_LINK} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-hacker transition-all active:scale-125 p-2" aria-label="Resume"><FileText size={24} /></a>
            <a href="mailto:prajwalmundrigi@gmail.com" className="text-slate-500 hover:text-hacker transition-all active:scale-125 p-2" aria-label="Email"><Mail size={24} /></a>
          </div>
          <p className="font-mono text-[10px] md:text-xs text-slate-600 hover:text-hacker transition-colors cursor-pointer hoverable uppercase tracking-widest mb-3">Prajwal Mundargi &copy; 2024</p>
          <p className="text-[9px] text-slate-800 uppercase tracking-widest">Designed with high-performance aesthetics</p>
        </footer>
      </main>
    </div>
  );
}
