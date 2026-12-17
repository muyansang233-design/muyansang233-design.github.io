// Water-curtain SDF, ported from M_Water Custom node 74.
// Original author: Jan Mroz (jaszunio15), as credited by the supplied code.
// CC BY 3.0: https://creativecommons.org/licenses/by/3.0/
// Original project modifications 2026-10-16: independent layers and controls.
// GLSL port 2026-10-29: M_WaterCurtain_Inst inherited values and plane normal.
// See source/curtain-parameters.json for exact values, pin IDs and provenance.
// uv.y increases downward, matching the original material's TextureCoordinate.
// This include is for GLSL ES 3.00 fragment shaders.

#ifndef CURTAIN_PLANE_SIZE_CM
// Presentation surface size only; not a recovered Niagara renderer dimension.
#define CURTAIN_PLANE_SIZE_CM vec2(100.0)
#endif

const float curtain_UVScale = 1.015957;
const float curtain_TimeSpeed = 1.08799601;
const float curtain_Grid2Merge = 0.0203200001;
const float curtain_BorderWidth = 0.0135199996;
const float curtain_EdgeMin = -1.0;
const float curtain_EdgeMax = 1.0;
const vec3 curtain_InsideColor = vec3(0.0, 0.0, 0.0);
const vec3 curtain_OutsideColor = vec3(1.0, 1.0, 1.0);
const float curtain_Grid1Scale = 16.5760002;
const float curtain_Grid1TimeSpeed = 0.313609987;
const float curtain_Grid1FallSpeed = 1.37598598;
const float curtain_Grid1SwayAmplitude = 0.83039403;
const float curtain_Grid1SwaySpeed = 3.18479109;
const float curtain_Grid1SwayPhase = -0.306627989;
const float curtain_Grid1RangeMin = 0.484802991;
const float curtain_Grid1RangeMax = 1.03119695;
const float curtain_Grid1Shrink = 0.87599802;
const float curtain_Grid1VScale = 1.12800097;
const float curtain_Grid1VOffset = 0.123999998;
const float curtain_Grid1ShiftAmplitude = 0.0232020002;
const float curtain_Grid1ShiftSpeed = 3.42719793;
const float curtain_Grid1CellMerge = 0.600000024;
const float curtain_Grid1JitterAmplitude = 0.149599999;
const float curtain_Grid1JitterSpeed = 5.71199989;
const float curtain_Grid1StretchSpeed = 0.298000008;
const float curtain_Grid1MaxStretch = 1.47759998;
const float curtain_Grid2Scale = 14.6879997;
const float curtain_Grid2TimeSpeed = 0.625606;
const float curtain_Grid2FallSpeed = 1.139189;
const float curtain_Grid2SwayAmplitude = 0.440802008;
const float curtain_Grid2SwaySpeed = 0.787202001;
const float curtain_Grid2SwayPhase = 0.0;
const float curtain_Grid2RangeMin = 0.312000006;
const float curtain_Grid2RangeMax = 0.827198029;
const float curtain_Grid2Shrink = 0.323199004;
const float curtain_Grid2VScale = 0.673587978;
const float curtain_Grid2VOffset = -0.0119989999;
const float curtain_Grid2ShiftAmplitude = 0.0299999993;
const float curtain_Grid2ShiftSpeed = 0.300000012;
const float curtain_Grid2CellMerge = 0.547680974;
const float curtain_Grid2JitterAmplitude = 0.5;
const float curtain_Grid2JitterSpeed = -0.143999994;
const float curtain_Grid2StretchSpeed = 0.00960000046;
const float curtain_Grid2MaxStretch = 1.20000005;
const float curtain_CenterEnabled = 0.0;
const float curtain_MainRadius = 0.200000003;
const float curtain_Grid1Merge = 0.604524016;
const float curtain_WaterHeight_Power = 0.200000003;
const float curtain_WaterHeight_Scalar = 10.0;
const float curtain_Radius = 0.381904006;
const float curtain_Hardness = 0.899999976;
const float curtain_Up = 0.224000007;

float curtainSaturate(float value) { return clamp(value, 0.0, 1.0); }

