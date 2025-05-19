uniform sampler2D u_texture;
uniform sampler2D u_gradient;
uniform vec2 u_mouseN;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_aspect;
uniform float u_strength;
uniform float u_velocity;
uniform float u_size;
uniform float u_id;
uniform float u_radius;
uniform bool u_contain;
uniform float u_progress;
uniform float u_direction;

uniform float u_glitchInterval;
uniform float u_glitchFrequency; 
uniform float u_bands;      

varying vec2 v_uv;

vec2 getContainUV() {
    vec2 uv = v_uv;
    float planeAspect = u_aspect;
    float textureAspect = u_size;

    vec2 scale = vec2(1.0);
    vec2 offset = vec2(0.0);

    if (textureAspect > planeAspect) {
        // Texture is wider – fit width
        scale.y = planeAspect / textureAspect;
        offset.y = (1.0 - scale.y) / 2.0;
    } else {
        // Texture is taller – fit height
        scale.x = textureAspect / planeAspect;
        offset.x = (1.0 - scale.x) / 2.0;
    }

    return (uv - offset) / scale;
}

vec2 getCoverUV() {
    vec2 uv = v_uv;
    float planeAspect = u_aspect;
    float textureAspect = u_size;

    vec2 scale = vec2(1.0);
    vec2 offset = vec2(0.0);

    if (textureAspect > planeAspect) {
        // Texture is wider than container - fit height
        scale.x = planeAspect / textureAspect;
        offset.x = (1.0 - scale.x) * 0.5;
        uv.x = offset.x + uv.x * scale.x;
    } else {
        // Texture is taller than container - fit width
        scale.y = textureAspect / planeAspect;
        offset.y = (1.0 - scale.y) * 0.5;
        uv.y = offset.y + uv.y * scale.y;
    }

    return uv;
}

vec4 getBorderRadius(vec4 color, vec2 uv, float radius) {

    // Normalize coordinates to [0,1] range
    vec2 pos = uv;
    
    // Calculate distance from each corner
    vec2 cornerDist;
    float borderRadius = radius; // Adjust this value to control the radius
    
    // Bottom-left corner
    cornerDist = pos;
    if (cornerDist.x < borderRadius && cornerDist.y < borderRadius) {
        float dist = distance(vec2(borderRadius), cornerDist);
        if (dist > borderRadius) {
            color.a = 0.0;
        }
    }
    
    // Bottom-right corner
    cornerDist = vec2(1.0 - pos.x, pos.y);
    if (cornerDist.x < borderRadius && cornerDist.y < borderRadius) {
        float dist = distance(vec2(borderRadius), cornerDist);
        if (dist > borderRadius) {
            color.a = 0.0;
        }
    }
    
    // Top-left corner
    cornerDist = vec2(pos.x, 1.0 - pos.y);
    if (cornerDist.x < borderRadius && cornerDist.y < borderRadius) {
        float dist = distance(vec2(borderRadius), cornerDist);
        if (dist > borderRadius) {
            color.a = 0.0;
        }
    }
    
    // Top-right corner
    cornerDist = vec2(1.0 - pos.x, 1.0 - pos.y);
    if (cornerDist.x < borderRadius && cornerDist.y < borderRadius) {
        float dist = distance(vec2(borderRadius), cornerDist);
        if (dist > borderRadius) {
            color.a = 0.0;
        }
    }

    return color;
}

// Hash-based random number generator (0–1)
float random(vec2 co) {
    return fract(sin(dot(co.xy ,vec2(12.9898,78.233))) * 43758.5453);
}

