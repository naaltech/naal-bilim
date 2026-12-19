export const pencil = `
float samplePen(vec2 pt){
  // Yüzeye bağlı, yönü hafifçe değişen ince kalem izleri.
  vec2 uv=vec2(pt.x*.12,pt.y*.68+.011*sin(8.*pt.x+pt.y));
  float fade=1.-smoothstep(.5,1.7,256.*fwidth(uv.y));
  vec2 grain=texture2D(paper,uv).rg-.5;
  return fade*(.18*grain.x+.09*grain.y);
}
float strokes(vec3 q,vec3 axis){
  vec3 weight=pow(abs(axis),vec3(3.5));
  weight/=max(.001,weight.x+weight.y+weight.z);
  vec3 t=q*.034;
  return dot(weight,vec3(samplePen(t.zy),samplePen(t.xz+.25),samplePen(t.xy)));
}
`
