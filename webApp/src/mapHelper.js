
export async function geocodeAddress(address){
  // TODO: plug real provider; dummy returns NYC-ish coords for demo
  if(!address) return [40.7128, -74.0060]
  return [40.7128 + Math.random()*0.05, -74.0060 + Math.random()*0.05]
}
