#define NUM_POINTS 10

uniform sampler2D uTexture;
uniform float uTextureRatio;
uniform float uAspectRatio;
uniform float uTime;
uniform float uVelocity;
uniform float uMovementFactor;
uniform float uRadius;
uniform float uOpacity;
uniform float uBlurFactor;
uniform float uLavaWarp;

uniform vec2 uMouse;
uniform vec2 uTrail[NUM_POINTS];

uniform vec3 uBgColor;
uniform vec3 uColor1;
uniform vec3 uColor2;

uniform bool uIsTexture;
uniform bool uMix;

varying vec2 vUv;

// 2D Perlin-like noise function
float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

// Fractal Brownian Motion (multi-layer noise)
float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 1.0;
    float frequency = 2.0;
    
    for (int i = 0; i < 3; i++) {
        value += amplitude * noise(p * frequency);
        p += noise(p * 2.0) * 0.5;  // Warping effect
        frequency *= 1.0;
        amplitude *= 0.5;
    }
    return value;
}

// Dithering using a simple grid pattern
float ditherPattern(vec2 uv) {
    vec2 grid = floor(uv * 10.0); // Creates a 10x10 grid pattern
    float pattern = mod(grid.x + grid.y, 2.0); // Checkerboard pattern
    return pattern;
}

// Generate noise-based dithering
float ditherNoise(vec2 uv) {
    return fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453);
}

// Simple grain function
float grainNoise(vec2 uv, float time) {
    return fract(sin(dot(uv + time * 0.01, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {

    vec2 adjustedUv = vUv;
    vec2 cornerFactor = (adjustedUv - 0.5) * 2.0; // Centered UV range [-1,1]

    float cornerDist = length(cornerFactor);
    float velocityWarp = uVelocity; // Control warp intensity with velocity
    float lavaWarp = uLavaWarp * 3.28;
    float xWarp = sin(adjustedUv.x * lavaWarp) * .5 * uVelocity; // Warping effect along x-axis
    float yWarp = cos(adjustedUv.y * lavaWarp) * .5 * uVelocity; // Warping effect along y-axis
    float cornerWarp = smoothstep(0.5, 1.0, cornerDist) * (0.1 + velocityWarp) + xWarp + yWarp;

    vec2 warpedUv = adjustedUv + cornerFactor * cornerWarp;
    vec2 p = warpedUv - uMouse;
    float dist = length(p);
    
    float noiseFactor = noise(adjustedUv * (4.0 + (4.0 * uVelocity) - adjustedUv.x * uVelocity) + uTime * 0.13) * 0.1;
    dist += noiseFactor;

    vec3 oc1 = uColor1;
    vec3 oc2 = uColor2;

    if (uMix) {
        float positionFactor = adjustedUv.x;
    
        float t = positionFactor;
        float smoothedPosition = t < 0.5 
            ? 4.0 * t * t * t 
            : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
    

        oc1 = mix(uColor1, uColor2, 1. - t);
        oc2 = mix(uColor1, uColor2, t);
    }

    float velocityFactor = uVelocity * uMovementFactor;
    
    // Primary Circle
    float radius = uMovementFactor * uRadius * .25 + (.1 * velocityFactor) + fbm(adjustedUv * 1.0 + uTime * .15) * 0.1;
    float blur = uBlurFactor * (0.2 + (.1 * velocityFactor));
    float shape = smoothstep(radius + blur, radius - blur, dist);
    vec3 primaryColor = mix(uBgColor, oc1, shape * uOpacity);


    // Secondary Circle
    float outShape;
    vec3 secondaryColor = oc2;
    for (int i = 0; i < NUM_POINTS; i++) {

        float fadeFactor = float(i) / float(NUM_POINTS);
        vec2 outP = adjustedUv - uTrail[i] + cornerFactor * cornerWarp;
        float outDist = length(outP);

        float outNoiseFactor = noise(adjustedUv * (4.0 + (4.0 * velocityFactor) - vUv.x * velocityFactor) + uTime * 0.13) * 0.1;
        outDist += outNoiseFactor;

        float outRadius = fadeFactor * uRadius * .35 + (.15 * velocityFactor) + fbm(adjustedUv + uTime * 0.15) * 0.1;
        float outBlur = fadeFactor * uBlurFactor * (0.15 + (.1 * velocityFactor));
        outShape = fadeFactor * smoothstep(outRadius + outBlur, outRadius - outBlur, outDist );
        float fadedShape = mix(shape, outShape, fadeFactor);
        secondaryColor = mix(secondaryColor, mix(uBgColor, oc2, fadedShape), fadeFactor * uOpacity);
        // secondaryColor += mix(uBgColor, oc2, outShape);
    }


    vec3 outColor1 = primaryColor;
    vec3 outColor2 = mix(vec3(1.), secondaryColor, (1. - shape) * uMovementFactor);

    float weight = .5;
    vec3 blended = sqrt(outColor1 * outColor2);
    vec3 blendedColor = mix(uBgColor, mix(outColor1 * outColor2, blended, weight), uMovementFactor);


    vec3 grainedTexColor = blendedColor;
    vec4 texColor = vec4(0.);

    // ----- DISPLACEMENT -----
    if(uIsTexture) {
        
        vec2 texUv = vUv;
        texUv.y /= uAspectRatio / uTextureRatio;

        // Compute distance from mouse
        vec2 mouseDir = normalize(uMouse - uTrail[0]); 
        mouseDir = vec2(-mouseDir.x, -mouseDir.y); 

        vec2 mouseDist = vUv - uMouse;
        vec2 displacement = vec2(0.);
        float displacementStrength = 0.;

        for (int i = 0; i < NUM_POINTS; i++) {

            float fadeFactor = 1. - (float(i) / float(NUM_POINTS));
            float mouseInfluence = smoothstep(0.3 * shape / 2., 0., length(mouseDist * fadeFactor) * 2.5);
            vec2 pointDisplacement = mouseDir * fbm(vUv * (3450.0 * fadeFactor) + uTime * 0.1) * 0.0112 * uMovementFactor * mouseInfluence;
            displacement += pointDisplacement;
            displacementStrength += length(pointDisplacement) * fadeFactor * 10.0;
        }

        texUv += displacement;
        texColor = texture2D(uTexture, texUv);
        
        float grainSize = mix(0.01, 0.2, displacementStrength); 
        float grain = grainNoise(texUv * (10.0 + grainSize), uTime) * displacementStrength;

        float grainMask = step(0.9, displacementStrength) * texColor.a;
        grainedTexColor = texColor.rgb + (grain * grainMask);
    }

    vec3 finalColor = mix(blendedColor, grainedTexColor, texColor.a);

    gl_FragColor = vec4(finalColor, 1.);
}
