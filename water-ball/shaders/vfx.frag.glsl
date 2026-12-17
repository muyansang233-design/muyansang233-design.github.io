#version 300 es
precision highp float;
precision highp int;
// EFFECT
// SCENE
// PARAMETERS
in vec2 vUV;
in vec3 vPosition;
in float vAlpha, vPower, vFrame;
out vec4 fragColor;
uniform float uTime,uStrength,uNormalStrength,uFoamStrength;
uniform int uCurtainView;
uniform int uDropView;
uniform sampler2D uSceneColor,uBubble,uEyeNormal,uSplash;
uniform sampler2D uNormalA,uNormalB,uWaterColor,uFoamTexture,uWaterAlpha,uDistortionNormal;
float sat(float x){return clamp(x,0.0,1.0);}
vec3 unpackNormal(vec3 c){vec2 xy=c.rg*2.0-1.0;return vec3(xy,sqrt(max(1.0-dot(xy,xy),0.0)));}
vec3 blendNormals(vec3 a,vec3 b){vec3 t=a+vec3(0,0,1),u=b*vec3(-1,-1,1);return normalize(t*dot(t,u)-u*t.z);}
vec3 desaturate(vec3 c,float amount){return mix(c,vec3(dot(c,vec3(.212639,.71516865,.07219232))),amount);}
vec3 screenColor(vec2 offset){return texture(uSceneColor,clamp(gl_FragCoord.xy/uResolution+offset,vec2(.001),vec2(.999))).rgb;}
#if EFFECT_KIND == 2
#define CURTAIN_PLANE_SIZE_CM vec2(196.4692,191.0657)
// CURTAIN
#endif
void main(){
#if EFFECT_KIND == 0
  float opacity=vAlpha*pow(max(texture(uBubble,vUV).r,0.0),1.0);
  vec3 normalTS=unpackNormal(texture(uEyeNormal,(vUV-.5)/1.22+.5).rgb);
  float sphereMask=sat((1.0-length(vUV-.5)/.45)/.00001);
  float ior=mix(1.0,1.33,vAlpha*sphereMask);
  vec3 transmitted=screenColor(normalTS.xy*vec2(1,-1)*(ior-1.0)*.035);
  float coverage=max(opacity,vAlpha*sphereMask);
  if(uDropView==1){
    // Linear texture sample after its source exponent, before particle alpha.
    float sourceMask=pow(max(texture(uBubble,vUV).r,0.0),1.0);
    fragColor=vec4(vec3(sourceMask),1.0);return;
  }
  if(uDropView==2){
    // Decoded tangent normal, using the same source ScaleUVsByCenter wiring.
    fragColor=vec4(normalTS*.5+.5,1.0);return;
  }
  if(uDropView==3){fragColor=vec4(vec3(opacity),1.0);return;}
  if(uDropView==4){
    // Refraction weight = (IOR - 1) / 0.33. Black is IOR 1, white is 1.33.
    fragColor=vec4(vec3(vAlpha*sphereMask),1.0);return;
  }
  if(uDropView==5){
    // The same screen-space offset/coverage as final, with no white emissive.
    fragColor=vec4(transmitted,coverage*uStrength);return;
  }
  if(uDropView==7){
    // ANGLE REFERENCE ONLY: M_VFX_WaterDrop has no connected Fresnel branch.
    // This Schlick reference is never mixed into the original final material.
    vec3 worldNormal=normalize(uRight*normalTS.x-uUp*normalTS.y-uForward*normalTS.z);
    vec3 viewDirection=normalize(uCamera-vPosition);
    float ratio=(1.33-1.0)/(1.33+1.0),f0=ratio*ratio;
    float grazing=1.0-clamp(dot(worldNormal,viewDirection),0.0,1.0);
    float fresnel=f0+(1.0-f0)*pow(grazing,5.0);
    // Display lift only, so the small water F0 remains readable on the page.
    fragColor=vec4(vec3(pow(fresnel,1.0/2.2)),sphereMask);return;
  }
  // Views 0 (normal rendering) and 6 (diagnostic final) use the source output.
  fragColor=vec4(mix(transmitted,displayColor(vec3(1.0)),opacity/max(coverage,.00001)),coverage*uStrength);
#elif EFFECT_KIND == 1
  vec2 tile=vec2(mod(vFrame,2.0),floor(vFrame/2.0));
  vec2 atlasUV=(vUV+tile)*.5;
  float opacity=vAlpha*pow(max(texture(uSplash,atlasUV).r,0.0),vPower);
  fragColor=vec4(displayColor(vec3(1.0)),opacity*uStrength);
#else
  float field=curtainField(vUV,uTime);
  float mask=curtainMaskFromField(vUV,field);
  vec3 sdfNormal=curtainNormalFromField(vUV,field);
  if(uCurtainView==3){
    // Diagnostic only: the actual HeightToNormalSmooth input, in centimeters.
    // Fixed linear display scale: black = 0 cm, white = 10 cm (clipped above).
    // Do not normalize by the current frame or reuse the opacity/cutout mask.
    float height=curtainHeightFromField(field);
    fragColor=vec4(vec3(sat(height/10.0)),1.0);return;
  }
  if(uCurtainView==1){fragColor=vec4(vec3(mask),1.0);return;}
  if(uCurtainView==2){
    vec3 c=mix(vec3(.06,.12,.15),vec3(.23,.8,.7),float(field<0.0));
    c*=.65+.35*cos(field*900.0);
    c=mix(c,vec3(1.0),1.0-smoothstep(0.0,.002,abs(field)));
    fragColor=vec4(c,1.0);return;
  }
  vec3 V=normalize(uCamera-vPosition),vertexN=-uForward;
  vec2 seed=(vUV+uTime*vec2(P_Distortion_Speed_U,P_Distortion_Speed_V))*vec2(P_Distortion_Tile_U,P_Distortion_Tile_V);
  vec2 offset=(texture(uDistortionNormal,seed).rg*2.0-1.0)*P_Distortion_Intensity;
  offset*=mix(vec2(1.0),vec2(dot(V,uRight),dot(V,-uUp)),P_Use_Parallax);
  vec2 waterUV=(vUV+offset+uTime*vec2(P_WaterTexture_U_speed,P_WaterTexture_V_speed))*vec2(P_WaterTexture_Tile_U,P_WaterTexture_Tile_V);
  vec3 detail=blendNormals(unpackNormal(texture(uNormalA,waterUV).rgb),unpackNormal(texture(uNormalB,waterUV).rgb));
  vec3 normalTS=blendNormals(detail,sdfNormal);
  vec3 N=normalize((uRight*normalTS.x-uUp*normalTS.y)*P_NormalScalar*uNormalStrength+vertexN*normalTS.z);
  float grazing=pow(max(1.0-max(dot(N,V),0.0),.0001),5.0),fresnel=.04+.96*grazing;
  vec3 R=reflect(-V,N);
  vec3 water=pow(max(desaturate(texture(uWaterColor,waterUV).rgb,P_WaterTexture_preDesaturation),vec3(0.0)),vec3(P_WaterTexture_Power))*P_WaterTexture_Scalar;
  water*=mix(P_Param,vec3(1.0),pow(fresnel,P_Absorbtion_Fresnel_Power));
  vec3 environment=desaturate(studioEnvironment(R),P_Env_Desaturation)*mix(P_EnvSpecular_Low,P_EnvSpecular_High,pow(fresnel,P_Env_Fresnel));
  float highlight=pow(sat(dot(R,normalize(vec3(-.65,.9,.6)))-P_Specular_Range)/max(1.0-P_Specular_Range,.00001),P_Specular_Power)*P_Specular_Scalar;
  vec2 foamUV=(vUV+offset+uTime*vec2(P_Foam_U_Speed,P_Foam_V_Speed))*vec2(P_FoamTile_U,P_FoamTile_V);
  float foam=pow(max(texture(uFoamTexture,foamUV).r,0.0),P_FoamTexture_Power)*P_FoamTexture_Scalar*uFoamStrength;
  vec3 emissive=(mix(water,vec3(1.0),foam)+environment+highlight*vec3(.32,.36,.37))*mask;
  float textureAlpha=sat(pow(max(texture(uWaterAlpha,waterUV).r,0.0),P_WaterAlpha_Power)*P_WaterAlpha_Scalar);
  float absorption=mix(P_Absorption_opacity,0.0,pow(.01+.99*grazing,P_WaterFresnelAlpha_Power));
  float hemisphere=sat(pow(max(N.y+1.0,0.0),P_HemiSphereAlpha_Range));
  float alpha=sat(((textureAlpha+absorption)*P_Opacity+pow(foam,P_Foam_Power)*P_Foam_Scalar)*hemisphere*mask);
  float ior=mix(mask,mix(1.0,P_Refraction,hemisphere),.5);
  vec3 transmitted=screenColor(normalTS.xy*vec2(1,-1)*(ior-1.0)*.02*mask);
  float coverage=max(mask,alpha);
  fragColor=vec4(mix(transmitted,displayColor(emissive),alpha/max(coverage,.00001)),coverage*uStrength);
#endif
}
