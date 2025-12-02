// Insert full data here
export const data = {
  electricity: {
    "Simple phenomena of magnetism": {
      summary:
        "Magnets have two poles: north and south. Like poles repel while unlike poles attract. Magnetic materials such as iron, nickel, and cobalt can be magnetised and demagnetised. Magnetic fields are invisible regions where magnetic forces act, represented by field lines pointing from the north pole to the south pole. Permanent magnets retain magnetism while temporary magnets lose magnetism easily. The Earth acts like a giant magnet with its own magnetic field.",
      questions: [
        {
          q: "Which statement best describes magnetic poles?",
          options: [
            "Like poles repel, unlike poles attract",
            "Like poles attract, unlike poles repel",
            "All poles attract each other"
          ],
          answer: 0
        },
        {
          q: "Which of the following is a magnetic material?",
          options: ["Aluminium", "Copper", "Iron"],
          answer: 2
        },
        {
          q: "Magnetic field lines go:",
          options: ["South to North", "North to South", "Random directions"],
          answer: 1
        },
        {
          q: "A permanent magnet:",
          options: [
            "Loses magnetism easily",
            "Retains magnetism for a long time",
            "Is attracted only to plastic"
          ],
          answer: 1
        },
        {
          q: "The Earth behaves like:",
          options: [
            "A giant magnet",
            "An electromagnet",
            "A non-magnetic object"
          ],
          answer: 0
        }
      ]
    },

    "Electrical quantities": {
      summary:
        "Electrical quantities describe how electric circuits operate. Current is the rate of flow of electric charge and is measured in amperes (A). Voltage, also called potential difference, is the energy transferred per unit charge and is measured in volts (V). Resistance opposes the flow of current and is measured in ohms (Ω). Ohm’s law relates voltage, current, and resistance using V = IR. These quantities determine how energy is transferred and used within electrical devices.",
      questions: [
        {
          q: "Current is defined as:",
          options: [
            "Energy per charge",
            "Rate of flow of charge",
            "Force on electrons"
          ],
          answer: 1
        },
        {
          q: "Voltage is measured in:",
          options: ["Volts", "Amperes", "Watts"],
          answer: 0
        },
        {
          q: "Resistance is:",
          options: [
            "The energy used by a circuit",
            "How strongly a material opposes current",
            "Equal to voltage times current"
          ],
          answer: 1
        },
        {
          q: "Ohm’s law is:",
          options: ["V = IR", "P = IV", "F = ma"],
          answer: 0
        },
        {
          q: "The unit of current is:",
          options: ["Ohm", "Volt", "Ampere"],
          answer: 2
        }
      ]
    },

    "Electric circuits": {
      summary:
        "Electric circuits consist of components connected to allow current to flow. Series circuits have components connected one after another, sharing the same current but splitting voltage. Parallel circuits have multiple branches, allowing current to divide while voltage across each branch stays equal. Ammeters measure current and are connected in series, whereas voltmeters measure potential difference and are connected in parallel. Circuit diagrams use standard symbols to represent components.",
      questions: [
        {
          q: "In a series circuit, current:",
          options: [
            "Is the same everywhere",
            "Splits into branches",
            "Does not flow"
          ],
          answer: 0
        },
        {
          q: "In a parallel circuit, voltage across each branch:",
          options: ["Is the same", "Is zero", "Varies randomly"],
          answer: 0
        },
        {
          q: "An ammeter is connected:",
          options: ["In parallel", "In series", "At any point"],
          answer: 1
        },
        {
          q: "A voltmeter measures:",
          options: ["Current", "Resistance", "Potential difference"],
          answer: 2
        },
        {
          q: "Parallel circuits allow:",
          options: [
            "One path for current",
            "Multiple paths for current",
            "No current flow"
          ],
          answer: 1
        }
      ]
    },

    "Electrical safety": {
      summary:
        "Electrical safety protects users from electric shock and fire hazards. Fuses and circuit breakers interrupt current when it becomes too large. The earth wire in appliances provides a safe path for fault currents, preventing electric shock. Insulation covers wires to prevent accidental contact. Residual current devices (RCDs) rapidly disconnect the circuit if current leaks to earth. Proper handling and maintenance of electrical devices help avoid accidents.",
      questions: [
        {
          q: "The purpose of a fuse is to:",
          options: [
            "Increase voltage",
            "Break the circuit if current becomes too high",
            "Store charge"
          ],
          answer: 1
        },
        {
          q: "The earth wire:",
          options: [
            "Carries the working current",
            "Prevents electric shock",
            "Is not needed in appliances"
          ],
          answer: 1
        },
        {
          q: "RCDs work by detecting:",
          options: ["Changes in temperature", "Current leakage", "High voltage"],
          answer: 1
        },
        {
          q: "Insulation on wires is used to:",
          options: [
            "Decorate the cable",
            "Prevent contact with live wires",
            "Reduce resistance"
          ],
          answer: 1
        },
        {
          q: "A blown fuse indicates:",
          options: ["Normal operation", "A fault in the appliance", "Low current"],
          answer: 1
        }
      ]
    },

    "Electromagnetic effects": {
      summary:
        "When current flows through a wire, it produces a magnetic field. Coiling the wire strengthens the field, creating an electromagnet. Electromagnets are used in relays, motors, bells, and cranes. Electric motors work by forces on current-carrying conductors in magnetic fields, producing rotation. Electromagnetic induction occurs when a conductor cuts magnetic field lines, generating voltage. Generators convert mechanical energy into electrical energy using this principle.",
      questions: [
        {
          q: "A current-carrying wire produces:",
          options: ["A magnetic field", "Light", "Sound"],
          answer: 0
        },
        {
          q: "Electromagnets are made stronger by:",
          options: ["Cooling the wire", "Adding more coils", "Using plastic cores"],
          answer: 1
        },
        {
          q: "Electric motors rely on:",
          options: [
            "Refraction of light",
            "Forces on current in magnetic fields",
            "Nuclear reactions"
          ],
          answer: 1
        },
        {
          q: "Electromagnetic induction occurs when:",
          options: [
            "A conductor cuts magnetic field lines",
            "A battery is connected to a bulb",
            "A circuit is open"
          ],
          answer: 0
        },
        {
          q: "Generators convert:",
          options: [
            "Chemical energy to sound energy",
            "Mechanical energy to electrical energy",
            "Heat to nuclear energy"
          ],
          answer: 1
        }
      ]
    }
  },

  nuclear: {
    "The nuclear model of the atom": {
      summary:
        "The atom consists of a small, dense nucleus containing protons and neutrons, surrounded by electrons in shells. Most of the atom is empty space. Protons carry a positive charge, electrons a negative charge, and neutrons are neutral. The atomic number is the number of protons, while the mass number is the total of protons and neutrons. Electrons move in fixed energy levels, and transitions between levels involve absorption or emission of energy.",
      questions: [
        {
          q: "The nucleus contains:",
          options: [
            "Electrons only",
            "Protons and neutrons",
            "Protons and electrons"
          ],
          answer: 1
        },
        {
          q: "Most of an atom is:",
          options: ["Nucleus", "Solid matter", "Empty space"],
          answer: 2
        },
        {
          q: "The atomic number is:",
          options: [
            "Protons + neutrons",
            "Number of electrons",
            "Number of protons"
          ],
          answer: 2
        },
        {
          q: "Electrons orbit the nucleus in:",
          options: ["Random paths", "Fixed energy levels", "Straight lines"],
          answer: 1
        },
        {
          q: "A neutron has:",
          options: ["Positive charge", "Negative charge", "No charge"],
          answer: 2
        }
      ]
    },

    Radioactivity: {
      summary:
        "Radioactivity is the spontaneous emission of radiation from unstable nuclei. The main types are alpha, beta, and gamma radiation. Alpha particles are heavy and highly ionising but have low penetration. Beta particles are fast electrons with moderate penetration. Gamma radiation is highly penetrating electromagnetic radiation. Radioactive decay is random and cannot be predicted. Half-life is the time taken for half the radioactive nuclei in a sample to decay.",
      questions: [
        {
          q: "Alpha particles are:",
          options: [
            "Highly penetrating",
            "Helium nuclei",
            "Electromagnetic waves"
          ],
          answer: 1
        },
        {
          q: "Beta particles are:",
          options: ["Fast-moving electrons", "Protons", "Neutrons"],
          answer: 0
        },
        {
          q: "Gamma rays are:",
          options: [
            "Electrons",
            "Electromagnetic radiation",
            "Heavy particles"
          ],
          answer: 1
        },
        {
          q: "Radioactive decay is:",
          options: ["Predictable", "Random", "Controlled"],
          answer: 1
        },
        {
          q: "Half-life is:",
          options: [
            "Time to decay completely",
            "Time for half the nuclei to decay",
            "Time for radiation to stop"
          ],
          answer: 1
        }
      ]
    }
  },

  space: {
    "Earth and the solar system": {
      summary:
        "The solar system consists of the Sun, eight planets, dwarf planets, moons, asteroids, and comets. The Earth orbits the Sun in an elliptical path and rotates on its axis, causing day and night. Gravity keeps planets in orbit around the Sun. Inner planets are rocky while outer planets are gas giants. The Earth’s tilt causes seasons as different parts receive varying amounts of sunlight throughout the year.",
      questions: [
        {
          q: "The Earth’s orbit is:",
          options: ["Circular", "Elliptical", "Triangular"],
          answer: 1
        },
        {
          q: "Day and night are caused by:",
          options: ["Earth’s rotation", "Earth’s revolution", "Moon phases"],
          answer: 0
        },
        {
          q: "Gravity:",
          options: [
            "Pushes planets away",
            "Keeps planets in orbit",
            "Has no effect on planets"
          ],
          answer: 1
        },
        {
          q: "Outer planets are mainly:",
          options: ["Rocky", "Gas giants", "Solid metals"],
          answer: 1
        },
        {
          q: "Seasons occur because:",
          options: ["Earth’s tilt", "Distance from the Sun", "Moon’s shadow"],
          answer: 0
        }
      ]
    },

    "Stars and the universe": {
      summary:
        "Stars are massive spheres of hot gases that generate energy through nuclear fusion, converting hydrogen into helium. A star’s life cycle depends on its mass. The universe contains billions of galaxies, each containing billions of stars. Light-years measure astronomical distances. The Big Bang theory explains that the universe began from a hot, dense state and has been expanding ever since. Red-shift observations support this expansion.",
      questions: [
        {
          q: "Stars produce energy through:",
          options: [
            "Burning fuel",
            "Nuclear fusion",
            "Chemical reactions"
          ],
          answer: 1
        },
        {
          q: "A light-year is:",
          options: [
            "Time taken for light to change color",
            "A unit of distance",
            "A unit of brightness"
          ],
          answer: 1
        },
        {
          q: "The universe is:",
          options: ["Static", "Contracting", "Expanding"],
          answer: 2
        },
        {
          q: "Red-shift indicates:",
          options: [
            "Stars moving toward us",
            "Stars moving away",
            "Stars changing temperature"
          ],
          answer: 1
        },
        {
          q: "Galaxies contain:",
          options: [
            "Only planets",
            "Billions of stars",
            "Only dust clouds"
          ],
          answer: 1
        }
      ]
    }
  }
}