import React, { useEffect, useRef, useState } from 'react';
import './Funzone.css';
import clickSound from '../spin-sound.mp3';

const destinations = [
  'Goa', 'Manali', 'Shimla', 'Udaipur',
  'Jaipur', 'Mumbai', 'Chennai', 'Delhi'
];

function Funzone() {
  const [selected, setSelected] = useState('');
  const wheelRef = useRef(null);
  const audioRef = useRef(null);

  // Load scripts dynamically
  useEffect(() => {
    const loadScript = (src) =>
      new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
      });

    async function loadAndInit() {
      try {
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js');
        await loadScript('https://cdn.jsdelivr.net/gh/zarocknz/javascript-winwheel/Winwheel.min.js');

        const segments = destinations.map(dest => ({
          fillStyle: getRandomColor(),
          text: dest,
        }));

        wheelRef.current = new window.Winwheel({
          canvasId: 'wheelCanvas',
          numSegments: segments.length,
          segments: segments,
          animation: {
            type: 'spinToStop',
            duration: 5,
            spins: 8,
            callbackFinished: (segment) => setSelected(segment.text),
          },
        });
      } catch (error) {
        console.error('Failed to load Winwheel or GSAP scripts:', error);
      }
    }

    loadAndInit();
  }, []);

  const spin = () => {
    setSelected('');
    audioRef.current?.play();
    wheelRef.current?.startAnimation();
  };

  return (
    <div className="funzone-container">
      <h2>🎡 Spin the Wheel for Your Next Destination!</h2>
      <div className="wheel-wrapper">
        <canvas id="wheelCanvas" width="400" height="400"></canvas>
        <div className="arrow"></div>
      </div>
      <button className="spin-btn" onClick={spin}>SPIN</button>
      {selected && <div className="result">🎯 You should visit: {selected}</div>}
      <audio ref={audioRef} src={clickSound} />
    </div>
  );
}

function getRandomColor() {
  const colors = ['#FF6F61', '#6B5B95', '#88B04B', '#FFA07A', '#20B2AA', '#FFD700', '#FF69B4', '#BA55D3'];
  return colors[Math.floor(Math.random() * colors.length)];
}

export default Funzone;





