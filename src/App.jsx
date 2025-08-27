import React from "react";
import Lottie from "lottie-react";
import parrotAnimation from "./assets/birds.json";
import "./App.css";

export default function App() {
  return (
    <div className="container">
      <div className="text-container">
        <h1 className="love-text">
          Te amor Mirley, Eres mi mas grande tesoro, mi mas grande orgullo y mi mas grande amor
        </h1>
        <p className="love-text-p">
          Desde que te conoci mi vida obtuvo un mejor significado, comence a ser mejor persona y de verdad que me has inspirado a ser mejor en lo que hago, desde el fondo de mi alma te deseo lo mejor y te doy mi mas grande amor, te amo tanto, eres lo mejor que 
          me ha pasado eres mi razon de ser. Gracias por amarme y por quererme tanto, te amo con todo mi corazon y mi alma.
        </p>
      </div>

      <div className="parrot-container">
        <Lottie
          animationData={parrotAnimation}
          loop={true}
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      <div className="sparkles">
        <span>✨</span>
        <span>✨</span>
        <span>✨</span>
      </div>
    </div>
  );
}
