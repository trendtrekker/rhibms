/**
 * RHIBMS - Three.js 3D Multi-Faculty Network Constellation & GSAP Site-Wide Fade-Up Reveals
 * Palette: Forest Pine (#16301F), Lime Zest (#7DC242), Mint Cream (#EAF7E8)
 */

(function initHero3DAndGSAP() {
  window.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* -------------------------------------------------------------
     * 1. THREE.JS 3D ACADEMIC & GLOBAL NETWORK CONSTELLATION
     *    (Represents Engineering Geometry, Management Networks & Health)
     * ----------------------------------------------------------- */
    const container = document.getElementById('hero-section');
    const canvas = document.getElementById('hero-three-canvas');

    let constellationGroup = null;

    if (container && canvas && typeof THREE !== 'undefined' && !prefersReducedMotion) {
      let width = container.clientWidth;
      let height = container.clientHeight;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
      camera.position.z = 44;
      camera.position.x = 6;

      const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Ambient & Directional Accent Lights
      const ambientLight = new THREE.AmbientLight(0xeaf7e8, 0.9);
      scene.add(ambientLight);

      const limeLight = new THREE.PointLight(0x7dc242, 3.0, 90);
      limeLight.position.set(18, 14, 20);
      scene.add(limeLight);

      const mintLight = new THREE.PointLight(0xeaf7e8, 2.0, 80);
      mintLight.position.set(-18, -12, 16);
      scene.add(mintLight);

      constellationGroup = new THREE.Group();
      scene.add(constellationGroup);
      constellationGroup.position.set(width > 1024 ? 12 : 0, 0, 0);

      // Outer Architectural Geodesic Wireframe (Engineering & Global Reach)
      const outerGeo = new THREE.IcosahedronGeometry(12.5, 1);
      const outerEdges = new THREE.EdgesGeometry(outerGeo);
      const outerLineMat = new THREE.LineBasicMaterial({
        color: 0x7dc242,
        transparent: true,
        opacity: 0.28
      });
      const outerWireframe = new THREE.LineSegments(outerEdges, outerLineMat);
      constellationGroup.add(outerWireframe);

      // Inner Precision Octahedron Lattice
      const innerGeo = new THREE.OctahedronGeometry(7.2, 1);
      const innerEdges = new THREE.EdgesGeometry(innerGeo);
      const innerLineMat = new THREE.LineBasicMaterial({
        color: 0xeaf7e8,
        transparent: true,
        opacity: 0.22
      });
      const innerWireframe = new THREE.LineSegments(innerEdges, innerLineMat);
      constellationGroup.add(innerWireframe);

      // Orbiting Faculty & Global Partner Nodes on the Sphere Surface
      const nodeGeo = new THREE.SphereGeometry(0.42, 12, 12);
      const limeNodeMat = new THREE.MeshPhongMaterial({
        color: 0x7dc242,
        emissive: 0x3b6e12,
        shininess: 80
      });
      const mintNodeMat = new THREE.MeshPhongMaterial({
        color: 0xeaf7e8,
        emissive: 0x4b7a5a,
        shininess: 80
      });

      const posAttr = outerGeo.getAttribute('position');
      const seen = new Set();
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const vy = posAttr.getY(i);
        const vz = posAttr.getZ(i);
        const key = `${vx.toFixed(1)},${vy.toFixed(1)},${vz.toFixed(1)}`;
        if (seen.has(key)) continue;
        seen.add(key);

        const node = new THREE.Mesh(nodeGeo, seen.size % 3 === 0 ? mintNodeMat : limeNodeMat);
        node.position.set(vx, vy, vz);
        constellationGroup.add(node);
      }

      // Soft Floating Ambient Particle Field
      const particleCount = 160;
      const particleGeo = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      const cLime = new THREE.Color(0x7dc242);
      const cMint = new THREE.Color(0xeaf7e8);

      for (let p = 0; p < particleCount; p++) {
        const idx = p * 3;
        positions[idx] = (Math.random() - 0.5) * 85;
        positions[idx + 1] = (Math.random() - 0.5) * 60;
        positions[idx + 2] = (Math.random() - 0.5) * 45;

        const col = Math.random() < 0.6 ? cLime : cMint;
        colors[idx] = col.r;
        colors[idx + 1] = col.g;
        colors[idx + 2] = col.b;
      }

      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const spriteCanvas = document.createElement('canvas');
      spriteCanvas.width = 32;
      spriteCanvas.height = 32;
      const ctx = spriteCanvas.getContext('2d');
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.35, 'rgba(234,247,232,0.65)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);

      const particleTexture = new THREE.CanvasTexture(spriteCanvas);
      const particleMat = new THREE.PointsMaterial({
        size: 1.05,
        vertexColors: true,
        map: particleTexture,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      // Mouse Parallax
      let mouseX = 0;
      let mouseY = 0;

      container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / width - 0.5) * 2;
        mouseY = ((e.clientY - rect.top) / height - 0.5) * 2;
      });

      window.addEventListener('resize', () => {
        width = container.clientWidth;
        height = container.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
        constellationGroup.position.x = width > 1024 ? 12 : 0;
      });

      const clock = new THREE.Clock();
      let inView = true;
      new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
      }).observe(container);

      function animateThree() {
        requestAnimationFrame(animateThree);
        const delta = Math.min(clock.getDelta(), 0.05);
        if (!inView || document.hidden) return;
        const elapsedTime = clock.getElapsedTime();

        constellationGroup.rotation.y += delta * 0.16;
        constellationGroup.rotation.x += (mouseY * 0.25 - constellationGroup.rotation.x) * 0.04;
        constellationGroup.rotation.z += (mouseX * 0.2 - constellationGroup.rotation.z) * 0.04;
        constellationGroup.position.y = Math.sin(elapsedTime * 0.9) * 0.9;

        innerWireframe.rotation.y -= delta * 0.28;
        innerWireframe.rotation.x += delta * 0.12;

        particles.rotation.y = elapsedTime * 0.03;
        particles.rotation.x = Math.sin(elapsedTime * 0.04) * 0.08;

        renderer.render(scene, camera);
      }
      animateThree();
    }

    /* -------------------------------------------------------------
     * 2. GSAP HERO ENTRANCE & UNIVERSAL FADE-UP REVEAL
     * ----------------------------------------------------------- */
    if (typeof gsap !== 'undefined' && !prefersReducedMotion) {
      if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
      }

      if (constellationGroup) {
        constellationGroup.scale.set(0.001, 0.001, 0.001);
      }

      const heroTl = gsap.timeline({
        defaults: { ease: 'power3.out' }
      });

      heroTl.from('#hero-tag-pill', {
        y: -24,
        opacity: 0,
        duration: 0.75,
        ease: 'back.out(1.6)'
      });

      if (constellationGroup) {
        heroTl.to(constellationGroup.scale, {
          x: 1,
          y: 1,
          z: 1,
          duration: 1.4,
          ease: 'power3.out'
        }, '-=0.5');
      }

      heroTl.from('#hero-title', {
        y: 40,
        opacity: 0,
        duration: 0.95,
        ease: 'power4.out'
      }, '-=1.1');

      heroTl.from('#hero-desc', {
        y: 25,
        opacity: 0,
        duration: 0.8
      }, '-=0.7');

      heroTl.from('.hero-cta-btn', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: 'back.out(1.7)',
        clearProps: 'transform,opacity'
      }, '-=0.5');

      heroTl.from('#hero-highlight-card', {
        x: 50,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out'
      }, '-=0.9');

      gsap.to('#hero-highlight-card', {
        y: -8,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      /* --- Universal Fade-Up Reveal for All Website Content --- */
      if (typeof ScrollTrigger !== 'undefined') {
        // Subtle parallax on hero layers
        gsap.to('#hero-three-canvas', {
          scrollTrigger: {
            trigger: '#hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          },
          y: 100,
          opacity: 0.2,
          ease: 'none'
        });

        // Reveal every major section & card smoothly on scroll
        const revealTargets = document.querySelectorAll(
          '#stats-section > div, main section, body > section:not(#hero-section), footer > div'
        );

        revealTargets.forEach((section) => {
          gsap.from(section, {
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true
            },
            y: 36,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
          });
        });

        // Staggered fade-up for cards & grid items inside sections
        const cardGrids = document.querySelectorAll('#facilities .grid > div, #news .grid > div, #testimonials .grid > div');
        cardGrids.forEach((card, index) => {
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true
            },
            y: 30,
            opacity: 0,
            duration: 0.7,
            delay: (index % 3) * 0.1,
            ease: 'power2.out',
            clearProps: 'transform,opacity'
          });
        });
      }
    }
  });
})();
