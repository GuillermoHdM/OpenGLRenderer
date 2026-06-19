#version 400
in vec3 color;
in vec2 UV;
in vec3 Normal;
out vec4 outputColor;
uniform int IsNormal;
void main()
{
	if(IsNormal == 1)
	{
		outputColor = vec4(1.0f, 1.0f, 1.0f, 1.0f); 
	}
	if(IsNormal == 0)
	{
		outputColor = vec4(Normal.x, Normal.y, Normal.z, 1.0f);
	}
}