varying vec2 v_uv;
uniform float u_aspect; 
uniform float u_time;

// Simple hash-based noise function (value noise)
float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    // 4 corners
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));

    // Smooth interpolation
    vec2 u = f * f * (3.0 - 2.0 * f);

    // Bilinear interpolation
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

void main() {
    float squareSize = 0.0035;
    float paddingSize = 0.0025;
    float cellSize = squareSize + paddingSize;

    vec2 correctedUV = vec2(v_uv.x, v_uv.y / u_aspect);

    vec2 cellId = floor(correctedUV / cellSize);
    vec2 cellPos = mod(correctedUV, vec2(cellSize));

    float gray = mix(0.1, 0.8, hash(cellId));
    float alpha = mix(0.1, 0.2, hash(cellId));

    // Use Perlin-style noise based on cellId or UV for finer noise
    float n = noise(cellId * 2.5 + vec2(u_time * 0.0015));

    vec3 squareColor = vec3(gray * n);
    vec3 bgColor = vec3(0.0);

    if (cellPos.x < squareSize && cellPos.y < squareSize) {
        gl_FragColor = vec4(squareColor, alpha * v_uv.y);
    } else {
        gl_FragColor = vec4(bgColor, 0.0);
    }
}
