import { useState, useEffect } from "react";

export default function({City}){
  return(
    <>
      {City &&(
        <iframe
          title="map"
          width="100%"
          height="250"
          style={{ border: 0, marginTop: "10px" }}
          loading="lazy"
          src={`https://www.google.com/maps?q=${City}&output=embed`}
        />
      )}
    </>
  );
}