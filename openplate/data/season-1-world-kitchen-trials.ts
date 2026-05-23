export const season1WorldKitchenTrials = {
    season: {
      name: "World Kitchen Trials",
      slug: "world-kitchen-trials",
      seasonNumber: 1,
      websiteLaunchDate: "2026-04-02T00:00:00+05:30",
      startsAt: "2026-04-06T00:00:00+05:30",
      endsAt: "2026-07-19T23:59:59+05:30",
      cadence: "monday_to_sunday",
      timezone: "Asia/Kolkata",
      submissionDeadlineText: "Sunday 11:59 PM Asia/Kolkata",
      scoringWeights: {
        easy: 20,
        medium: 30,
        hard: 50,
      },
      judgingPillars: [
        "Execution / technique",
        "Brief accuracy",
        "Taste logic",
        "Presentation",
        "Creativity inside constraints",
      ],
      rules: {
        allThreeDishesRequired: true,
        missingDishZero: true,
        missingHardDishAutoLoss: 50,
        noLateEditsAfterLock: true,
        skipTokensAllowed: 1,
        aiGeneratedFoodImagesDisqualify: true,
        plagiarismDisqualify: true,
        noManualJudgingForNormalScoring: true,
        adminReviewOnlyForViolations: true,
      },
      uploadRequirements: {
        allDifficulties: [
          "dish title",
          "cuisine / region tag",
          "short concept note",
          "full ingredient list",
          "short method summary",
          "1 hero plated image",
          "1 top-down image",
          "1 close-up / texture image",
        ],
        mediumAdditional: ["1 process image mandatory"],
        hardAdditional: [
          "1 process image mandatory",
          "30–60 second prep/plating video mandatory",
        ],
      },
    },
    weeks: [
      {
        weekNumber: 1,
        slug: "identity-under-pressure",
        title: "Identity Under Pressure",
        startsAt: "2026-04-06T00:00:00+05:30",
        endsAt: "2026-04-12T23:59:59+05:30",
        theme: "Opening pressure week built around culinary identity, story, and range.",
        easy: {
          title: "Heritage Bite",
          brief: "Create one small plate or starter tied to your roots.",
        },
        medium: {
          title: "Signature Main",
          brief: "Create the main dish that represents your cooking identity best.",
        },
        hard: {
          title: "Memory Dessert / Sweet Finish",
          brief: "Create a plated sweet course or refined finish linked to the same identity story.",
        },
        constraintText:
          "All 3 dishes must connect through one common story, ingredient, or culinary identity.",
        whyItFeelsHard:
          "You are forcing competitors to present range, narrative, and polish from day one.",
      },
      {
        weekNumber: 2,
        slug: "knife-fire-sauce",
        title: "Knife, Fire, Sauce",
        startsAt: "2026-04-13T00:00:00+05:30",
        endsAt: "2026-04-19T23:59:59+05:30",
        theme: "Fundamentals week focused on real cooking skill rather than shortcuts.",
        easy: {
          title: "Seared Starter",
          brief: "One hot starter with clean sear and one finishing sauce.",
        },
        medium: {
          title: "Composed Protein Plate",
          brief: "Protein + starch + vegetable + sauce.",
        },
        hard: {
          title: "Classical Sauce Challenge",
          brief: "A composed dish where the main competitive element is a technically correct sauce or jus.",
        },
        constraintText:
          "No deep-fry-only shortcut. The Hard dish must include a sauce made from scratch.",
        whyItFeelsHard:
          "This exposes actual cooking skill immediately.",
      },
      {
        weekNumber: 3,
        slug: "street-food-combat",
        title: "Street Food Combat",
        startsAt: "2026-04-20T00:00:00+05:30",
        endsAt: "2026-04-26T23:59:59+05:30",
        theme: "Street food interpreted at competition level without losing identity.",
        easy: {
          title: "Street Snack",
          brief: "One fried, griddled, roasted, or steamed street-style bite.",
        },
        medium: {
          title: "Handheld Street Main",
          brief: "One stuffed, layered, wrapped, or skewered street-food main.",
        },
        hard: {
          title: "Elevated Street Trio",
          brief: "A 3-part street-food presentation: one hero bite, one secondary bite, one condiment or dip element.",
        },
        constraintText:
          "The food must still feel like street food. Over-fine-dining it gets penalized.",
        whyItFeelsHard:
          "Bold flavor, identity, and restraint all need to coexist.",
      },
      {
        weekNumber: 4,
        slug: "dough-fill-fold",
        title: "Dough, Fill, Fold",
        startsAt: "2026-04-27T00:00:00+05:30",
        endsAt: "2026-05-03T23:59:59+05:30",
        theme: "A control week focused on dough precision, touch, and handmade texture.",
        easy: {
          title: "Flatbread or Steamed Dough Item",
          brief: "Any region, but dough must be made by the competitor.",
        },
        medium: {
          title: "Stuffed Dough Dish",
          brief: "Dumpling, momo, ravioli, empanada, bao, pierogi, etc.",
        },
        hard: {
          title: "Handmade Noodle or Pasta Plate",
          brief: "Fresh noodle or pasta with a sauce that fully integrates.",
        },
        constraintText:
          "All dough-based elements must be handmade.",
        whyItFeelsHard:
          "This tests touch, texture, patience, and precision.",
      },
      {
        weekNumber: 5,
        slug: "rice-and-grain-mastery",
        title: "Rice and Grain Mastery",
        startsAt: "2026-05-04T00:00:00+05:30",
        endsAt: "2026-05-10T23:59:59+05:30",
        theme: "Global grain and rice control under competitive scoring.",
        easy: {
          title: "Grain-led Side / Starter",
          brief: "A warm grain or rice-based supporting dish with balance and texture.",
        },
        medium: {
          title: "Rice-Centered Main",
          brief: "A composed rice main from any culinary tradition.",
        },
        hard: {
          title: "Layered or Structured Grain Showpiece",
          brief: "Biryani, paella-style plate, claypot rice, festival rice, stuffed grain form, or another structured grain centerpiece.",
        },
        constraintText:
          "The Hard dish must show texture control and structure, not just rice cooked with things.",
        whyItFeelsHard:
          "Rice looks easy until it is judged competitively.",
      },
      {
        weekNumber: 6,
        slug: "bread-smoke-flame",
        title: "Bread, Smoke, Flame",
        startsAt: "2026-05-11T00:00:00+05:30",
        endsAt: "2026-05-17T23:59:59+05:30",
        theme: "Rustic fire-and-craft week with char, smoke, bread, and restraint.",
        easy: {
          title: "Charred Vegetable Plate",
          brief: "One vegetable-led dish using smoke, char, or flame control.",
        },
        medium: {
          title: "Bread + Dip / Spread / Gravy Pairing",
          brief: "Fresh bread with a serious accompaniment, not just a side condiment.",
        },
        hard: {
          title: "Fire-Cooked Main with Bread and Sauce",
          brief: "One live-fire style main with a bread element and a sauce or relish.",
        },
        constraintText:
          "At least one element must show char control without bitterness.",
        whyItFeelsHard:
          "This tests rustic power with competition discipline.",
      },
      {
        weekNumber: 7,
        slug: "regional-heritage-discipline",
        title: "Regional Heritage Discipline",
        startsAt: "2026-05-18T00:00:00+05:30",
        endsAt: "2026-05-24T23:59:59+05:30",
        theme: "Respect-driven regional cooking with cultural clarity and no fusion shortcuts.",
        easy: {
          title: "Regional Side / Pickle / Chutney / Salad",
          brief: "Something small but culturally grounded.",
        },
        medium: {
          title: "Home-Style Regional Main",
          brief: "A dish tied to one named place or culture.",
        },
        hard: {
          title: "Celebration or Festival Dish",
          brief: "A dish that feels ceremonial, festive, or culturally significant.",
        },
        constraintText:
          "All 3 must come from the same region or heritage line. No fusion.",
        whyItFeelsHard:
          "Competitors must show cultural clarity and discipline.",
      },
      {
        weekNumber: 8,
        slug: "poultry-and-egg-precision",
        title: "Poultry and Egg Precision",
        startsAt: "2026-05-25T00:00:00+05:30",
        endsAt: "2026-05-31T23:59:59+05:30",
        theme: "Technical doneness week built around eggs, poultry, moisture, and control.",
        easy: {
          title: "Egg-Focused Plate",
          brief: "An egg-led dish where texture matters.",
        },
        medium: {
          title: "Poultry Main",
          brief: "Chicken, duck, quail, turkey, etc., as the hero.",
        },
        hard: {
          title: "Stuffed / Rolled / Layered Poultry Plate",
          brief: "A technically ambitious poultry dish with sauce and controlled sides.",
        },
        constraintText:
          "The Hard dish must show precise moisture control. Dry poultry gets punished hard.",
        whyItFeelsHard:
          "This week separates confident cooks from real technicians.",
      },
      {
        weekNumber: 9,
        slug: "sea-and-shore",
        title: "Sea and Shore",
        startsAt: "2026-06-01T00:00:00+05:30",
        endsAt: "2026-06-07T23:59:59+05:30",
        theme: "Delicate execution week centered on seafood balance and precision.",
        easy: {
          title: "Seafood Starter or Broth Dish",
          brief: "A light seafood dish with clean balance.",
        },
        medium: {
          title: "Fish Main",
          brief: "A proper fish-centered composed plate.",
        },
        hard: {
          title: "Whole-Cut / Multi-Component Seafood Plate",
          brief: "A seafood dish with multiple elements, textures, and a serious sauce or broth logic.",
        },
        constraintText:
          "Overcooking is heavily penalized.",
        whyItFeelsHard:
          "Seafood punishes hesitation and overcomplication.",
      },
      {
        weekNumber: 10,
        slug: "plant-kingdom",
        title: "Plant Kingdom",
        startsAt: "2026-06-08T00:00:00+05:30",
        endsAt: "2026-06-14T23:59:59+05:30",
        theme: "A no-shortcuts vegetarian intelligence test.",
        easy: {
          title: "Vegetable Small Plate",
          brief: "A vegetable-led dish with texture and acid balance.",
        },
        medium: {
          title: "Vegetarian Main",
          brief: "A satisfying main built around vegetables, legumes, mushrooms, grains, or dairy.",
        },
        hard: {
          title: "Three-Texture Vegetarian Competition Plate",
          brief: "A composed vegetarian plate with a hero element, sauce, crunch, and clear protein logic.",
        },
        constraintText:
          "No mock meat. The dish must eat like a main, not like a side.",
        whyItFeelsHard:
          "This is one of the strongest tests of real culinary intelligence.",
      },
      {
        weekNumber: 11,
        slug: "pastry-and-dessert-pressure",
        title: "Pastry and Dessert Pressure",
        startsAt: "2026-06-15T00:00:00+05:30",
        endsAt: "2026-06-21T23:59:59+05:30",
        theme: "Sweet precision week focused on structure, finish, and dessert control.",
        easy: {
          title: "Structured Sweet Component",
          brief: "Cookie, tart shell, choux, sponge, baked crisp, etc.",
        },
        medium: {
          title: "Plated Dessert",
          brief: "A plated dessert with at least two textures.",
        },
        hard: {
          title: "Showpiece Dessert Plate",
          brief: "Layered, hot-cold, filled, glazed, or otherwise technically ambitious dessert composition.",
        },
        constraintText:
          "Sugar control matters. Clean finish matters. Messy plating gets punished.",
        whyItFeelsHard:
          "Dessert exposes precision problems quickly.",
      },
      {
        weekNumber: 12,
        slug: "acid-ferment-preserve",
        title: "Acid, Ferment, Preserve",
        startsAt: "2026-06-22T00:00:00+05:30",
        endsAt: "2026-06-28T23:59:59+05:30",
        theme: "Serious palate week built around acid, preservation, and depth.",
        easy: {
          title: "Quick Pickle / Preserve / Relish Dish",
          brief: "One dish where acid and preservation are central.",
        },
        medium: {
          title: "Balanced Heat-Acid Main",
          brief: "A savory dish built on sharp balance.",
        },
        hard: {
          title: "Fermentation-Led Competition Plate",
          brief: "One main dish where a house-made fermented, pickled, or preserved component is essential.",
        },
        constraintText:
          "The Hard dish must include at least one self-made preserved or fermented element.",
        whyItFeelsHard:
          "This rewards depth, patience, and palate control.",
      },
      {
        weekNumber: 13,
        slug: "sauce-jus-broth",
        title: "Sauce, Jus, Broth",
        startsAt: "2026-06-29T00:00:00+05:30",
        endsAt: "2026-07-05T23:59:59+05:30",
        theme: "A cook’s week where liquid elements define technical seriousness.",
        easy: {
          title: "Emulsified or Bound Sauce Dish",
          brief: "A dish built around a stable sauce or dressing.",
        },
        medium: {
          title: "Reduction-Based Main",
          brief: "A main using reduction, braise liquid, glaze, or jus logic.",
        },
        hard: {
          title: "Broth / Sauce Hero Plate",
          brief: "A dish where the sauce, jus, or broth is the strongest scoring element on the plate.",
        },
        constraintText:
          "The Hard dish must not drown the plate. Integration matters more than volume.",
        whyItFeelsHard:
          "This is the week where real technical seriousness shows.",
      },
      {
        weekNumber: 14,
        slug: "reinvention-gauntlet",
        title: "Reinvention Gauntlet",
        startsAt: "2026-07-06T00:00:00+05:30",
        endsAt: "2026-07-12T23:59:59+05:30",
        theme: "Transformation week where reinvention must preserve recognizability.",
        easy: {
          title: "Reinvented Snack",
          brief: "Take a familiar comfort or snack item and elevate it.",
        },
        medium: {
          title: "Reinvented Main",
          brief: "Take a comfort dish and rebuild it for competition.",
        },
        hard: {
          title: "Recognizable but Transformed Plate",
          brief: "A high-technique version of a classic where the original dish is still identifiable.",
        },
        constraintText:
          "The source dish must remain recognizable.",
        whyItFeelsHard:
          "Transformation is much harder than decoration.",
      },
      {
        weekNumber: 15,
        slug: "the-final-table",
        title: "The Final Table",
        startsAt: "2026-07-13T00:00:00+05:30",
        endsAt: "2026-07-19T23:59:59+05:30",
        theme: "The season finale where identity, range, and finishing power must all land together.",
        easy: {
          title: "Opening Course",
          brief: "One bite or one starter that sets your final story.",
        },
        medium: {
          title: "Hero Main Course",
          brief: "Your strongest savory plate of the season.",
        },
        hard: {
          title: "Final Technical Finish",
          brief: "Either a plated dessert or a highly technical finishing dish that closes the menu at a finale level.",
        },
        constraintText:
          "All 3 dishes must belong to one coherent final menu story.",
        whyItFeelsHard:
          "This is not just cook well. This is show your full identity, range, and finishing power.",
      },
    ],
  } as const;