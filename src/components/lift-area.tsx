import { useEffect,  useRef, useState } from "react";

const audioCtx = new AudioContext();

const oscillator = new OscillatorNode(audioCtx, {
  type: "sawtooth",
  frequency: 440,
});

const gain = new GainNode(audioCtx);

const analyser = new AnalyserNode(audioCtx, {
  fftSize: 1024,
  smoothingTimeConstant: 0.8,
});

oscillator.connect(gain).connect(analyser).connect(audioCtx.destination);

oscillator.start(audioCtx.currentTime);

audioCtx.suspend();

const LiftArea = () => {
  const animationFrameRef = useRef(null);

  const [audioTime, setAudioTime] = useState(0);

  const updateAudioTime = () => {
    const time = audioCtx.currentTime;
    setAudioTime(time);

    animationFrameRef.current = requestAnimationFrame(updateAudioTime);
  };

  useEffect(() => {
    animationFrameRef.current = requestAnimationFrame(updateAudioTime);

    return () => {
      cancelAnimationFrame(animationFrameRef.current);
    //   oscillator.stop(audioCtx.currentTime);
    //   audioCtx.close();
      animationFrameRef.current = null;
    };
  }, []);

  const startAudio = () => {
    audioCtx.resume();
  };

  const stopAudio = () => {
    audioCtx.suspend();
  };

  return (
    <div>
      <h1>Lift Area</h1>
      <p>Audio Time: {audioTime.toFixed(2)}</p>
      <div className="flex gap-2 items-center justify-center">
        <button onClick={startAudio}>Start</button>
        <button onClick={stopAudio}>Stop</button>
      </div>
    </div>
  );
};

export { LiftArea };
