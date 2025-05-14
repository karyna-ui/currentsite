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
uniform bool u_heatmap;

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


void main() {
    vec2 imageUV = getCoverUV();
    if (u_contain == true) { imageUV = getContainUV(); }
   
    vec4 color = texture2D(u_texture, imageUV);

    if (u_heatmap == true) {
        vec4 heatMap = texture2D(u_gradient, imageUV);

        vec2 mousePos = u_mouseN;
        //float pixelSize = 0.05; // Size of each pixel cell
        float pixelSize = 0.025 / u_aspect; 
        float cellSize = pixelSize;

        vec2 pixelatedUV = floor(imageUV / cellSize) * cellSize;
        
        // Add displacement based on mouse position and velocity
        float displacementStrength = 0. * u_velocity;
        vec2 displacement = normalize(pixelatedUV - mousePos) * displacementStrength;
        

        float dist = distance(pixelatedUV, mousePos);
        float radius = u_radius * u_velocity;
        float mask = step(dist, radius); // Hard edge for pixelated look
        
        // Apply noise to create more interesting pixelated effect
        float noise = fract(sin(dot(pixelatedUV, vec2(12.9898, 78.233))) * 43758.5453);
        mask *= step(0.12 * u_velocity, noise); // Add some random holes in the mask
        
        color = mix(color, heatMap, mask);
        
        // Apply displacement to affected areas
        if (mask > 0.0 && dist > radius * 0.5) {
            color = texture2D(u_texture, imageUV + displacement);
        }
    }

    gl_FragColor = getBorderRadius(color, v_uv, 0.035);
}
