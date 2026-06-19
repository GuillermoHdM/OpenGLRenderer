/* ---------------------------------------------------------------------------------------------------------
Copyright (C) 2024 DigiPen Institute of Technology.
Reproduction or disclosure of this file or its contents without the prior written
consent of DigiPen Institute of Technology is prohibited.
Project: cs300_guillermo.hurtado_0
Author: Guillermo Hurtado de Mendoza, guillermo.hurtado, 540000319
Creation date: 28-05-2024
----------------------------------------------------------------------------------------------------------*/
How to use your program:
 W: Make 𝛼 angle smaller. It should move the
camera towards the top of the target.
• S: Make 𝛼 angle greater. It should move the
camera towards the bottom of the target.
• A: Make 𝛽 angle smaller. It should move the
camera towards the left rotating around the
target.
• D: Make 𝛽 angle greater. It should move the
camera towards the left rotating around the
target.
• E: Make 𝑟 greater. It should move the camera
away from the target.
• Q: Make 𝑟 smaller. It should move the camera
closer to the target.
• N: Toggle normal rendering
• T: Reflection and refraction and texture toggle
• F: Toggle face/averaged normal
• M: Toggle wireframe on/off
• +/- or Z/X: Increase/reduce number of slices (4 is the minimum number of slices)

Important parts of the code:
Aplication.cpp: Handles all the reflection and refractgion c++
Skybox shaders handle the skybox
Reflection shaders handle the reflection for the sphere

Known issues and problems:
none