float curtainField(vec2 uv, float time) {
    const float eps = 0.000001;
    vec2 p = (uv * 2.0 - 1.0) * max(abs(curtain_UVScale), eps);
    float globalTime = time * curtain_TimeSpeed;
    float d = 99999.0;


    for (int layer = 0; layer < 2; ++layer)
    {
        float t = globalTime * (layer == 0 ? curtain_Grid1TimeSpeed : curtain_Grid2TimeSpeed);
        float scale = max(layer == 0 ? curtain_Grid1Scale : curtain_Grid2Scale, 0.001);
        float fallSpeed = layer == 0 ? curtain_Grid1FallSpeed : curtain_Grid2FallSpeed;
        float swayAmplitude = layer == 0 ? curtain_Grid1SwayAmplitude : curtain_Grid2SwayAmplitude;
        float swaySpeed = layer == 0 ? curtain_Grid1SwaySpeed : curtain_Grid2SwaySpeed;
        float swayPhase = layer == 0 ? curtain_Grid1SwayPhase : curtain_Grid2SwayPhase;
        float rangeMin = layer == 0 ? curtain_Grid1RangeMin : curtain_Grid2RangeMin;
        float rangeMax = layer == 0 ? curtain_Grid1RangeMax : curtain_Grid2RangeMax;
        float shrink = layer == 0 ? curtain_Grid1Shrink : curtain_Grid2Shrink;
        float vScale = layer == 0 ? curtain_Grid1VScale : curtain_Grid2VScale;
        float vOffset = layer == 0 ? curtain_Grid1VOffset : curtain_Grid2VOffset;
        float shiftAmplitude = layer == 0 ? curtain_Grid1ShiftAmplitude : curtain_Grid2ShiftAmplitude;
        float shiftSpeed = layer == 0 ? curtain_Grid1ShiftSpeed : curtain_Grid2ShiftSpeed;
        float cellMerge = max(layer == 0 ? curtain_Grid1CellMerge : curtain_Grid2CellMerge, 0.0);
        float jitterAmplitude = clamp(layer == 0 ? curtain_Grid1JitterAmplitude : curtain_Grid2JitterAmplitude, 0.0, 0.5);
        float jitterSpeed = layer == 0 ? curtain_Grid1JitterSpeed : curtain_Grid2JitterSpeed;
        float stretchSpeed = max(layer == 0 ? curtain_Grid1StretchSpeed : curtain_Grid2StretchSpeed, 0.0);
        float maxStretch = clamp(layer == 0 ? curtain_Grid1MaxStretch : curtain_Grid2MaxStretch, 1.0, 3.0);

        // Positive FallSpeed moves the visible pattern down when uv.y increases downwards.
        vec2 movement = vec2(
            sin(t * swaySpeed + swayPhase) * swayAmplitude,
            -t * fallSpeed
        );
        vec2 dotShift = vec2(0.0, vOffset + sin(t * shiftSpeed) * shiftAmplitude);
        float radial = length(p * vec2(1.0, vScale) - dotShift);

        // Equivalent to the screenshot's reversed smoothstep for RangeMin < RangeMax.
        // Equal endpoints become a hard cutoff. Reversed endpoints reverse the envelope.
        float envelope;
        if (abs(rangeMax - rangeMin) <= eps)
            envelope = 1.0 - step(rangeMin, radial);
        else if (rangeMax > rangeMin)
            envelope = 1.0 - smoothstep(rangeMin, rangeMax, radial);
        else
            envelope = smoothstep(rangeMax, rangeMin, radial);

        // Negative radii are intentional: they let dots disappear outside the envelope.
        float radius = envelope - shrink;
        float stretch = min(1.0 + max(t, 0.0) * stretchSpeed, maxStretch);
        vec2 gp = (p + movement) * scale;
        vec2 cellBase = floor(gp);
        float gd = 99999.0;


        for (int x = -1; x <= 1; ++x)
        {

            for (int y = -3; y <= 3; ++y)
            {
                // Screenshot: 3 x 3. Optional stretch retains the original 3 x 7 search.
                if (stretch <= 1.0 && abs(y) > 1)
                    continue;

                vec2 cell = cellBase + vec2(x, y);
                float hash = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
                float phase = hash * 532.121 + t * jitterSpeed;
                vec2 center = cell + vec2(sin(phase), cos(phase)) * jitterAmplitude + 0.5;
                vec2 delta = gp - center;
                delta.y /= stretch;
                float sd = length(delta) - radius;

                if (cellMerge > eps)
                {
                    float h = curtainSaturate((gd - sd) / cellMerge * 0.5 + 0.5);
                    gd = mix(gd, sd, h) - h * (1.0 - h) * cellMerge;
                }
                else
                    gd = min(gd, sd);
            }
        }
        gd /= scale;

        if (layer == 0)
        {
            d = gd;
            // The screenshot disables this circle. It is retained as an optional old feature.
            if (curtain_CenterEnabled > 0.5)
            {
                float centerDistance = length(p) - curtain_MainRadius;
                float merge = max(curtain_Grid1Merge, 0.0);
                if (merge > eps)
                {
                    float h = curtainSaturate((centerDistance - d) / merge * 0.5 + 0.5);
                    d = mix(centerDistance, d, h) - h * (1.0 - h) * merge;
                }
                else
                    d = min(centerDistance, d);
            }
        }
        else
        {
            float merge = max(curtain_Grid2Merge, 0.0);
            if (merge > eps)
            {
                float h = curtainSaturate((d - gd) / merge * 0.5 + 0.5);
                d = mix(d, gd, h) - h * (1.0 - h) * merge;
            }
            else
                d = min(d, gd);
        }
    }
    return d;
}

