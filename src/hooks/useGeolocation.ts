import { useEffect,useState } from "react";

interface Coordinates{
  latitude:number;
  longtitude:number;
}

export function useGeolocation(){
  const [coords,setCoords]=useState<Coordinates|null>(null);
  const [error,setError]=useState<string|null>(null);

  useEffect(()=>{
    if(!navigator.geolocation){
      setError("Geolocation is not supported by your browser");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position)=>{
        setCoords({
          latitude:position.coords.latitude,
          longtitude:position.coords.longitude,
        });
      },
      ()=>{
        setError("Unable to retrieve your location");
      }
    );
  }, []);
  return { coords, error };
}