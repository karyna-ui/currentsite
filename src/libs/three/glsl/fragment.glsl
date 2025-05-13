uniform sampler2D u_texture;
uniform sampler2D u_gradient;
uniform vec2 u_mouse;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_aspect;
uniform float u_strength;
uniform float u_velocity;
uniform float u_size;
uniform float u_id;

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

void main() {
    
    vec2 containUV = getContainUV();

    vec4 color = texture2D(u_texture, containUV);
    gl_FragColor = color;
}
