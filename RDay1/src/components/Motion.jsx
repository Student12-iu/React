import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
} from 'motion/react';

const SPRING_CONFIG = {
  stiffness: 26.7,
  damping: 4.1,
  mass: 0.2,
};

const Magnetic = ({
  children,
  intensity = 0.6,
  range = 100,
  actionArea = 'self',
  springOptions = SPRING_CONFIG,
}) => {

  const [isHovered, setIsHovered] = useState(false);

  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, springOptions);
  const springY = useSpring(y, springOptions);

  useEffect(() => {

    const calculateDistance = (e) => {

      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;

      const distance = Math.sqrt(
        distanceX ** 2 + distanceY ** 2
      );

      if ((actionArea === 'global' || isHovered) && distance <= range) {

        const scale = 1 - distance / range;

        x.set(distanceX * intensity * scale);
        y.set(distanceY * intensity * scale);

      } else {

        x.set(0);
        y.set(0);

      }
    };

    document.addEventListener('mousemove', calculateDistance);

    return () => {
      document.removeEventListener('mousemove', calculateDistance);
    };

  }, [actionArea, isHovered, intensity, range, x, y]);


  useEffect(() => {

    if (actionArea === 'parent' && ref.current?.parentElement) {

      const parent = ref.current.parentElement;

      const handleEnter = () => setIsHovered(true);
      const handleLeave = () => setIsHovered(false);

      parent.addEventListener('mouseenter', handleEnter);
      parent.addEventListener('mouseleave', handleLeave);

      return () => {
        parent.removeEventListener('mouseenter', handleEnter);
        parent.removeEventListener('mouseleave', handleLeave);
      };

    }


  }, [actionArea]);


  const handleMouseEnter = () => {
    if (actionArea === 'self') {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    if (actionArea === 'self') {
      setIsHovered(false);
      x.set(0);
      y.set(0);
    }
  };


  return (

    <motion.div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        x: springX,
        y: springY,
      }}
    >
      {children}
    </motion.div>

  );

};

export default Magnetic;
