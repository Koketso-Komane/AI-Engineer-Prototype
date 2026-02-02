ai.js
async function interpretObject(description) {
  description = description.toLowerCase();

  if (description.includes("hat") || description.includes("helmet")) {
    return {
      model: "hard_hat.glb",
      summary:
        "A hard hat is commonly used in construction and industrial environments to protect workers from head injuries caused by falling objects."
    };
  }

  if (description.includes("fire extinguisher")) {
    return {
      model: "fire_extinguisher.glb",
      summary:
        "A fire extinguisher is a safety device designed to control or extinguish small fires in emergency situations."
    };
  }

  return {
    model: "default_box.glb",
    summary:
      "This is a generic training object used to demonstrate the AI-powered 3D content generation pipeline."
  };
}
