#version 400 
layout (location = 0) in vec3 aPos;

out vec3 UVnt;

uniform mat4 PerspMat;
uniform mat4 CameraMat;

void main()
{
    UVnt = aPos;
    vec4 Result = PerspMat * CameraMat * vec4(aPos, 1.0);
    gl_Position  = Result.xyww;
}