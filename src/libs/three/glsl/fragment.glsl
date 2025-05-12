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
    

    // Calculate UVs to fit texture properly
    vec2 containUV = getContainUV();

    // Convert mouse position to normalized UV coordinates
    vec2 mouseUV = u_mouse;

    // Size of the pixelation square (in UV units)
    float squareSize = .35 * u_velocity;  // You can adjust this to change the size of the square

    // Pixelation size (smaller = more pixelated)
    float pixelSize = 0.05;  // You can adjust this to change the pixelation intensity

    // Calculate the offset from the mouse in UV space
    vec2 offset = containUV - mouseUV;

    // Apply pixelation if the pixel is inside the square area around the mouse
    if (abs(offset.x) < squareSize * 0.5 && abs(offset.y) < squareSize * 0.5) {
        // Quantize UVs to create pixelation effect within the square area
        containUV = mouseUV + floor((containUV - mouseUV) / pixelSize) * pixelSize;
    }

    // Sample the texture and apply color
    vec4 color = texture2D(u_texture, containUV);
    gl_FragColor = color;
}