void main() {
    // Animate pixelation size: big blocks at start, fine at the end
    
    float minBlocksY = 0.0;   // Big pixels at start
    float maxBlocksY = 80.0;  // Sharp image at end

    float rawStep = mix(64.0, 8.0, u_progress);

    // Snap to nearest lower multiple of 4
    float stepSize = floor(rawStep / 1.0) * 1.0;

    float blockCount = u_resolution.y / stepSize;
    vec2 pixelSize = vec2(u_resolution.y / u_resolution.x, 1.0) / blockCount;

    float blocksY = blockCount;
    float blocksX = blockCount * (u_resolution.x / u_resolution.y);

    // Determine screen-space pixel block coordinates
    vec2 pixelCoord = floor(v_uv / pixelSize);
    vec2 snappedUV = pixelCoord * pixelSize + pixelSize * 0.5;

    // Compute row-based progress + chaos
    float baseY = u_direction == -1.0 ? 1.0 - (pixelCoord.y / blocksY) : pixelCoord.y / blocksY;
    float chaos = random(pixelCoord) * 0.1;       // Up to 10% delay jitter
    float revealThreshold = baseY + chaos;

    // Discard if not revealed yet
    if (revealThreshold > u_progress) {
        discard;
    }

    // UV sampling (image coordinate system)
    vec2 imageUV = getCoverUV();
    if (u_contain) {
        imageUV = getContainUV();
    }

    // Apply pixelation
    vec2 imagePixelSize = vec2(1.0 / blocksX, 1.0 / blocksY);
    vec2 imageCoord = floor(imageUV / imagePixelSize);
    vec2 snappedImageUV = imageCoord * imagePixelSize + imagePixelSize * 0.5;

    // Use full-res UV when fully revealed
    
    if (u_progress >= 1.0) {
        snappedImageUV = imageUV;
    }

    vec4 color = texture2D(u_texture, snappedImageUV);
    
    /*
    // --- NEW GLITCH EFFECT: split into bands and move horizontally ---
    float bandHeight = 1.0 / 8.0;
    int bandIndex = int(floor(v_uv.y / bandHeight));
    float bandOffset;
    
    if (bandIndex == 0) {
        bandOffset = (random(vec2(0.1, 0.0)) - 0.5) * u_strength;
    } else if (bandIndex == 1) {
        bandOffset = (random(vec2(0.2, 1.0)) - 0.5) * u_strength;
    } else if (bandIndex == 2) {
        bandOffset = (random(vec2(0.3, 2.0)) - 0.5) * u_strength;
    } else if (bandIndex == 3) {
        bandOffset = (random(vec2(0.4, 3.0)) - 0.5) * u_strength;
    } else if (bandIndex == 4) {
        bandOffset = (random(vec2(0.5, 4.0)) - 0.5) * u_strength;
    } else if (bandIndex == 5) {
        bandOffset = (random(vec2(0.6, 5.0)) - 0.5) * u_strength;
    } else if (bandIndex == 6) {
        bandOffset = (random(vec2(0.7, 6.0)) - 0.5) * u_strength;
    } else {
        bandOffset = (random(vec2(0.8, 7.0)) - 0.5) * u_strength;
    }
    
    // Create RGB split based on band offset and strength
    vec2 redUV = snappedImageUV + vec2(bandOffset * 2.5, 0.0);
    vec2 greenUV = snappedImageUV + vec2(bandOffset, 0.0);
    vec2 blueUV = snappedImageUV + vec2(bandOffset * 1.5, 0.0);
    
    // Clamp UVs so we don't sample outside texture
    redUV.x = clamp(redUV.x, 0.0, 1.0);
    greenUV.x = clamp(greenUV.x, 0.0, 1.0);
    blueUV.x = clamp(blueUV.x, 0.0, 1.0);


    float r = texture2D(u_texture, redUV).r;
    float g = texture2D(u_texture, greenUV).g;
    float b = texture2D(u_texture, blueUV).b;
    float a = texture2D(u_texture, greenUV).a;
    
    // Combine channels into final color
    vec4 color = vec4(r, g, b, a);

    // You can keep your border radius call here if you want:
    // color = getBorderRadius(color, v_uv, u_radius);
    */

    gl_FragColor = color;
}
