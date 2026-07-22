import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

function BackgroundParticles() {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      className="fixed inset-0 -z-10"
      options={{
        fullScreen: false,
        background: {
          color: {
            value: "#020617",
          },
        },
        fpsLimit: 60,
        particles: {
          number: {
            value: 70,
          },
          color: {
            value: "#22d3ee",
          },
          links: {
            enable: true,
            color: "#22d3ee",
            distance: 150,
            opacity: 0.2,
          },
          move: {
            enable: true,
            speed: 1,
          },
          opacity: {
            value: 0.4,
          },
          size: {
            value: 2,
          },
        },
        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab",
            },
          },
          modes: {
            grab: {
              distance: 180,
              links: {
                opacity: 0.5,
              },
            },
          },
        },
      }}
    />
  );
}

export default BackgroundParticles;