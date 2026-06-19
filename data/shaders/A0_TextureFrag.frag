#version 400
in vec3 color;
uniform sampler2D TEXTURE;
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
   else
   {
	   vec4 OUTCOL = texture(TEXTURE, UV);
      outputColor = vec4(OUTCOL[0],OUTCOL[1], OUTCOL[2], 1.0f);
   }

}