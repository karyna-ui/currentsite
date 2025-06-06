#ifdef GL_ES
precision highp float;
#endif

uniform sampler2D u_texture;
uniform sampler2D u_gradient;
uniform vec2 u_mouseN;
uniform float u_velocity;
uniform float u_size;
uniform float u_radius;
uniform bool u_contain;
uniform bool u_heatmap;
uniform bool u_lightMode;

varying vec2 v_uv;

vec2 getContainUV() {
    vec2 uv = v_uv;
    float planeAspect = 1.0;   // Adjust as needed or pass uniforms
    float textureAspect = 1.0; // Adjust as needed or pass uniforms

    vec2 scale = vec2(1.0);
    vec2 offset = vec2(0.0);

    if (textureAspect > planeAspect) {
        scale.y = planeAspect / textureAspect;
        offset.y = (1.0 - scale.y) / 2.0;
    } else {
        scale.x = textureAspect / planeAspect;
        offset.x = (1.0 - scale.x) / 2.0;
    }

    return (uv - offset) / scale;
}

vec2 getCoverUV() {
    vec2 uv = v_uv;
    float planeAspect = u_size;   // Adjust as needed or pass uniforms
    float textureAspect = 1.0; // Adjust as needed or pass uniforms

    vec2 scale = vec2(1.0);
    vec2 offset = vec2(0.0);

    if (textureAspect > planeAspect) {
        scale.x = planeAspect / textureAspect;
        offset.x = (1.0 - scale.x) * 0.5;
        uv.x = offset.x + uv.x * scale.x;
    } else {
        scale.y = textureAspect / planeAspect;
        offset.y = (1.0 - scale.y) * 0.5;
        uv.y = offset.y + uv.y * scale.y;
    }

    return uv;
}

// Alpha blending "over" compositing function
vec4 blendOver(vec4 A, vec4 B) {
    float outAlpha = B.a + A.a * (1.0 - B.a);
    // Avoid division by zero when outAlpha == 0
    vec3 outColor = (outAlpha < 0.0001) ? vec3(0.0) : (B.rgb * B.a + A.rgb * A.a * (1.0 - B.a)) / outAlpha;
    return vec4(outColor, outAlpha);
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
    if (u_contain) {
        imageUV = getContainUV();
    }

    vec4 color = texture2D(u_texture, imageUV);

    if(u_lightMode) {
        color.rgb = vec3(0.10196, 0.10196, 0.10196); // #1a1a1a
    }

    if (u_heatmap) {
        vec4 heatMap = texture2D(u_gradient, imageUV);

        float dist = distance(imageUV, u_mouseN);
        float radius = u_radius * u_velocity * .65;

        float blur = radius * 0.5; // softness of edge
        float mask = smoothstep(radius + blur, radius - blur, dist);

        // Multiply heatMap alpha by mask to fade it in smoothly
        vec4 heatMapMasked = vec4(heatMap.rgb, heatMap.a * mask);
        heatMapMasked.a *= u_velocity;

        // Blend heatMap over color properly respecting alpha
        color = blendOver(color, heatMapMasked);
    }

    //gl_FragColor = color;
    gl_FragColor = getBorderRadius(color, v_uv, 0.035);
}