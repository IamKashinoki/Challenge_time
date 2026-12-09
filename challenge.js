"use strict";

// Available species for the first version of the character creator.
const SPECIES = ["Elf", "Demon", "Centaur"];

// Represents one character created by the user.
class Challenger {
  constructor(name, species, witchcraft, age = 20, eyeColor = "emerald") {
    this.id = crypto.randomUUID();
    this.name = name;
    this.species = species;
    this.witchcraft = witchcraft;
    this.age = age;
    this.eyeColor = eyeColor;
  }
}

// Keep the first version's domain model in one predictable namespace.
window.ChallengeTime = {
  SPECIES,
  Challenger
};
