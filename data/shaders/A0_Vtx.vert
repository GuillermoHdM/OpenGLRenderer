	#version 400
	layout(location = 0) in vec4 aPosition;
	layout(location = 1) in vec3 aColor;
	layout(location = 2) in vec2 aUV;
	layout(location = 3) in vec3 normal;
	uniform mat4 M2W;
	uniform mat4 perspective;
	uniform mat4 camera;
	out vec3 color;
	out vec2 UV;
	out vec3 Normal;
	void main()
	{
	   gl_Position = perspective * (camera*  (M2W * aPosition)) ;
	   color = aColor;
	   UV = aUV;
	   Normal = normal;
	}