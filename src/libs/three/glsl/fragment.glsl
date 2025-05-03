uniform sampler2D u_texture;
uniform sampler2D u_gradient;
uniform float u_time;
uniform float u_id;
varying vec2 v_uv;

const vec3 BACKGROUND_COLOR = vec3(0.129, 0.0078, 0.459); // 210175 converted to RGB
const vec3 GRADIENT_01 = vec3(0.356, 0.129, 0.831); // 5b21d4 converted to RGB
const vec3 GRADIENT_02 = vec3(0.345, 0.498, 0.800); // 587fcc converted to RGB

/*
vec3 getColor(float luminosity) {
    
    if(luminosity >= .4 && luminosity < .5) return GRADIENT_01;
    else if(luminosity >= .5 && luminosity < .6) return GRADIENT_02;
    return BACKGROUND_COLOR;
}
*/

void main() {
    vec2 uv = v_uv;
    vec4 color = texture2D(u_texture, uv);

    float luminance = color.r;
    vec4 gradientColor = texture2D(u_gradient, vec2(luminance, 0.5));

    gl_FragColor = vec4(gradientColor.rgb, color.a);
}