#version 300 es
precision highp float;
precision highp int;
// EFFECT
// PARAMETERS
layout(location=0) in vec2 aUV;
uniform mat4 uViewProjection;
uniform vec3 uCamera, uRight, uUp, uForward;
uniform float uTime,uDisplacement;
uniform int uSpriteInspect;
uniform int uDropView;
uniform float uDropAge;
uniform sampler2D uGradation,uVertexNoise,uDistortionNormal;
out vec2 vUV;
out vec3 vPosition;
out float vAlpha, vPower, vFrame;
#if EFFECT_KIND == 2
#define CURTAIN_VERTEX
// CURTAIN
#endif
float hash(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453); }
float curveSegment(float age, vec2 a, vec2 b, float tangentA, float tangentB) {
  float span=b.x-a.x, t=clamp((age-a.x)/span,0.0,1.0), t2=t*t, t3=t2*t;
  return (2.0*t3-3.0*t2+1.0)*a.y+(t3-2.0*t2+t)*span*tangentA
    +(-2.0*t3+3.0*t2)*b.y+(t3-t2)*span*tangentB;
}
// Browser replacement for Niagara's engine curl-noise resource: analytic,
// divergence-free field. Source strength/frequency and gravity are retained.
vec3 curlField(vec3 p) {
  return vec3(-sin(p.y)-cos(p.z), -sin(p.z)-cos(p.x), -sin(p.x)-cos(p.y)) * 0.5;
}
void main() {
  vUV=aUV; vFrame=0.0; vPower=1.0; vAlpha=1.0;
#if EFFECT_KIND == 0
  if(uDropView>0){
    // Diagnostic geometry only: retain the material UVs and source alpha curve,
    // while holding one square quad still to preserve the source texture aspect.
    float normalizedAge=clamp(uDropAge,0.0,1.0);
    vAlpha=1.0-smoothstep(0.00880952,1.0,normalizedAge);
    vec2 diagnosticSize=gl_InstanceID==0?vec2(2.4):vec2(0.0);
    vec2 diagnosticCorner=(aUV-0.5)*diagnosticSize*vec2(1.0,-1.0);
    vPosition=vec3(0.0,-.03,0.0)+uRight*diagnosticCorner.x+uUp*diagnosticCorner.y;
    gl_Position=uViewProjection*vec4(vPosition,1.0);
    return;
  }
#endif
  vec3 center; vec2 size; float rotation=0.0;
#if EFFECT_KIND == 2
  // Non-uniform InitializeParticle size; lifetime death is disabled.
  center=vec3(0.0,-13.45312/50.0,0.0);
  size=vec2(196.4692,191.0657)/50.0;
#else
  float lifetime=EFFECT_KIND==0 ? 1.16918087 : 1.0;
  float rate=EFFECT_KIND==0 ? 30.0 : 120.0;
  float capacity=EFFECT_KIND==0 ? 36.0 : 120.0;
  float phase=float(gl_InstanceID)/rate, period=capacity/rate;
  float generation=floor((uTime-phase)/period);
  float age=uTime-phase-generation*period;
  if(uSpriteInspect==1){age=mod(uTime,lifetime);generation=floor(uTime/lifetime);}
  float normalizedAge=clamp(age/lifetime,0.0,1.0);
  float seed=float(gl_InstanceID)+generation*173.0+71.0;
  float y=hash(seed+1.0)*2.0-1.0, phi=hash(seed+2.0)*6.28318530718;
  float radial=sqrt(max(0.0,1.0-y*y));
  center=vec3(radial*cos(phi),y,radial*sin(phi));
  // Static-mesh sphere sampling followed by KillParticles(UV.y < 0.5).
  float alive=(y<=0.0 && age<lifetime) ? 1.0 : 0.0;
  if(uSpriteInspect==1)alive=1.0;
  vec3 bitangent=vec3(y*cos(phi),-radial,y*sin(phi));
  vec3 velocity=bitangent*hash(seed+3.0)*(10.0/50.0);
  vec3 gravity=vec3(0.0,(EFFECT_KIND==0 ? -200.0 : -350.0)/50.0,0.0);
  // Fixed 60 Hz integration is deterministic when the timeline is scrubbed.
  for(int stepIndex=0;stepIndex<72;stepIndex++) {
    float dt=clamp(age-float(stepIndex)/60.0,0.0,1.0/60.0);
    if(dt<=0.0)break;
    velocity+=(gravity+curlField(center*(50.0/40.0))*(20.0/50.0))*dt;
    center+=velocity*dt;
  }
  if(EFFECT_KIND==0) {
    size=(7.0/50.0)*vec2(normalizedAge,normalizedAge*1.5);
    vAlpha=(1.0-smoothstep(0.00880952,1.0,normalizedAge))*alive;
  } else {
    float scale=normalizedAge<0.216446355
      ? curveSegment(normalizedAge,vec2(0.0),vec2(.216446355,.575806797),4.178524,1.117920)
      : curveSegment(normalizedAge,vec2(.216446355,.575806797),vec2(1.0),1.117920,.02238598);
    size=vec2(50.0/50.0*scale);
    vAlpha=(1.0-smoothstep(0.0,0.6671466,normalizedAge))*alive;
    rotation=(hash(seed+4.0)*360.0+(hash(seed+5.0)*40.0-20.0)*age)*0.01745329252;
    // Random quadrant chosen at spawn; SubUV is not animated in this emitter.
    vFrame=floor(hash(seed+6.0)*4.0);
    float curve=mix(-0.0352941155,0.9176470637,clamp((normalizedAge-0.5031979084)/(1.002096653-0.5031979084),0.0,1.0));
    vPower=mix(1.0,4.0,curve);
  }
  size*=alive;
  // Isolated material inspection: hold one particle in frame and magnify it.
  // Age curves and shading stay identical; emitter views retain source sizes.
  if(uSpriteInspect==1){center=vec3(0.0,-.03,0.0);size*=EFFECT_KIND==0?12.0:2.0;}
#endif
  vec2 corner=(aUV-0.5)*size*vec2(1.0,-1.0);
  corner=mat2(cos(rotation),sin(rotation),-sin(rotation),cos(rotation))*corner;
  vPosition=center+uRight*corner.x+uUp*corner.y;
#if EFFECT_KIND == 2
  // Niagara Sprite geometry stays a quad. The source WPO is evaluated at its
  // four corners; the SDF interior does not invent additional mesh vertices.
  vec3 n=-uForward,V=normalize(uCamera-vPosition);
  vec2 seed=(aUV+uTime*vec2(P_Distortion_Speed_U,P_Distortion_Speed_V))*vec2(P_Distortion_Tile_U,P_Distortion_Tile_V);
  vec2 offset=(textureLod(uDistortionNormal,seed,0.0).rg*2.0-1.0)*P_Distortion_Intensity;
  offset*=mix(vec2(1.0),vec2(dot(V,uRight),dot(V,-uUp)),P_Use_Parallax);
  // Same requested global-UV extension as the sphere: warp both WPO samples.
  vec2 uvA=(aUV+vec2(1.0)+offset+uTime*vec2(P_WaterVertex_Speed_U,P_WaterVertex_Speed_V))*vec2(P_VertexTexture_U,P_VertexTexture_V);
  vec2 uvB=(aUV+offset+uTime*vec2(P_WaterVertexNoise_U_Speed,P_WaterVertexNoise_V_Speed))*vec2(P_WaterVertexNoise_U,P_WaterVertexNoise_V);
  vec3 h=pow(textureLod(uGradation,uvA,0.0).rgb,vec3(P_Vertex_Power))*P_Vertex_Scalar
    +pow(textureLod(uVertexNoise,uvB,0.0).rgb,vec3(P_WaterVertexNoise_Power))*P_WaterTextureNoise_Scalar-1.0;
  float poleMask=1.0-smoothstep(P_VertexMaskRange,1.0,n.y)-smoothstep(P_VertexMaskRange,1.0,-n.y);
  vPosition+=n*h*poleMask*curtainMask(aUV,uTime)*.02*uDisplacement;
#endif
  gl_Position=uViewProjection*vec4(vPosition,1.0);
}
