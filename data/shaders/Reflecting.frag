#version 400
in vec3 color;
uniform samplerCube ENVIROMENT;
in vec2 UV;
in vec3 Normal;
in vec3 PositionModel;

out vec4 outputColor;
uniform int IsNormal;
uniform vec3 CameraPos;
uniform float Reflector;

void main()
{
   if(IsNormal == 1)
	{
		outputColor = vec4(1.0f, 1.0f, 1.0f, 1.0f); 
	}
   else
   {
      vec3 View = normalize(PositionModel - CameraPos);
      vec3 Reflection = reflect(View, normalize(Normal));
      vec3 Refractor = refract(View, normalize(Normal), 1/Reflector);
      vec3 OUTCOL;
      if(Reflector == 0)
      {
	      OUTCOL = texture(ENVIROMENT, Reflection).rgb;
      }
      else
      {
	      OUTCOL = texture(ENVIROMENT, Refractor).rgb;
      }
      outputColor = vec4(OUTCOL.r,OUTCOL.g, OUTCOL.b, 1.0f);
   }

}