float curtainSdfMaskFromField(float field) {
    float edgeA = curtain_EdgeMin * abs(curtain_BorderWidth);
    float edgeB = curtain_EdgeMax * abs(curtain_BorderWidth);
    float positive;
    if (abs(edgeB - edgeA) <= 0.000001)
        positive = step(edgeA, field);
    else if (edgeB > edgeA)
        positive = smoothstep(edgeA, edgeB, field);
    else
        positive = 1.0 - smoothstep(edgeB, edgeA, field);
    // Original InsideColor and OutsideColor are grayscale: RGB all match.
    vec3 originalReturn = mix(curtain_InsideColor, curtain_OutsideColor, positive);
    return curtainSaturate(1.0 - originalReturn.r); // OneMinus 180 -> Saturate 200.
}

float curtainSdfMask(vec2 uv, float time) {
    return curtainSdfMaskFromField(curtainField(uv, time));
}

float curtainCenterCutout(vec2 uv) {
    // SphereMask 308, with Radius/Hardness connected (Hardness is 0..1).
    float distanceToCenter = length(uv + vec2(0.0, curtain_Up) - vec2(0.5));
    return curtainSaturate(
        (1.0 - distanceToCenter / max(curtain_Radius, 0.00001)) /
        max(1.0 - curtain_Hardness, 0.00001));
}

float curtainMaskFromField(vec2 uv, float field) {
    // WaterCurtainMask: 163 * (1 - SphereMask 308) -> Saturate 199.
    return curtainSaturate(curtainSdfMaskFromField(field) * (1.0 - curtainCenterCutout(uv)));
}

float curtainMask(vec2 uv, float time) {
    return curtainMaskFromField(uv, curtainField(uv, time));
}

float curtainHeightFromField(float field) {
    // Nodes 126 -> 97 -> 185 -> 128, before HeightToNormalSmooth 93.
    return pow(max(-field, 0.0), curtain_WaterHeight_Power) * curtain_WaterHeight_Scalar;
}

#ifndef CURTAIN_VERTEX
vec3 curtainNormalFromField(vec2 uv, float field) {
    // HeightToNormalSmooth's derivative construction on a planar UV reference.
    // Original function takes actual world position and world vertex normals;
    // this self-contained preview uses the documented plane size in centimeters.
    vec3 basePosition = vec3(uv * CURTAIN_PLANE_SIZE_CM, 0.0);
    vec3 displacedPosition = basePosition + vec3(0.0, 0.0, curtainHeightFromField(field));
    vec3 baseCross = cross(dFdx(basePosition), dFdy(basePosition));
    vec3 displacedCross = cross(dFdx(displacedPosition), dFdy(displacedPosition));
    float baseLength = length(baseCross);
    float displacedLength = length(displacedCross);
    if (baseLength < 1e-12 || displacedLength < 1e-12) return vec3(0.0, 0.0, 1.0);
    // Orient to the UV tangent frame regardless of framebuffer Y convention.
    float orientation = baseCross.z < 0.0 ? -1.0 : 1.0;
    vec3 baseNormal = baseCross / baseLength * orientation;
    vec3 displacedNormal = displacedCross / displacedLength * orientation;
    return normalize(displacedNormal - baseNormal + vec3(0.0, 0.0, 1.0));
}

vec3 curtainNormal(vec2 uv, float time) {
    return curtainNormalFromField(uv, curtainField(uv, time));
}
#endif
