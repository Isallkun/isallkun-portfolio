'use client';

import { useEffect, useRef } from 'react';

export default function Hero() {
  const p5InstanceRef = useRef<{ remove: () => void } | null>(null);
  const p5ScriptRef = useRef<HTMLScriptElement | null>(null);
  const sketchScriptRef = useRef<HTMLScriptElement | null>(null);

  useEffect(() => {
    // Prevent double-mount in React strict mode
    if (p5ScriptRef.current) return;

    const p5Script = document.createElement('script');
    p5Script.src = 'https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.4.0/p5.min.js';
    p5Script.onload = () => {
      const sketch = document.createElement('script');
      sketch.innerHTML = `
(function() {
  // Clean up any previous instance
  if (window.__p5FlowInstance) {
    try { window.__p5FlowInstance.remove(); } catch(e) {}
    window.__p5FlowInstance = null;
  }

  var inc = 0.1, incStart = 0.005, magInc = 0.0005;
  var start = 0, scl = 10, zoff = 0, magOff = 0;
  var cols, rows, flowfield, flowcolorfield;
  var particles = [];
  var showField = false;

  window.__p5FlowInstance = new p5(function(p) {
    p.windowResized = function() {
      p.resizeCanvas(p.windowWidth, p.windowHeight);
      cols = p.floor(p.width / scl);
      rows = p.floor(p.height / scl);
      flowfield = new Array(rows * cols);
      flowcolorfield = new Array(rows * cols);
    };

    p.setup = function() {
      var container = document.getElementById('p5-container');
      var c = p.createCanvas(p.windowWidth, p.windowHeight);
      if (container) c.parent('p5-container');
      p.pixelDensity(1);
      cols = p.floor(p.width / scl);
      rows = p.floor(p.height / scl);
      flowfield = new Array(rows * cols);
      flowcolorfield = new Array(rows * cols);
      for (var i = 0; i < 100; i++) particles.push(new Particle(p));
    };

    p.draw = function() {
      p.background(0, 0, 0, 15);
      var yoff = start, moff = magOff;
      for (var y = 0; y < rows; y++) {
        var xoff = 0;
        for (var x = 0; x < cols; x++) {
          var index = x + y * cols;
          var angle = p.noise(xoff, yoff, zoff) * p.TWO_PI * 4;
          var mag = p.noise(xoff, yoff, moff);
          var v = p5.Vector.fromAngle(angle);
          v.setMag(mag);
          flowfield[index] = v;
          flowcolorfield[index] = p.noise(xoff, yoff, moff * 2) * 360;
          xoff += inc;
        }
        yoff += inc;
        moff += magInc;
      }
      magOff += magInc;
      zoff += incStart;
      start -= magInc;

      for (var i = 0; i < particles.length; i++) {
        particles[i].follow(flowfield, flowcolorfield, p, cols, scl);
        particles[i].update();
        particles[i].edges(p);
        particles[i].show(p);
      }
      if (p.random(10) > 5 && particles.length < 2500) {
        var rnd = p.floor(p.noise(zoff) * 20);
        for (var j = 0; j < rnd; j++) particles.push(new Particle(p));
      } else if (particles.length > 2000) {
        var rnd2 = p.floor(p.random(10));
        for (var k = 0; k < rnd2; k++) particles.shift();
      }
    };
  });

  function Particle(p) {
    this.pos = p.createVector(p.random(p.width), p.random(p.height));
    this.vel = p.createVector(0, 0);
    this.acc = p.createVector(0, 0);
    this.maxspeed = 2;
    this.prev = this.pos.copy();
    this.col = p.random(360);
    this.alpha = p.random(200) + 55;
    this.weight = p.random(1) + 0.5;

    this.update = function() {
      this.vel.add(this.acc); this.vel.limit(this.maxspeed);
      this.pos.add(this.vel); this.acc.mult(0);
    };
    this.follow = function(vectors, colorvectors, p, cols, scl) {
      var x = p.floor(this.pos.x / scl), y = p.floor(this.pos.y / scl);
      var index = x + y * cols;
      if (vectors[index]) { this.acc.add(vectors[index]); }
      if (colorvectors[index]) this.col = colorvectors[index];
    };
    this.show = function(p) {
      p.colorMode(p.HSB);
      p.stroke(this.col, 255, 255, this.alpha);
      p.strokeWeight(this.weight);
      p.line(this.pos.x, this.pos.y, this.prev.x, this.prev.y);
      p.colorMode(p.RGB);
      this.prev.x = this.pos.x; this.prev.y = this.pos.y;
    };
    this.edges = function(p) {
      if (this.pos.x > p.width)  { this.pos.x = 0;        this.prev.x = 0; }
      if (this.pos.x < 0)        { this.pos.x = p.width;  this.prev.x = p.width; }
      if (this.pos.y > p.height) { this.pos.y = 0;        this.prev.y = 0; }
      if (this.pos.y < 0)        { this.pos.y = p.height; this.prev.y = p.height; }
    };
  }
})();
      `;
      document.body.appendChild(sketch);
      sketchScriptRef.current = sketch;
    };

    document.head.appendChild(p5Script);
    p5ScriptRef.current = p5Script;

    return () => {
      // Destroy p5 instance
      if ((window as Window & { __p5FlowInstance?: { remove: () => void } }).__p5FlowInstance) {
        try { (window as Window & { __p5FlowInstance?: { remove: () => void } }).__p5FlowInstance!.remove(); } catch (_) {}
        delete (window as Window & { __p5FlowInstance?: { remove: () => void } }).__p5FlowInstance;
      }
      if (sketchScriptRef.current && document.body.contains(sketchScriptRef.current)) {
        document.body.removeChild(sketchScriptRef.current);
      }
      if (p5ScriptRef.current && document.head.contains(p5ScriptRef.current)) {
        document.head.removeChild(p5ScriptRef.current);
      }
      p5ScriptRef.current = null;
      sketchScriptRef.current = null;
    };
  }, []);

  return (
    <section
      id="hero-section"
      style={{
        position: 'static',
        display: 'block',
        height: '100vh',
        paddingRight: 100,
        paddingLeft: 100,
        backgroundColor: 'transparent',
      }}
    >
      <div
        id="p5-container"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          overflow: 'hidden',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          height: '100vh',
          alignItems: 'flex-start',
        }}
      >
        <div style={{ paddingTop: '28vh' }}>
          <p style={{
            color: '#06d6a0',
            fontSize: 16,
            letterSpacing: '0.1em',
            marginBottom: 16,
            textTransform: 'uppercase',
          }}>
            Fullstack &amp; Web3 Developer
          </p>
          <h1 style={{ color: '#fff', fontWeight: 400, marginBottom: 0 }}>
            Hi, I&apos;m Faishal AR.<br />
            Building the future<br />
            through Web3.
          </h1>
          <p style={{
            color: 'rgba(255,255,255,0.55)',
            fontSize: 18,
            lineHeight: '28px',
            marginTop: 24,
            maxWidth: 520,
          }}>
            3x Hackathon Winner · Web3 · Cloud · AI Integration
          </p>
        </div>
      </div>
    </section>
  );
}
