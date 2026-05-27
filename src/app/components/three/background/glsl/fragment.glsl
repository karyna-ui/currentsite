uniform float u_aspect; 
uniform float u_time;
uniform float u_velocity;
uniform vec2 u_mouseN;
uniform float u_full;
uniform float u_scale;

varying vec2 v_uv;

// Simple hash-based noise function (value noise)
float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));

    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

void main() {
    float squareSize = 0.005 / u_aspect * u_scale; 
    float paddingSize =  0.005 / u_aspect * u_scale; 
    float cellSize = squareSize + paddingSize;
  

    vec2 correctedUV = vec2(v_uv.x, v_uv.y / u_aspect);
    vec2 cellId = floor(correctedUV / cellSize);
    vec2 cellPos = mod(correctedUV, vec2(cellSize));

    float gray = mix(0.0, 0.8, hash(cellId));
    float h = hash(cellId);
    float alpha = h < 0.55 - (.05 * u_velocity) ? 0.0 : mix(0.015, 0.085, hash(cellId + 42.0));

    // Base noise
    float n = noise(cellId * .5 + vec2(u_time * 0.0015));
  
    // Distance to mouse (UV space, not aspect corrected)
    float d = distance(v_uv, u_mouseN);

    // Smooth influence around mouse
    float boost = smoothstep(1. * u_velocity, 0.0, d * 2.);  

    // Boost noise value near mouse
    n += boost * 0.5; 
    n = clamp(n, 0.2, 1.0); 

    if(boost > 0.) {
        alpha += noise(vec2(n * .45 * u_velocity));
    }

    vec3 squareColor = vec3(gray * n);
    vec3 bgColor = vec3(0.0);

    if (cellPos.x < squareSize && cellPos.y < squareSize) {
        if(u_full == 1.) {
            gl_FragColor = vec4(squareColor, alpha);
        } else {
            gl_FragColor = vec4(squareColor, alpha * v_uv.y * 2.);
        }

    } else {
        gl_FragColor = vec4(bgColor, 0.0);
    }
}
