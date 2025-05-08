uniform sampler2D u_texture;
uniform sampler2D u_gradient;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_aspect;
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

    // Optional: discard pixels outside the UV bounds
    /*
    if (containUV.x < 0.0 || containUV.x > 1.0 || containUV.y < 0.0 || containUV.y > 1.0) {
        discard;
    }
    */

    // Sample the texture and apply gradient
    vec4 color = texture2D(u_texture, containUV);
    float luminance = color.r;

    vec2 gradientUV = vec2(luminance, 0.5);
    // gradientUV.x += gradientUV.y;
    
    vec4 gradientColor = texture2D(u_gradient, gradientUV);

    gl_FragColor = vec4(gradientColor.rgb, color.a);
}
