export const EARTH_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vUv = uv;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const EARTH_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uDayMap;
  uniform sampler2D uNightMap;
  uniform vec3 uSunDirection;
  uniform vec3 uAtmosphereColor;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec3 normal = normalize(vWorldNormal);
    vec3 sunDir = normalize(uSunDirection);
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);

    vec3 dayColor = texture(uDayMap, vUv).rgb;
    vec3 nightColor = texture(uNightMap, vUv).rgb;

    float sunDot = dot(normal, sunDir);
    float dayFactor = smoothstep(-0.14, 0.2, sunDot);
    float diffuse = max(sunDot, 0.0);

    // Subtle ocean specular glint detected by blue-dominant albedo
    float oceanMask = smoothstep(0.02, 0.16, dayColor.b - max(dayColor.r, dayColor.g) * 0.85);
    vec3 halfVec = normalize(sunDir + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 48.0) * oceanMask * 0.45 * smoothstep(0.0, 0.25, sunDot);

    // Sunlit day hemisphere with clean contrast
    vec3 litDay = dayColor * (0.04 + diffuse * 1.15) + vec3(0.80, 0.92, 1.0) * spec;

    // Crisp warm city lights across the dark hemisphere
    float nightMask = 1.0 - smoothstep(-0.16, 0.05, sunDot);
    vec3 litNight = nightColor * vec3(1.25, 0.92, 0.56) * nightMask * 1.15;

    // Restrained, razor-thin atmospheric scattering at the solar terminator
    float twilight = exp(-pow((sunDot - 0.01) * 15.0, 2.0)) * 0.065;
    vec3 twilightTint = vec3(0.32, 0.58, 0.95) * twilight;

    // World-space Fresnel atmospheric limb scattering biased toward the sunlit side
    float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.6);
    float limbSunWeight = smoothstep(-0.3, 0.45, sunDot);
    vec3 rimGlow = uAtmosphereColor * fresnel * (0.12 + limbSunWeight * 0.85);

    vec3 finalColor = mix(litNight + dayColor * 0.02, litDay, dayFactor) + twilightTint + rimGlow;

    gl_FragColor = vec4(finalColor, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export const ATMOSPHERE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const ATMOSPHERE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uSunDirection;
  uniform float uIntensity;

  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec3 normal = normalize(vWorldNormal);
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    vec3 sunDir = normalize(uSunDirection);

    // BackSide outer shell: dot(-normal, viewDir) is 0.0 at the outer silhouette
    // and increases smoothly inward toward the planet limb -> zero hard outer ring!
    float innerFade = clamp(dot(-normal, viewDir), 0.0, 1.0);
    float glow = pow(innerFade, 4.4) * 2.2;

    float sunSide = smoothstep(-0.45, 0.55, dot(normal, sunDir));
    float alpha = clamp(glow * (0.14 + sunSide * 0.86) * uIntensity, 0.0, 1.0);

    gl_FragColor = vec4(uColor * alpha, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export const STARFIELD_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  uniform float uPixelRatio;

  varying vec3 vColor;

  void main() {
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aSize * uPixelRatio * (120.0 / -mvPosition.z), 1.0, 5.5);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const STARFIELD_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float alpha = smoothstep(0.5, 0.08, dist);
    gl_FragColor = vec4(vColor, alpha * 0.92);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
