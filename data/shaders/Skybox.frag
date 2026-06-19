#version 400 
out vec4 FragColor;

in vec3 UVnt;

uniform samplerCube skybox;

void main()
{    
    FragColor = texture(skybox, UVnt);
}