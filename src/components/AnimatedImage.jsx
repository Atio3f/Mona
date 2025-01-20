import React, { useEffect, useState } from 'react';
import { useSpring, animated } from "@react-spring/web";
import "../css/home.css"

const AnimatedImage = ({ src, start, end }) => {
    const [styles, api] = useSpring(() => ({
        from  : { transform: `translate(${start.x}px, ${start.y}px)` },
        to    : { transform: `translate(${end  .x}px, ${end  .y}px)` },
        config: { duration: 1000 },
        loop  : false,
    }));

    useEffect(() => {
        api.start({
            from  : { transform: `translate(${start.x}px, ${start.y}px)` },
            to    : { transform: `translate(${end  .x}px, ${end  .y}px)` },
        });
    }, [start, end, api]);

    return (
        <animated.img
            src={src}
            alt="animated"
            className="animated-image"
            style={styles}
        />
    );
}

export default AnimatedImage;