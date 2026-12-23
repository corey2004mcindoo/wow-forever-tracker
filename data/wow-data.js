// WoW Forever class, race and questing data (patch 1.60.1, December 2026).
// Talent layouts, ranks and spell levels are based on data from the WoWSims Forever and
// MythicSim projects (MIT licensed, see THIRD_PARTY_NOTICES.md). Descriptions are our own.
// In a talent, "tier" n needs n * 5 points in its tree, "col" is its column (1 to 4) in the
// in-game grid, and "req" must be at full rank first.
// If talents change, raise "talentVersion": saved points that no longer fit are then cleared.
window.WOW_DATA = {
  "talentVersion": 1,
  "classes": {
    "druid": {
      "name": "Druid",
      "color": "#FF7C0A",
      "resource": "Mana",
      "trees": [
        {
          "id": "balance",
          "name": "Balance",
          "talents": [
            {"id": "starlight-wrath", "name": "Starlight Wrath", "tier": 0, "max": 5, "col": 2, "desc": "Reduces the cast time of Wrath and Starfire by 0.1/0.2/0.3/0.4/0.5 sec and the Mana cost of Wrath by 10/20/30/40/50%."},
            {"id": "genesis", "name": "Genesis", "tier": 0, "max": 5, "col": 3, "desc": "Increases the periodic damage and healing done by your spells and abilities by 2/4/6/8/10%."},
            {"id": "moonglow", "name": "Moonglow", "tier": 1, "max": 3, "col": 1, "desc": "Reduces the Mana cost of your damaging spells by 8/16/25%."},
            {"id": "moon-and-stars", "name": "Moon and Stars", "tier": 1, "max": 2, "col": 2, "desc": "Increases Moonfire damage and critical strike chance by 5/10% and gives Starfire a 50/100% chance not to lose casting time from taking damage."},
            {"id": "natures-majesty", "name": "Nature's Majesty", "tier": 1, "max": 2, "col": 3, "desc": "Increases your critical strike chance with spells and melee attacks by 2/4%."},
            {"id": "natures-reach", "name": "Nature's Reach", "tier": 1, "max": 2, "col": 4, "desc": "Increases the range of your offensive Balance spells by 10/20% and improves your chance to hit by 2/4%."},
            {"id": "imp-entangling-roots", "name": "Improved Entangling Roots", "tier": 2, "max": 3, "col": 1, "desc": "Increases Entangling Roots damage and damage-before-break threshold."},
            {"id": "natures-splendor", "name": "Nature's Splendor", "tier": 2, "max": 1, "col": 3, "req": "natures-majesty", "desc": "Increases the duration of Moonfire and Rejuvenation by 3 sec, Regrowth by 6 sec, and Insect Swarm by 2 sec."},
            {"id": "insect-swarm", "name": "Insect Swarm", "tier": 3, "max": 1, "col": 1, "desc": "Swarms the target with insects, reducing hit chance by 2% and dealing Nature damage over 12 sec."},
            {"id": "vengeance", "name": "Vengeance", "tier": 3, "max": 5, "col": 2, "req": "moon-and-stars", "desc": "Increases the critical strike damage bonus of Arcane and Nature spells by 20/40/60/80/100%."},
            {"id": "imp-starfire", "name": "Improved Starfire", "tier": 3, "max": 2, "col": 3, "desc": "Gives Starfire a chance to stun its target for 3 sec."},
            {"id": "overgrowth", "name": "Overgrowth", "tier": 4, "max": 2, "col": 1, "desc": "Increases the maximum number of targets you may have affected by Entangling Roots by 1/2."},
            {"id": "natures-grace", "name": "Nature's Grace", "tier": 4, "max": 1, "col": 2, "desc": "Non-periodic spell criticals increase spellcasting speed and reduce GCD by 10% for 3 sec."},
            {"id": "eclipse", "name": "Eclipse", "tier": 4, "max": 3, "col": 3, "desc": "Increases Wrath crit chance by 7/14/20% and reduces the cast time of your next 2 Starfire spells (stores up to 4 charges, lasts 15 sec)."},
            {"id": "dreamstate", "name": "Dreamstate", "tier": 5, "max": 5, "col": 2, "desc": "When you cast Innervate on a target other than yourself, you also gain 20/40/60/80/100% of the effect."},
            {"id": "moonkin-form", "name": "Moonkin Form", "tier": 6, "max": 1, "col": 2, "desc": "Shapeshift into Moonkin Form (+10% Arcane/Nature dmg, +100% Omen of Clarity proc chance, +360% armor from items, +3% crit aura to party/raid within 45 yds)."}
          ]
        },
        {
          "id": "feral",
          "name": "Feral Combat",
          "talents": [
            {"id": "ferocity", "name": "Ferocity", "tier": 0, "max": 5, "col": 2, "desc": "Reduces the cost of Maul, Primal Bite, Swipe, Claw, and Rake by 1/2/3/4/5 Rage or Energy."},
            {"id": "furor", "name": "Furor", "tier": 0, "max": 5, "col": 3, "desc": "20/40/60/80/100% chance to retain and regenerate Energy while out of Cat Form (lost on Bear Form shift)."},
            {"id": "feral-swiftness", "name": "Feral Swiftness", "tier": 1, "max": 2, "col": 1, "desc": "Increases movement speed in Cat Form by 15/30% and Dodge chance by 2/4%."},
            {"id": "feral-instinct", "name": "Feral Instinct", "tier": 1, "max": 3, "col": 2, "desc": "Increases Swipe damage by 10/20/30% and reduces enemy detection while Prowling."},
            {"id": "brutal-impact", "name": "Brutal Impact", "tier": 1, "max": 2, "col": 3, "desc": "Increases Bash and Pounce stun duration by 0.5/1 sec and reduces Bash cooldown."},
            {"id": "thick-hide", "name": "Thick Hide", "tier": 1, "max": 3, "col": 4, "desc": "Grants bonus base Armor per level and extra base Armor per point of Defense skill above 5x level while in Bear, Cat, Dire Bear, or Moonkin Form."},
            {"id": "shredding-attacks", "name": "Shredding Attacks", "tier": 2, "max": 3, "col": 1, "desc": "Reduces Shred Energy cost and Lacerate Rage cost."},
            {"id": "savage-fury", "name": "Savage Fury", "tier": 2, "max": 2, "col": 2, "desc": "Increases Claw, Rake, Shred, Maul, and Swipe damage by 5/10%."},
            {"id": "feral-charge", "name": "Feral Charge", "tier": 2, "max": 1, "col": 3, "desc": "Bear/Dire Bear charge that immobilizes and interrupts spellcasting for 4 sec."},
            {"id": "sharpened-claws", "name": "Sharpened Claws", "tier": 2, "max": 2, "col": 4, "desc": "Increases critical strike chance in Bear, Dire Bear, and Cat Form by 3/6%."},
            {"id": "predatory-strikes", "name": "Predatory Strikes", "tier": 3, "max": 3, "col": 1, "desc": "Increases melee Attack Power in Cat, Bear, and Dire Bear Form by 50/100/150% of your level."},
            {"id": "lacerate", "name": "Lacerate", "tier": 3, "max": 1, "col": 2, "req": "savage-fury", "desc": "Teaches Lacerate: bleeds the target over 15 sec plus 20% weapon damage per stack (up to 5), high threat. Available from Lv 25; trainers sell higher ranks from Lv 34."},
            {"id": "predatory-discipline", "name": "Predatory Discipline", "tier": 3, "max": 1, "col": 3, "desc": "Ferocious Bite no longer converts extra Energy into damage, but still deals bonus damage based on excess Energy."},
            {"id": "blood-frenzy", "name": "Blood Frenzy", "tier": 3, "max": 2, "col": 4, "req": "sharpened-claws", "desc": "Adds +1 Combo Point on non-periodic Cat Form critical strikes (replaces beta Primal Fury); 50/100% chance for +5 Rage on Bear crits."},
            {"id": "leader-of-the-pack", "name": "Leader of the Pack", "tier": 4, "max": 1, "col": 2, "desc": "Grants 3% critical strike chance to all party/raid members within 45 yds while in Cat/Bear/Dire Bear Form (mutually exclusive with Moonkin Aura)."},
            {"id": "natural-instinct", "name": "Natural Instinct", "tier": 4, "max": 2, "col": 4, "desc": "Increases melee ability critical strike damage bonus by 10/20% and spell healing by 12/25% of Intellect."},
            {"id": "rend-and-tear", "name": "Rend and Tear", "tier": 5, "max": 5, "col": 1, "req": "predatory-strikes", "desc": "Increases melee ability damage on Bleeding targets by 3/6/9/12/15%."},
            {"id": "natural-reaction", "name": "Natural Reaction", "tier": 5, "max": 5, "col": 4, "desc": "Bear: Increases Dodge chance by 2/4/6/8/10% and gives a 20/40/60/80/100% chance to gain 5 Rage when you dodge."},
            {"id": "primal-bite", "name": "Primal Bite", "tier": 6, "max": 1, "col": 2, "req": "leader-of-the-pack", "desc": "Bear/Dire Bear 31-pt capstone: 20 Rage, 6s CD, 2.1x threat multiplier. Deals 100% normal damage plus bonus damage."},
            {"id": "shifting-power", "name": "Shifting Power", "tier": 6, "max": 1, "col": 3, "req": "predatory-discipline", "desc": "Cat 31-pt capstone: 40 Energy, 8s CD, 55% base mana. Instantly converts base mana into Energy (replaces Tiger's Fury)."}
          ]
        },
        {
          "id": "restoration",
          "name": "Restoration",
          "talents": [
            {"id": "natures-focus", "name": "Nature's Focus", "tier": 0, "max": 5, "col": 2, "desc": "14/28/42/56/70% chance for Arcane and Nature spells not to lose casting time when taking damage."},
            {"id": "heart-of-the-wild", "name": "Heart of the Wild", "tier": 0, "max": 5, "col": 3, "desc": "Increases Intellect by 2/4/6/8/10%; in Bear/Dire Bear increases Stamina by 4/8/12/16/20%; in Cat Form increases Strength by 2/4/6/8/10%."},
            {"id": "naturalist", "name": "Naturalist", "tier": 1, "max": 5, "col": 1, "desc": "Reduces Healing Touch and Wild Growth cast time by 0.1–0.5 sec and increases all damage dealt by 2/4/6/8/10%."},
            {"id": "reflection", "name": "Reflection", "tier": 1, "max": 3, "col": 2, "desc": "Allows 17/33/50% of Mana regeneration to continue while casting."},
            {"id": "natural-shapeshifter", "name": "Natural Shapeshifter", "tier": 1, "max": 3, "col": 3, "desc": "Reduces the mana cost of all shapeshifting by 10/20/30%."},
            {"id": "subtlety", "name": "Subtlety", "tier": 2, "max": 3, "col": 2, "desc": "Reduces threat generated by Nature and Arcane spells by 10/20/30%."},
            {"id": "gift-of-nature", "name": "Gift of Nature", "tier": 2, "max": 5, "col": 3, "desc": "Increases the effect of all healing spells by 2/4/6/8/10%."},
            {"id": "bloom", "name": "Bloom", "tier": 2, "max": 1, "col": 4, "desc": "When Rejuvenation or Regrowth expires naturally, heals for 100% of Spirit (50% if dispelled)."},
            {"id": "tranquil-spirit", "name": "Tranquil Spirit", "tier": 3, "max": 5, "col": 2, "desc": "Reduces Mana cost of Healing Touch and Tranquility by 2/4/6/8/10%."},
            {"id": "imp-rejuvenation", "name": "Improved Rejuvenation", "tier": 3, "max": 3, "col": 3, "desc": "Increases Rejuvenation healing by 5/10/15%."},
            {"id": "swiftmend", "name": "Swiftmend", "tier": 3, "max": 1, "col": 4, "desc": "Instantly heals a target with Rejuvenation or Regrowth for the full periodic duration."},
            {"id": "natures-swiftness", "name": "Nature's Swiftness", "tier": 4, "max": 1, "col": 1, "req": "naturalist", "desc": "Your next Nature spell becomes an instant cast."},
            {"id": "living-spirit", "name": "Living Spirit", "tier": 4, "max": 3, "col": 2, "desc": "Increases your Spirit by 5/10/15%."},
            {"id": "imp-tranquility", "name": "Improved Tranquility", "tier": 4, "max": 2, "col": 4, "desc": "Reduces Tranquility threat by 50/100% and cooldown by 30/60%."},
            {"id": "imp-regrowth", "name": "Improved Regrowth", "tier": 5, "max": 5, "col": 3, "req": "imp-rejuvenation", "desc": "Increases Regrowth critical effect chance by 10/20/30/40/50%."},
            {"id": "wild-growth", "name": "Wild Growth", "tier": 6, "max": 1, "col": 2, "req": "living-spirit", "desc": "Resto capstone: 3s cast, 6s CD. Heals the target and their party within 43.5 yds over 7 sec."}
          ]
        }
      ],
      "builds": [
        {
          "id": "solo",
          "name": "Cat Leveling / DPS",
          "steps": [["ferocity", 5], ["furor", 5], ["feral-swiftness", 2], ["feral-instinct", 3], ["brutal-impact", 2], ["shredding-attacks", 3], ["savage-fury", 2], ["feral-charge", 1], ["sharpened-claws", 2], ["predatory-strikes", 3], ["lacerate", 1], ["predatory-discipline", 1], ["blood-frenzy", 2], ["leader-of-the-pack", 1], ["natural-instinct", 2], ["rend-and-tear", 5], ["shifting-power", 1], ["primal-bite", 1], ["natural-reaction", 4], ["heart-of-the-wild", 5]]
        },
        {
          "id": "tank",
          "name": "Feral Tanking / Bear",
          "steps": [["ferocity", 5], ["furor", 5], ["feral-instinct", 3], ["thick-hide", 3], ["brutal-impact", 2], ["savage-fury", 2], ["feral-charge", 1], ["sharpened-claws", 2], ["predatory-strikes", 3], ["lacerate", 1], ["blood-frenzy", 2], ["leader-of-the-pack", 1], ["natural-instinct", 2], ["rend-and-tear", 5], ["natural-reaction", 5], ["primal-bite", 1], ["shredding-attacks", 3], ["heart-of-the-wild", 5]]
        },
        {
          "id": "alt",
          "name": "Standard Alternative",
          "steps": [["ferocity", 5], ["furor", 5], ["feral-instinct", 3], ["thick-hide", 3], ["savage-fury", 2], ["feral-charge", 1], ["sharpened-claws", 2], ["predatory-strikes", 3], ["lacerate", 1], ["blood-frenzy", 2], ["leader-of-the-pack", 1], ["natural-instinct", 2], ["rend-and-tear", 5], ["natural-reaction", 5], ["primal-bite", 1], ["heart-of-the-wild", 5], ["naturalist", 5]]
        }
      ],
      "training": {
        "4": ["Moonfire", "Rejuvenation"],
        "6": ["Thorns", "Wrath 2"],
        "8": ["Entangling Roots", "Healing Touch 2"],
        "10": ["Bear Form (quest)", "Growl (quest)", "Maul (quest)", "Demoralizing Roar", "Nature's Grasp", "Teleport: Moonglade (quest)", "Mark of the Wild 2", "Moonfire 2", "Rejuvenation 2"],
        "12": ["Enrage", "Regrowth", "Revive"],
        "14": ["Bash", "Cure Poison (quest)", "Healing Touch 3", "Thorns 2", "Wrath 3"],
        "16": ["Aquatic Form (quest)", "Swipe", "Moonfire 3", "Rejuvenation 3"],
        "18": ["Faerie Fire", "Hibernate", "Entangling Roots 2", "Maul 2", "Nature's Grasp 2", "Regrowth 2"],
        "20": ["Cat Form (quest)", "Claw (quest)", "Prowl (quest)", "Rip (quest)", "Shred", "Omen of Clarity", "Rebirth", "Starfire", "Demoralizing Roar 2", "Healing Touch 4", "Mark of the Wild 3"],
        "22": ["Soothe Animal", "Moonfire 4", "Rejuvenation 4", "Wrath 4"],
        "24": ["Ferocious Bite", "Rake", "Remove Curse", "Regrowth 3", "Revive 2", "Swipe 2", "Thorns 3"],
        "26": ["Dash", "Abolish Poison", "Healing Touch 5", "Maul 3", "Starfire 2"],
        "28": ["Challenging Roar", "Cower", "Claw 2", "Entangling Roots 3", "Moonfire 5", "Nature's Grasp 3", "Rejuvenation 5", "Rip 2"],
        "30": ["Travel Form", "Tranquility", "Bash 2", "Faerie Fire 2", "Insect Swarm 2", "Mark of the Wild 4", "Rebirth 2", "Regrowth 4", "Shred 2", "Wrath 5"],
        "32": ["Poised", "Ravage", "Track Humanoids", "Demoralizing Roar 3", "Ferocious Bite 2", "Healing Touch 6"],
        "34": ["Lacerate 2", "Maul 4", "Moonfire 6", "Rake 2", "Rejuvenation 6", "Starfire 3", "Swipe 3", "Thorns 4"],
        "36": ["Frenzied Regeneration", "Pounce", "Regrowth 5", "Revive 3", "Rip 3"],
        "38": ["Claw 3", "Entangling Roots 4", "Healing Touch 7", "Hibernate 2", "Nature's Grasp 4", "Shred 3", "Soothe Animal 2", "Wrath 6"],
        "40": ["Dire Bear Form", "Feline Grace", "Hurricane", "Innervate", "Cower 2", "Ferocious Bite 3", "Insect Swarm 3", "Mark of the Wild 5", "Moonfire 7", "Prowl 2", "Rebirth 3", "Rejuvenation 7", "Tranquility 2"],
        "42": ["Demoralizing Roar 4", "Faerie Fire 3", "Lacerate 3", "Maul 5", "Ravage 2", "Regrowth 6", "Starfire 4"],
        "44": ["Barkskin", "Healing Touch 8", "Rake 3", "Rip 4", "Swipe 4", "Thorns 5"],
        "46": ["Bash 3", "Dash 2", "Moonfire 8", "Pounce 2", "Rejuvenation 8", "Shred 4", "Wrath 7"],
        "48": ["Claw 4", "Entangling Roots 5", "Ferocious Bite 4", "Nature's Grasp 5", "Regrowth 7", "Revive 4"],
        "50": ["Gift of the Wild (tome)", "Healing Touch 9", "Hurricane 2", "Insect Swarm 4", "Lacerate 4", "Mark of the Wild 6", "Maul 6", "Primal Bite 2", "Ravage 3", "Rebirth 4", "Starfire 5", "Tranquility 3", "Wild Growth 2"],
        "52": ["Cower 3", "Demoralizing Roar 5", "Moonfire 9", "Rejuvenation 9", "Rip 5"],
        "54": ["Faerie Fire 4", "Rake 4", "Regrowth 8", "Shred 5", "Soothe Animal 3", "Swipe 5", "Thorns 6", "Wrath 8"],
        "56": ["Ferocious Bite 5", "Healing Touch 10", "Pounce 3"],
        "58": ["Claw 5", "Entangling Roots 6", "Hibernate 3", "Lacerate 5", "Maul 7", "Moonfire 10", "Nature's Grasp 6", "Ravage 4", "Rejuvenation 10", "Starfire 6"],
        "60": ["Ferocious Bite 6 (tome)", "Gift of the Wild 2 (tome)", "Healing Touch 11 (tome)", "Hurricane 3", "Insect Swarm 5", "Mark of the Wild 7", "Primal Bite 3", "Prowl 3", "Rebirth 5", "Regrowth 9", "Rejuvenation 11 (tome)", "Revive 5", "Rip 6", "Starfire 7 (tome)", "Tranquility 4", "Wild Growth 3"]
      },
      "talentSpells": {
        "Insect Swarm": "insect-swarm",
        "Lacerate": "lacerate",
        "Primal Bite": "primal-bite",
        "Wild Growth": "wild-growth"
      },
      "rotations": [
        {
          "name": "Cat Form (Feral DPS)",
          "role": "Melee DPS",
          "builds": ["solo", "alt"],
          "trees": ["feral"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Wrath", "level": 1, "until": 20},
                {"name": "Moonfire", "level": 4, "until": 20},
                {"name": "Bear Form", "level": 10, "until": 20},
                {"name": "Cat Form", "level": 20},
                {"name": "Prowl", "level": 20},
                {"name": "Ravage", "level": 32, "note": "from behind"}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Auto attack", "level": 1, "until": 10},
                {"name": "Demoralizing Roar", "level": 10, "until": 20},
                {"name": "Maul", "level": 10, "until": 20},
                {"name": "Faerie Fire", "level": 18},
                {"name": "Rake", "level": 24},
                {"name": "Shred", "level": 20, "note": "from behind"},
                {"name": "Claw", "level": 20, "note": "from the front"},
                {"name": "Rip", "level": 20},
                {"name": "Ferocious Bite", "level": 24},
                {"name": "Shifting Power", "talent": "shifting-power"}
              ]
            },
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Bear Form", "level": 10, "until": 40},
                {"name": "Dire Bear Form", "level": 40},
                {"name": "Demoralizing Roar", "level": 10},
                {"name": "Swipe", "level": 16},
                {"name": "Maul", "level": 10}
              ]
            },
            {
              "label": "Heal up",
              "steps": [
                {"name": "Healing Touch", "level": 1, "until": 4},
                {"name": "Rejuvenation", "level": 4},
                {"name": "Regrowth", "level": 12}
              ]
            }
          ],
          "tips": [
            {
              "from": 1,
              "to": 9,
              "text": "You have no form yet. Cast as they run in, then hit them with your weapon."
            },
            {
              "from": 10,
              "to": 19,
              "text": "Pull with a spell, then fight in Bear Form until you learn Cat Form at 20."
            },
            {
              "from": 20,
              "to": 60,
              "text": "Finish with Rip on enemies that will live a while, or Ferocious Bite on ones about to die."
            },
            {
              "from": 30,
              "to": 60,
              "text": "Keep Rake and Rip up: Rend and Tear makes you hit bleeding targets harder."
            },
            {"from": 20, "to": 60, "text": "Save enough Mana to leave Cat Form, heal and shift back."}
          ],
          "stats": "Strength & Agility → Hit / Crit → Attack Power"
        },
        {
          "name": "Bear / Dire Bear Form (Tank)",
          "role": "Tank",
          "builds": ["tank"],
          "trees": ["feral"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Wrath", "level": 1, "until": 10},
                {"name": "Moonfire", "level": 4, "until": 10},
                {"name": "Bear Form", "level": 10, "until": 40},
                {"name": "Dire Bear Form", "level": 40},
                {"name": "Enrage", "level": 12},
                {"name": "Feral Charge", "talent": "feral-charge"}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Auto attack", "level": 1, "until": 10},
                {"name": "Faerie Fire", "level": 18},
                {"name": "Primal Bite", "talent": "primal-bite"},
                {"name": "Lacerate", "talent": "lacerate", "note": "stack to 5"},
                {"name": "Maul", "level": 10}
              ]
            },
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Demoralizing Roar", "level": 10},
                {"name": "Swipe", "level": 16}
              ]
            },
            {
              "label": "In trouble",
              "steps": [
                {"name": "Bash", "level": 14},
                {"name": "Frenzied Regeneration", "level": 36}
              ]
            }
          ],
          "tips": [
            {
              "from": 1,
              "to": 9,
              "text": "You have no form yet. Cast as they run in, then hit them with your weapon."
            },
            {"from": 10, "to": 60, "text": "Use Growl on anything that turns on your group."},
            {"from": 14, "to": 60, "text": "Bash and, once you have it, Feral Charge can interrupt casters."},
            {
              "from": 10,
              "to": 60,
              "text": "Maul spends your extra Rage. Hold it back if you need Rage for something else."
            }
          ],
          "stats": "Stamina & Armor → Agility (Dodge/Crit) → Strength & Hit"
        },
        {
          "name": "Moonkin / Caster Form (Balance)",
          "role": "Ranged DPS",
          "builds": [],
          "trees": ["balance"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Moonkin Form", "talent": "moonkin-form"},
                {"name": "Wrath", "level": 1, "until": 20},
                {"name": "Starfire", "level": 20, "note": "from full range"}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Faerie Fire", "level": 18},
                {"name": "Moonfire", "level": 4},
                {"name": "Insect Swarm", "talent": "insect-swarm"},
                {"name": "Wrath", "level": 1},
                {"name": "Starfire", "level": 20}
              ]
            },
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Entangling Roots", "level": 8, "note": "hold one"},
                {"name": "Hurricane", "level": 40}
              ]
            },
            {
              "label": "In trouble",
              "steps": [
                {"name": "Barkskin", "level": 44},
                {"name": "Healing Touch", "level": 1, "until": 12},
                {"name": "Regrowth", "level": 12}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 19, "text": "Wrath is your main spell. Finish with your weapon to save Mana."},
            {"from": 20, "to": 60, "text": "Cast Wrath to build Eclipse, then spend it on faster Starfires."},
            {"from": 40, "to": 60, "text": "Save Innervate for long fights."}
          ],
          "stats": "Spell Hit → Spell Power & Crit → Intellect / Spirit"
        },
        {
          "name": "Restoration (Healing)",
          "role": "Healer",
          "builds": [],
          "trees": ["restoration"],
          "rows": [
            {
              "label": "Heal",
              "steps": [
                {"name": "Rejuvenation", "level": 4},
                {"name": "Regrowth", "level": 12},
                {"name": "Wild Growth", "talent": "wild-growth"},
                {"name": "Swiftmend", "talent": "swiftmend"},
                {"name": "Healing Touch", "level": 1}
              ]
            },
            {
              "label": "Emergency",
              "steps": [
                {"name": "Nature's Swiftness", "talent": "natures-swiftness"},
                {"name": "Healing Touch", "level": 1}
              ]
            },
            {
              "label": "Solo",
              "steps": [
                {"name": "Moonfire", "level": 4},
                {"name": "Wrath", "level": 1},
                {"name": "Insect Swarm", "talent": "insect-swarm"}
              ]
            }
          ],
          "tips": [
            {
              "from": 1,
              "to": 11,
              "text": "Healing Touch is slow, so start it early. Rejuvenation helps from level 4."
            },
            {
              "from": 12,
              "to": 60,
              "text": "Put Rejuvenation on first, then use Regrowth when someone drops quickly."
            },
            {"from": 40, "to": 60, "text": "Use Wild Growth when the whole party is hurt."}
          ],
          "stats": "Healing Power → Spirit / MP5 → Intellect"
        }
      ],
      "classQuests": {},
      "baseline": "Nature's Grasp (Lv 10) • Omen of Clarity (Lv 20) • Faerie Fire in Cat/Bear (6s CD)",
      "macros": [
        {
          "name": "Heal from any form",
          "level": 4,
          "why": "Leaves your form and casts Rejuvenation on whoever you point at, your target, or yourself. If you only change form, press again.",
          "text": "#showtooltip Rejuvenation\n/cancelform\n/cast [@mouseover,help,nodead][help,nodead][@player] Rejuvenation"
        },
        {
          "name": "Maul and swing",
          "level": 10,
          "why": "Keeps you attacking while you use Maul in Bear Form.",
          "text": "#showtooltip Maul\n/startattack\n/cast Maul"
        },
        {
          "name": "Growl under your mouse",
          "level": 10,
          "why": "Taunts the enemy you point at without losing your target. Bear Form only.",
          "text": "#showtooltip Growl\n/cast [@mouseover,harm,nodead][harm,nodead] Growl"
        },
        {
          "name": "Cat Form, or shift out of a slow",
          "level": 20,
          "why": "Goes to Cat Form from any form. In Cat Form it leaves and comes back, which breaks slows and roots but costs Mana.",
          "text": "#showtooltip Cat Form\n/cancelform [form]\n/cast Cat Form"
        },
        {
          "name": "Bring back a friend in combat",
          "level": 20,
          "why": "Leaves your form and casts Rebirth on the dead ally you point at or target.",
          "text": "#showtooltip Rebirth\n/cancelform\n/cast [@mouseover,help,dead][help,dead] Rebirth"
        },
        {
          "name": "Best travel form",
          "level": 30,
          "why": "Aquatic Form in water, Cat Form indoors, and Travel Form everywhere else.",
          "text": "#showtooltip\n/cast [swimming] Aquatic Form; [indoors] Cat Form; Travel Form"
        },
        {
          "name": "Instant big heal",
          "level": 30,
          "talent": "Nature's Swiftness",
          "why": "Uses Nature's Swiftness, then Healing Touch. If only one fires, press again.",
          "text": "#showtooltip Healing Touch\n/cancelform\n/cast Nature's Swiftness\n/cast [@mouseover,help,nodead][help,nodead][@player] Healing Touch"
        },
        {
          "name": "Ravage or Shred",
          "level": 32,
          "why": "Ravage while you are Prowling, Shred when you are not. Stand behind the target.",
          "text": "#showtooltip\n/startattack [nostealth]\n/cast [stealth] Ravage; Shred"
        },
        {
          "name": "Innervate from any form",
          "level": 40,
          "why": "Leaves your form and gives Innervate to whoever you point at, your target, or yourself.",
          "text": "#showtooltip Innervate\n/cancelform\n/cast [@mouseover,help,nodead][help,nodead][@player] Innervate"
        }
      ]
    },
    "hunter": {
      "name": "Hunter",
      "color": "#AAD372",
      "resource": "Mana",
      "trees": [
        {
          "id": "beast-mastery",
          "name": "Beast Mastery",
          "talents": [
            {"id": "deadly-aspects", "name": "Deadly Aspects", "tier": 0, "col": 2, "max": 5, "desc": "2/4/6/8/10% chance on auto attacks for +30% attack speed for 12 sec: ranged with Aspect of the Hawk, melee with Aspect of the Beast."},
            {"id": "endurance-training", "name": "Endurance Training", "tier": 0, "col": 3, "max": 5, "desc": "Your pet has 3/6/9/12/15% more health and armor."},
            {"id": "focused-fire", "name": "Focused Fire", "tier": 1, "col": 1, "max": 2, "desc": "You and your pet deal 1/2% more damage while it is active."},
            {"id": "improved-aspect-of-the-monkey", "name": "Improved Aspect of the Monkey", "tier": 1, "col": 2, "max": 3, "desc": "Aspect of the Monkey gives 2/4/6% more dodge, and your pet shares half of it."},
            {"id": "improved-revive-pet", "name": "Improved Revive Pet", "tier": 1, "col": 3, "max": 2, "desc": "Revive Pet casts 3/6 sec faster, costs 20/40% less Mana and brings the pet back with 15/30% more health."},
            {"id": "pathfinding", "name": "Pathfinding", "tier": 2, "col": 1, "max": 2, "desc": "Aspect of the Cheetah and Pack are 3/6% faster."},
            {"id": "bestial-swiftness", "name": "Bestial Swiftness", "tier": 2, "col": 2, "max": 1, "desc": "Your pet moves 30% faster."},
            {"id": "unleashed-fury", "name": "Unleashed Fury", "tier": 2, "col": 3, "max": 5, "desc": "Your pet and hawks deal 3/6/9/12/15% more damage."},
            {"id": "improved-mend-pet", "name": "Improved Mend Pet", "tier": 3, "col": 1, "max": 2, "desc": "Mend Pet has a 15/50% chance per heal to cleanse your pet and costs 10/20% less Mana."},
            {"id": "ferocity", "name": "Ferocity", "tier": 3, "col": 3, "max": 5, "desc": "+2/4/6/8/10% crit chance for your pet and hawks."},
            {"id": "summon-hawk", "name": "Summon Hawk", "tier": 3, "col": 4, "max": 1, "desc": "Send a hawk to attack the target for 18 sec. Up to 2 at once; shares its cooldown with Arcane Shot."},
            {"id": "spirit-bond", "name": "Spirit Bond", "tier": 4, "col": 1, "max": 2, "desc": "You and your pet regenerate 1% health every 10/5 sec while it is active."},
            {"id": "intimidation", "name": "Intimidation", "tier": 4, "col": 2, "max": 1, "req": "bestial-swiftness", "desc": "Your pet's next hit stuns for 3 sec, is more likely to crit and causes high threat."},
            {"id": "bestial-discipline", "name": "Bestial Discipline", "tier": 4, "col": 4, "max": 2, "desc": "Your pet regains Focus 10/20% faster and 25/50% of your Mana regeneration continues while casting."},
            {"id": "frenzy", "name": "Frenzy", "tier": 5, "col": 3, "max": 5, "req": "ferocity", "desc": "Pet crits have a 20/40/60/80/100% chance to give it +30% attack speed for 8 sec."},
            {"id": "bestial-wrath", "name": "Bestial Wrath", "tier": 6, "col": 2, "max": 1, "req": "intimidation", "desc": "Your pet deals 50% more damage for 18 sec and cannot be controlled."}
          ]
        },
        {
          "id": "marksmanship",
          "name": "Marksmanship",
          "talents": [
            {"id": "hawk-eye", "name": "Hawk Eye", "tier": 0, "col": 1, "max": 3, "desc": "+2/4/6 yards range with ranged weapons."},
            {"id": "improved-concussive-shot", "name": "Improved Concussive Shot", "tier": 0, "col": 2, "max": 5, "desc": "Concussive Shot has a 4/8/12/16/20% chance to stun for 3 sec."},
            {"id": "lethal-attacks", "name": "Lethal Attacks", "tier": 0, "col": 3, "max": 5, "desc": "+1/2/3/4/5% crit chance with all attacks."},
            {"id": "improved-stings", "name": "Improved Stings", "tier": 1, "col": 1, "max": 3, "desc": "Serpent Sting deals 6/13/20% more, Viper Sting cools down 2/4/6 sec sooner and Scorpid Sting lasts 15/30/45 sec longer."},
            {"id": "efficiency", "name": "Efficiency", "tier": 1, "col": 2, "max": 5, "desc": "Shots, Stings and melee abilities cost 3/6/9/12/15% less Mana."},
            {"id": "careful-aim", "name": "Careful Aim", "tier": 1, "col": 3, "max": 5, "desc": "Attack Power rises by 20/40/60/80/100% of your Intellect."},
            {"id": "rapid-killing", "name": "Rapid Killing", "tier": 2, "col": 1, "max": 2, "desc": "Rapid Fire cools down 1/2 min sooner, and a kill makes your next Shot deal 10/20% more."},
            {"id": "improved-arcane-shot", "name": "Improved Arcane Shot", "tier": 2, "col": 2, "max": 5, "desc": "Arcane Shot cools down 0.3/0.6/0.9/1.2/1.5 sec sooner."},
            {"id": "lone-wolf", "name": "Lone Wolf", "tier": 2, "col": 4, "max": 1, "desc": "+15% damage while you have no active pet."},
            {"id": "trueshot-aura", "name": "Trueshot Aura", "tier": 3, "col": 2, "max": 1, "desc": "Party and raid members nearby gain ranged Attack Power."},
            {"id": "mortal-shots", "name": "Mortal Shots", "tier": 3, "col": 3, "max": 5, "req": "careful-aim", "desc": "Ranged ability crits deal 6/12/18/24/30% more bonus damage."},
            {"id": "rapid-recuperation", "name": "Rapid Recuperation", "tier": 4, "col": 1, "max": 2, "req": "rapid-killing", "desc": "Serpent Sting lets 25/50% of Mana regeneration continue while casting, or 50/100% after using Rapid Killing."},
            {"id": "barrage", "name": "Barrage", "tier": 4, "col": 3, "max": 3, "desc": "Multi-Shot, Aimed Shot and Volley deal 5/10/15% more damage."},
            {"id": "scatter-shot", "name": "Scatter Shot", "tier": 4, "col": 4, "max": 1, "desc": "Close shot for 50% weapon damage that disorients for 4 sec."},
            {"id": "ranged-weapon-specialization", "name": "Ranged Weapon Specialization", "tier": 5, "col": 3, "max": 5, "desc": "+1/2/3/4/5% damage with ranged weapons."},
            {"id": "sniper-shot", "name": "Sniper Shot", "tier": 6, "col": 2, "max": 1, "req": "trueshot-aura", "desc": "Long-range shot with bonus damage that adds 10 yards to your next 3 Shots."}
          ]
        },
        {
          "id": "survival",
          "name": "Survival",
          "talents": [
            {"id": "improved-tracking", "name": "Improved Tracking", "tier": 0, "col": 2, "max": 5, "desc": "+1/2/3/4/5% damage to the creature type you are tracking."},
            {"id": "deflection", "name": "Deflection", "tier": 0, "col": 3, "max": 5, "desc": "+1/2/3/4/5% chance to parry."},
            {"id": "entrapment", "name": "Entrapment", "tier": 1, "col": 1, "max": 5, "desc": "Your traps also root their targets for 1/2/3/4/5 sec."},
            {"id": "savage-strikes", "name": "Savage Strikes", "tier": 1, "col": 2, "max": 2, "desc": "+2/4% crit chance with melee abilities."},
            {"id": "survivalist", "name": "Survivalist", "tier": 1, "col": 3, "max": 5, "desc": "+2/4/6/8/10% maximum health."},
            {"id": "improved-wing-clip", "name": "Improved Wing Clip", "tier": 1, "col": 4, "max": 3, "desc": "Wing Clip has a 7/13/20% chance to root for 5 sec."},
            {"id": "clever-traps", "name": "Clever Traps", "tier": 2, "col": 1, "max": 2, "desc": "Freezing and Frost Traps last 15/30% longer; Immolation and Explosive Traps deal 15/30% more."},
            {"id": "surefooted", "name": "Surefooted", "tier": 2, "col": 2, "max": 3, "desc": "+1/2/3% chance to hit, and slows on you are 10/20/30% shorter."},
            {"id": "deterrence", "name": "Deterrence", "tier": 2, "col": 3, "max": 1, "desc": "+25% dodge and parry for 10 sec."},
            {"id": "survival-tactics", "name": "Survival Tactics", "tier": 3, "col": 1, "max": 2, "desc": "Traps and Feign Death are 5/10% more likely to work."},
            {"id": "predators-edge", "name": "Predator's Edge", "tier": 3, "col": 2, "max": 5, "desc": "Melee ability crits deal 6/12/18/24/30% more, and your off hand deals 10/20/30/40/50% more."},
            {"id": "counterattack", "name": "Counterattack", "tier": 3, "col": 3, "max": 1, "req": "deterrence", "desc": "Usable after a parry: 50% weapon damage plus a bonus, and roots for 5 sec."},
            {"id": "resourcefulness", "name": "Resourcefulness", "tier": 4, "col": 1, "max": 2, "desc": "Traps and melee abilities cost 30/60% less Mana, and crits have a 50/100% chance to keep half your Mana regeneration going while casting."},
            {"id": "expose-prey", "name": "Expose Prey", "tier": 4, "col": 2, "max": 2, "desc": "Hits on targets with Hunter's Mark have a 5/10% chance to enable Mongoose Bite."},
            {"id": "survivalists-discipline", "name": "Survivalist's Discipline", "tier": 4, "col": 3, "max": 2, "desc": "Traps and Deterrence cool down 20/40% faster."},
            {"id": "strider-kick", "name": "Strider Kick", "tier": 4, "col": 4, "max": 1, "desc": "Kick for 100% weapon damage and +30% speed for 3 sec. Shares its cooldown with Aimed Shot and Multi-Shot."},
            {"id": "lightning-reflexes", "name": "Lightning Reflexes", "tier": 5, "col": 3, "max": 5, "desc": "+3/6/9/12/15% Agility."},
            {"id": "lacerating-strikes", "name": "Lacerating Strikes", "tier": 6, "col": 2, "max": 1, "req": "expose-prey", "desc": "Mongoose Bite also bleeds the target for 40% of its damage over 21 sec."}
          ]
        }
      ],
      "builds": [
        {
          "id": "beast-mastery",
          "name": "Beast Mastery",
          "steps": [["endurance-training", 5], ["focused-fire", 2], ["deadly-aspects", 3], ["bestial-swiftness", 1], ["unleashed-fury", 4], ["summon-hawk", 1], ["unleashed-fury", 1], ["ferocity", 3], ["intimidation", 1], ["ferocity", 2], ["bestial-discipline", 2], ["frenzy", 5], ["bestial-wrath", 1], ["deadly-aspects", 2], ["spirit-bond", 2], ["improved-mend-pet", 2], ["lethal-attacks", 5], ["efficiency", 5], ["improved-stings", 3], ["careful-aim", 1]]
        },
        {
          "id": "marksmanship",
          "name": "Marksmanship",
          "steps": [["lethal-attacks", 5], ["improved-stings", 3], ["efficiency", 2], ["rapid-killing", 2], ["efficiency", 3], ["careful-aim", 5], ["trueshot-aura", 1], ["scatter-shot", 1], ["mortal-shots", 5], ["rapid-recuperation", 2], ["barrage", 1], ["sniper-shot", 1], ["barrage", 2], ["ranged-weapon-specialization", 5], ["improved-arcane-shot", 5], ["endurance-training", 5], ["focused-fire", 2], ["hawk-eye", 1]]
        },
        {
          "id": "survival",
          "name": "Survival",
          "steps": [["improved-tracking", 5], ["savage-strikes", 2], ["survivalist", 3], ["deterrence", 1], ["surefooted", 3], ["survivalist", 1], ["counterattack", 1], ["predators-edge", 4], ["strider-kick", 1], ["predators-edge", 1], ["expose-prey", 2], ["resourcefulness", 1], ["lightning-reflexes", 5], ["lacerating-strikes", 1], ["resourcefulness", 1], ["survivalist", 1], ["lethal-attacks", 5], ["improved-stings", 3], ["efficiency", 5], ["careful-aim", 5]]
        }
      ],
      "training": {
        "4": ["Aspect of the Monkey", "Serpent Sting"],
        "6": ["Arcane Shot", "Hunter's Mark"],
        "8": ["Concussive Shot", "Raptor Strike 2"],
        "10": ["Aspect of the Hawk", "Beast Training", "Call Pet", "Dismiss Pet", "Feed Pet", "Revive Pet", "Track Humanoids", "Serpent Sting 2"],
        "12": ["Distracting Shot", "Mend Pet", "Wing Clip", "Arcane Shot 2"],
        "14": ["Eagle Eye", "Eyes of the Beast", "Scare Beast"],
        "16": ["Immolation Trap", "Mongoose Bite", "Raptor Strike 3"],
        "18": ["Multi-Shot", "Track Undead", "Aspect of the Hawk 2", "Serpent Sting 3"],
        "20": ["Aimed Shot", "Aspect of the Cheetah", "Disengage", "Freezing Trap", "Arcane Shot 3", "Distracting Shot 2", "Mend Pet 2"],
        "22": ["Scorpid Sting", "Hunter's Mark 2"],
        "24": ["Beast Lore", "Track Hidden", "Raptor Strike 4"],
        "26": ["Rapid Fire", "Track Elementals", "Immolation Trap 2", "Serpent Sting 4"],
        "28": ["Frost Trap", "Aimed Shot 2", "Arcane Shot 4", "Aspect of the Hawk 3", "Mend Pet 3"],
        "30": ["Aspect of the Beast", "Feign Death", "Counterattack 2", "Distracting Shot 3", "Mongoose Bite 2", "Scare Beast 2"],
        "32": ["Flare", "Track Demons", "Raptor Strike 5", "Trueshot Aura 2"],
        "34": ["Explosive Trap", "Disengage 2", "Serpent Sting 5"],
        "36": ["Viper Sting", "Aimed Shot 3", "Arcane Shot 5", "Immolation Trap 3", "Mend Pet 4", "Summon Hawk 2"],
        "38": ["Aspect of the Hawk 4", "Wing Clip 2"],
        "40": ["Aspect of the Pack", "Track Giants", "Volley", "Aspect of the Beast 2", "Distracting Shot 4", "Freezing Trap 2", "Hunter's Mark 3", "Raptor Strike 6", "Trueshot Aura 3"],
        "42": ["Counterattack 3", "Serpent Sting 6"],
        "44": ["Aimed Shot 4", "Arcane Shot 6", "Explosive Trap 2", "Mend Pet 5", "Mongoose Bite 3"],
        "46": ["Aspect of the Wild", "Immolation Trap 4", "Scare Beast 3", "Viper Sting 2"],
        "48": ["Aspect of the Hawk 5", "Disengage 3", "Raptor Strike 7", "Sniper Shot 2", "Summon Hawk 3"],
        "50": ["Track Dragonkin", "Aspect of the Beast 3", "Distracting Shot 5", "Serpent Sting 7", "Trueshot Aura 4", "Volley 2"],
        "52": ["Aimed Shot 5", "Arcane Shot 7", "Mend Pet 6"],
        "54": ["Counterattack 4", "Explosive Trap 3"],
        "56": ["Aspect of the Wild 2", "Immolation Trap 5", "Raptor Strike 8", "Viper Sting 3"],
        "58": ["Aspect of the Hawk 6", "Hunter's Mark 4", "Mongoose Bite 4", "Serpent Sting 8", "Sniper Shot 3", "Volley 3"],
        "60": ["Aimed Shot 6", "Arcane Shot 8", "Aspect of the Beast 4", "Aspect of the Hawk 7", "Distracting Shot 6", "Freezing Trap 3", "Mend Pet 7", "Serpent Sting 9", "Summon Hawk 4", "Trueshot Aura 5", "Wing Clip 3"]
      },
      "talentSpells": {
        "Trueshot Aura": "trueshot-aura",
        "Counterattack": "counterattack",
        "Summon Hawk": "summon-hawk",
        "Sniper Shot": "sniper-shot"
      },
      "rotations": [
        {
          "name": "Beast Mastery",
          "role": "Ranged damage",
          "builds": ["beast-mastery"],
          "trees": ["beast-mastery"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Hunter's Mark", "level": 6},
                {"name": "Send your pet", "level": 10},
                {"name": "Serpent Sting", "level": 4}
              ]
            },
            {
              "label": "Shoot",
              "steps": [
                {"name": "Auto Shot", "level": 1},
                {"name": "Summon Hawk", "talent": "summon-hawk"},
                {"name": "Arcane Shot", "level": 6},
                {"name": "Multi-Shot", "level": 18},
                {"name": "Aimed Shot", "level": 20}
              ]
            },
            {
              "label": "Up close",
              "steps": [
                {"name": "Raptor Strike", "level": 1},
                {"name": "Mongoose Bite", "level": 16},
                {"name": "Wing Clip", "level": 12, "note": "then step back"}
              ]
            },
            {
              "label": "Burst",
              "steps": [
                {"name": "Intimidation", "talent": "intimidation"},
                {"name": "Bestial Wrath", "talent": "bestial-wrath"},
                {"name": "Rapid Fire", "level": 26}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 9, "text": "You have no pet yet. Shoot from full range, then fight up close."},
            {"from": 10, "to": 60, "text": "Give your pet a moment to hold the enemy before you shoot hard."},
            {"from": 12, "to": 60, "text": "Keep Mend Pet running in longer fights."}
          ],
          "stats": "Agility → Hit → Critical strike → Stamina"
        },
        {
          "name": "Marksmanship",
          "role": "Ranged damage",
          "builds": ["marksmanship"],
          "trees": ["marksmanship"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Hunter's Mark", "level": 6},
                {"name": "Send your pet", "level": 10},
                {"name": "Sniper Shot", "talent": "sniper-shot"},
                {"name": "Aimed Shot", "level": 20},
                {"name": "Serpent Sting", "level": 4}
              ]
            },
            {
              "label": "Shoot",
              "steps": [
                {"name": "Auto Shot", "level": 1},
                {"name": "Multi-Shot", "level": 18},
                {"name": "Arcane Shot", "level": 6},
                {"name": "Aimed Shot", "level": 20}
              ]
            },
            {
              "label": "Up close",
              "steps": [
                {"name": "Scatter Shot", "talent": "scatter-shot"},
                {"name": "Raptor Strike", "level": 1},
                {"name": "Wing Clip", "level": 12, "note": "then step back"}
              ]
            },
            {"label": "Burst", "steps": [{"name": "Rapid Fire", "level": 26}]}
          ],
          "tips": [
            {"from": 1, "to": 9, "text": "You have no pet yet. Shoot from full range, then fight up close."},
            {"from": 8, "to": 60, "text": "Slow enemies with Concussive Shot so they reach you later."},
            {"from": 20, "to": 60, "text": "Open with Aimed Shot from as far away as you can."}
          ],
          "stats": "Agility → Hit → Critical strike → Intellect"
        },
        {
          "name": "Survival",
          "role": "Melee and ranged damage",
          "builds": ["survival"],
          "trees": ["survival"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Immolation Trap", "level": 16, "until": 34},
                {"name": "Explosive Trap", "level": 34},
                {"name": "Hunter's Mark", "level": 6},
                {"name": "Send your pet", "level": 10},
                {"name": "Serpent Sting", "level": 4}
              ]
            },
            {
              "label": "Up close",
              "steps": [
                {"name": "Raptor Strike", "level": 1},
                {"name": "Mongoose Bite", "level": 16},
                {"name": "Counterattack", "talent": "counterattack", "note": "after a parry"},
                {"name": "Strider Kick", "talent": "strider-kick"},
                {"name": "Wing Clip", "level": 12}
              ]
            },
            {
              "label": "Shoot",
              "steps": [
                {"name": "Auto Shot", "level": 1},
                {"name": "Arcane Shot", "level": 6},
                {"name": "Multi-Shot", "level": 18}
              ]
            },
            {
              "label": "In trouble",
              "steps": [
                {"name": "Deterrence", "talent": "deterrence"},
                {"name": "Disengage", "level": 20},
                {"name": "Feign Death", "level": 30}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 9, "text": "You have no pet yet. Shoot from full range, then fight up close."},
            {"from": 16, "to": 60, "text": "Drop a trap before you pull."},
            {
              "from": 16,
              "to": 60,
              "text": "Keep Hunter's Mark on the target: Expose Prey needs it to enable Mongoose Bite."
            }
          ],
          "stats": "Agility → Stamina → Hit → Critical strike"
        }
      ],
      "classQuests": {"10": "Your first pet: Taming the Beast, from a hunter trainer."},
      "macros": [
        {
          "name": "Mark and send your pet",
          "level": 10,
          "why": "Puts Hunter's Mark on your target and sends your pet in.",
          "text": "#showtooltip Hunter's Mark\n/petattack\n/cast [harm,nodead] Hunter's Mark"
        },
        {
          "name": "Sting, pet and Auto Shot",
          "level": 10,
          "why": "A one-button opener. Pressing it again never turns Auto Shot off.",
          "text": "#showtooltip Serpent Sting\n/petattack\n/cast Serpent Sting\n/cast !Auto Shot"
        },
        {
          "name": "Send or recall your pet",
          "level": 10,
          "why": "Sends your pet at your target. Hold Shift to call it back.",
          "text": "/petfollow [mod:shift]\n/petattack [nomod:shift,harm,nodead]"
        },
        {
          "name": "One button for your pet",
          "level": 12,
          "why": "Heals your pet, calls it if it is away, or revives it if it is dead. If its body is too far away, hold Shift to revive.",
          "text": "#showtooltip\n/cast [@pet,dead][nopet,mod:shift] Revive Pet; [nopet] Call Pet; Mend Pet"
        },
        {
          "name": "Fight or run aspect",
          "level": 20,
          "why": "Aspect of the Hawk for damage. Hold Shift for Aspect of the Cheetah to run faster.",
          "text": "#showtooltip\n/cast [mod:shift] Aspect of the Cheetah; Aspect of the Hawk"
        },
        {
          "name": "Safe Freezing Trap",
          "level": 20,
          "why": "Stops your attack and recalls your pet so neither breaks the trap.",
          "text": "#showtooltip\n/stopattack\n/petfollow\n/cast Freezing Trap"
        },
        {
          "name": "Feign Death with pet recall",
          "level": 30,
          "why": "Stops everything and brings your pet back before you play dead.",
          "text": "#showtooltip\n/stopattack\n/stopcasting\n/petfollow\n/cast Feign Death"
        }
      ]
    },
    "mage": {
      "name": "Mage",
      "color": "#3FC7EB",
      "resource": "Mana",
      "trees": [
        {
          "id": "arcane",
          "name": "Arcane",
          "talents": [
            {"id": "wand-specialization", "name": "Wand Specialization", "tier": 0, "col": 1, "max": 2, "desc": "+13/25% wand damage."},
            {"id": "improved-channeling", "name": "Improved Channeling", "tier": 0, "col": 2, "max": 5, "desc": "When hit, Arcane Missiles has a 20/40/60/80/100% chance and Arcane Blast and Arcane Wrath a 14/28/42/56/70% chance not to lose cast time."},
            {"id": "arcane-resilience", "name": "Arcane Resilience", "tier": 0, "col": 3, "max": 3, "desc": "Armor rises by 25/50/75% of your Intellect."},
            {"id": "arcane-subtlety", "name": "Arcane Subtlety", "tier": 1, "col": 1, "max": 2, "desc": "Targets have 8/15 less resistance to your spells, and Arcane spells cause 15/30% less threat."},
            {"id": "magic-absorption", "name": "Magic Absorption", "tier": 1, "col": 2, "max": 2, "desc": "+5/10 to all resistances, and spells you fully resist restore 1/2% Mana."},
            {"id": "arcane-concentration", "name": "Arcane Concentration", "tier": 1, "col": 3, "max": 5, "desc": "Damage spells have a 2/4/6/8/10% chance to make your next one free."},
            {"id": "missile-barrage", "name": "Missile Barrage", "tier": 1, "col": 4, "max": 2, "desc": "Arcane Blast has a 20/40% chance, and your other main nukes 10/20%, to make your next Arcane Missiles free and twice as fast."},
            {"id": "arcane-geometry", "name": "Arcane Geometry", "tier": 2, "col": 1, "max": 2, "desc": "Arcane spells reach 3/6 yards farther."},
            {"id": "arcane-impact", "name": "Arcane Impact", "tier": 2, "col": 2, "max": 3, "desc": "+2/4/6% crit chance with Arcane spells."},
            {"id": "arcane-blast", "name": "Arcane Blast", "tier": 2, "col": 4, "max": 1, "desc": "Quick Arcane hit that stacks 4 times: each cast adds spell damage but doubles its Mana cost."},
            {"id": "arcane-shielding", "name": "Arcane Shielding", "tier": 3, "col": 1, "max": 2, "desc": "Mana Shield loses 17/33% less Mana, and Mage Armor gives 25/50% more resistance."},
            {"id": "improved-counterspell", "name": "Improved Counterspell", "tier": 3, "col": 2, "max": 2, "desc": "Counterspell also silences the target for 2/4 sec."},
            {"id": "arcane-meditation", "name": "Arcane Meditation", "tier": 3, "col": 3, "max": 3, "req": "arcane-concentration", "desc": "17/33/50% of your Mana regeneration continues while casting."},
            {"id": "arcane-wrath", "name": "Arcane Wrath", "tier": 3, "col": 4, "max": 1, "req": "arcane-blast", "desc": "Arcane bolt that gains extra spell damage from your maximum Mana."},
            {"id": "presence-of-mind", "name": "Presence of Mind", "tier": 4, "col": 2, "max": 1, "desc": "Your next spell with a cast time is instant."},
            {"id": "arcane-mind", "name": "Arcane Mind", "tier": 4, "col": 3, "max": 5, "desc": "+2/4/6/8/10% Intellect, and Arcane crits deal 20/40/60/80/100% more bonus damage."},
            {"id": "arcane-instability", "name": "Arcane Instability", "tier": 5, "col": 3, "max": 3, "desc": "+1/2/3% spell damage and +1/2/3% crit chance."},
            {"id": "arcane-power", "name": "Arcane Power", "tier": 6, "col": 2, "max": 1, "req": "presence-of-mind", "desc": "For 15 sec, spells deal 30% more damage and cost 30% more Mana."}
          ]
        },
        {
          "id": "fire",
          "name": "Fire",
          "talents": [
            {"id": "incineration", "name": "Incineration", "tier": 0, "col": 2, "max": 5, "desc": "Fire Blast, Ice Lance, Arcane Blast and Scorch gain 2/4/6/8/10% crit chance."},
            {"id": "accelerant", "name": "Accelerant", "tier": 0, "col": 3, "max": 5, "desc": "Fireball, Frostfire Bolt and Arcane Wrath cast 0.1/0.2/0.3/0.4/0.5 sec faster."},
            {"id": "ignite", "name": "Ignite", "tier": 1, "col": 1, "max": 5, "desc": "Fire crits burn the target for 8/16/24/32/40% of the damage over 4 sec."},
            {"id": "flame-throwing", "name": "Flame Throwing", "tier": 1, "col": 2, "max": 2, "desc": "Fire spells reach 3/6 yards farther."},
            {"id": "impact", "name": "Impact", "tier": 1, "col": 3, "max": 3, "desc": "Fire spells have a 3/7/10% chance to stun for 2 sec."},
            {"id": "burning-soul", "name": "Burning Soul", "tier": 2, "col": 1, "max": 3, "desc": "Fire spells have a 23/47/70% chance not to lose cast time when you are hit and cause 10/20/30% less threat."},
            {"id": "improved-flamestrike", "name": "Improved Flamestrike", "tier": 2, "col": 2, "max": 3, "desc": "Flamestrike gains 5/10/15% crit chance."},
            {"id": "pyroblast", "name": "Pyroblast", "tier": 2, "col": 3, "max": 1, "desc": "Slow, heavy fireball that also burns the target for 12 sec."},
            {"id": "improved-fire-blast", "name": "Improved Fire Blast", "tier": 2, "col": 4, "max": 2, "desc": "Fire Blast cools down 1/2 sec sooner and reaches 8/15 yards farther."},
            {"id": "improved-scorch", "name": "Improved Scorch", "tier": 3, "col": 1, "max": 3, "desc": "Scorch has a 33/67/100% chance to raise Fire damage from you by 3%, stacking 5 times."},
            {"id": "improved-fire-ward", "name": "Improved Fire Ward", "tier": 3, "col": 2, "max": 2, "desc": "Fire Ward has a 10/20% chance to reflect Fire spells."},
            {"id": "heating-up", "name": "Heating Up", "tier": 3, "col": 3, "max": 1, "req": "pyroblast", "desc": "Fire crits and Fire Blast hits make your next Pyroblast cast 25% faster, stacking 3 times."},
            {"id": "master-of-elements", "name": "Master of Elements", "tier": 3, "col": 4, "max": 3, "desc": "Fire and Frost crits refund 10/20/30% of their Mana cost."},
            {"id": "critical-mass", "name": "Critical Mass", "tier": 4, "col": 2, "max": 3, "desc": "+2/4/6% crit chance with Fire spells."},
            {"id": "blast-wave", "name": "Blast Wave", "tier": 4, "col": 3, "max": 1, "desc": "Burst of flame around you that damages enemies and slows them by half for 6 sec."},
            {"id": "fire-power", "name": "Fire Power", "tier": 5, "col": 3, "max": 3, "desc": "Fire spells deal 1/2/3% more for each of your Fire effects on the target, up to 4/8/12%."},
            {"id": "combustion", "name": "Combustion", "tier": 6, "col": 2, "max": 1, "req": "critical-mass", "desc": "Each Fire hit adds 10% Fire crit chance until you land 3 crits."}
          ]
        },
        {
          "id": "frost",
          "name": "Frost",
          "talents": [
            {"id": "frost-warding", "name": "Frost Warding", "tier": 0, "col": 1, "max": 2, "desc": "Frost and Ice Armor are 15/30% stronger, Frost Ward has a 10/20% chance to cancel a Frost spell, and Ice Barrier and Frost Ward absorb 10/20% more."},
            {"id": "improved-frostbolt", "name": "Improved Frostbolt", "tier": 0, "col": 2, "max": 5, "desc": "Frostbolt casts 0.1/0.2/0.3/0.4/0.5 sec faster."},
            {"id": "precision", "name": "Precision", "tier": 0, "col": 3, "max": 3, "desc": "+2/4/6% chance to hit with spells."},
            {"id": "ice-shards", "name": "Ice Shards", "tier": 1, "col": 1, "max": 5, "desc": "Frost crits deal 20/40/60/80/100% more bonus damage."},
            {"id": "frostbite", "name": "Frostbite", "tier": 1, "col": 2, "max": 3, "desc": "Chill effects have a 5/10/15% chance to freeze the target for 5 sec."},
            {"id": "improved-frost-nova", "name": "Improved Frost Nova", "tier": 1, "col": 3, "max": 2, "desc": "Frost Nova cools down 2/4 sec sooner."},
            {"id": "permafrost", "name": "Permafrost", "tier": 1, "col": 4, "max": 3, "desc": "Chills last 11/22/33% longer and slow by 3/7/10% more."},
            {"id": "frost-channeling", "name": "Frost Channeling", "tier": 2, "col": 1, "max": 3, "desc": "Frost spells cost 5/10/15% less Mana and cause 10/20/30% less threat."},
            {"id": "improved-blizzard", "name": "Improved Blizzard", "tier": 2, "col": 2, "max": 3, "desc": "Blizzard slows enemies by 15/25/40%."},
            {"id": "ice-lance", "name": "Ice Lance", "tier": 2, "col": 3, "max": 1, "desc": "Instant Frost hit that deals far more damage to frozen targets."},
            {"id": "arctic-reach", "name": "Arctic Reach", "tier": 3, "col": 1, "max": 2, "desc": "Main Frost spells reach 10/20% farther, and Frost Nova and Cone of Cold cover 10/20% more area."},
            {"id": "ice-block", "name": "Ice Block", "tier": 3, "col": 2, "max": 1, "desc": "Encase yourself in ice for 10 sec: nothing can hurt you, but you cannot act."},
            {"id": "shatter", "name": "Shatter", "tier": 3, "col": 4, "max": 3, "desc": "+17/33/50% crit chance against frozen targets."},
            {"id": "improved-cone-of-cold", "name": "Improved Cone of Cold", "tier": 4, "col": 1, "max": 3, "desc": "Cone of Cold deals 12/23/35% more damage."},
            {"id": "cold-snap", "name": "Cold Snap", "tier": 4, "col": 2, "max": 1, "desc": "Instantly resets your other Frost cooldowns."},
            {"id": "fingers-of-frost", "name": "Fingers of Frost", "tier": 4, "col": 3, "max": 2, "req": "ice-lance", "desc": "Chills have a 15% chance to make your next 1/2 spells treat the target as frozen."},
            {"id": "winters-chill", "name": "Winter's Chill", "tier": 5, "col": 3, "max": 5, "desc": "Frostbolt has a 20/40/60/80/100% chance to make your next Cone of Cold on the target stronger, stacking 5 times."},
            {"id": "ice-barrier", "name": "Ice Barrier", "tier": 6, "col": 2, "max": 1, "req": "cold-snap", "desc": "Shield for 1 min that gives +15% Frost damage, and 5% more plus no pushback while it holds."}
          ]
        }
      ],
      "builds": [
        {
          "id": "frost",
          "name": "Frost",
          "steps": [["improved-frostbolt", 5], ["frostbite", 3], ["ice-shards", 2], ["ice-lance", 1], ["frost-channeling", 3], ["ice-shards", 1], ["ice-block", 1], ["shatter", 3], ["ice-shards", 1], ["cold-snap", 1], ["fingers-of-frost", 2], ["ice-shards", 1], ["permafrost", 3], ["improved-blizzard", 3], ["ice-barrier", 1], ["arcane-resilience", 3], ["wand-specialization", 2], ["arcane-concentration", 5], ["missile-barrage", 2], ["arcane-subtlety", 2], ["magic-absorption", 1], ["arcane-meditation", 3], ["magic-absorption", 1], ["precision", 1]]
        },
        {
          "id": "fire",
          "name": "Fire",
          "steps": [["accelerant", 5], ["ignite", 5], ["pyroblast", 1], ["improved-fire-blast", 2], ["burning-soul", 2], ["heating-up", 1], ["master-of-elements", 3], ["burning-soul", 1], ["blast-wave", 1], ["critical-mass", 3], ["improved-scorch", 3], ["fire-power", 3], ["combustion", 1], ["incineration", 5], ["precision", 3], ["improved-flamestrike", 3], ["flame-throwing", 2], ["impact", 3], ["wand-specialization", 2], ["arcane-resilience", 2]]
        },
        {
          "id": "arcane",
          "name": "Arcane",
          "steps": [["improved-channeling", 5], ["arcane-concentration", 5], ["arcane-blast", 1], ["missile-barrage", 2], ["arcane-resilience", 2], ["arcane-wrath", 1], ["arcane-meditation", 3], ["arcane-resilience", 1], ["presence-of-mind", 1], ["arcane-mind", 5], ["arcane-instability", 3], ["arcane-impact", 1], ["arcane-power", 1], ["precision", 3], ["incineration", 5], ["arcane-impact", 2], ["arcane-subtlety", 2], ["wand-specialization", 2], ["accelerant", 5], ["arcane-geometry", 1]]
        }
      ],
      "training": {
        "4": ["Conjure Water", "Frostbolt"],
        "6": ["Conjure Food", "Fire Blast", "Fireball 2"],
        "8": ["Arcane Missiles", "Polymorph", "Frostbolt 2"],
        "10": ["Frost Nova", "Conjure Water 2", "Frost Armor 2"],
        "12": ["Dampen Magic", "Slow Fall", "Conjure Food 2", "Fireball 3"],
        "14": ["Arcane Explosion", "Arcane Intellect 2", "Fire Blast 2", "Frostbolt 3"],
        "16": ["Flamestrike", "Arcane Missiles 2"],
        "18": ["Amplify Magic", "Remove Lesser Curse", "Fireball 4"],
        "20": ["Blink", "Blizzard", "Evocation", "Fire Ward", "Mana Shield", "Teleport: Ironforge", "Teleport: Orgrimmar", "Teleport: Stormwind", "Teleport: Undercity", "Conjure Water 3", "Frost Armor 3", "Frostbolt 4", "Polymorph 2"],
        "22": ["Frost Ward", "Scorch", "Arcane Explosion 2", "Conjure Food 3", "Fire Blast 3"],
        "24": ["Counterspell", "Arcane Missiles 3", "Dampen Magic 2", "Fireball 5", "Flamestrike 2", "Pyroblast 2"],
        "26": ["Cone of Cold", "Frost Nova 2", "Frostbolt 5"],
        "28": ["Conjure Mana Agate", "Arcane Intellect 3", "Blizzard 2", "Ice Lance 2", "Mana Shield 2", "Scorch 2"],
        "30": ["Ice Armor", "Teleport: Darnassus", "Teleport: Thunder Bluff", "Amplify Magic 2", "Arcane Blast 2", "Arcane Explosion 3", "Conjure Water 4", "Fire Blast 4", "Fire Ward 2", "Fireball 6", "Pyroblast 3"],
        "32": ["Arcane Missiles 4", "Conjure Food 4", "Flamestrike 3", "Frost Ward 2", "Frostbolt 6"],
        "34": ["Mage Armor", "Cone of Cold 2", "Ice Lance 3", "Scorch 3"],
        "36": ["Arcane Wrath 2", "Blast Wave 2", "Blizzard 3", "Dampen Magic 3", "Fireball 7", "Mana Shield 3", "Pyroblast 4"],
        "38": ["Conjure Mana Jade", "Arcane Explosion 4", "Fire Blast 5", "Frostbolt 7"],
        "40": ["Frostfire Bolt", "Portal: Ironforge", "Portal: Orgrimmar", "Portal: Stormwind", "Portal: Undercity", "Arcane Blast 3", "Arcane Missiles 5", "Conjure Water 5", "Fire Ward 3", "Flamestrike 4", "Frost Nova 3", "Ice Armor 2", "Polymorph 3", "Scorch 4"],
        "42": ["Amplify Magic 3", "Arcane Intellect 4", "Cone of Cold 3", "Conjure Food 5", "Fireball 8", "Frost Ward 3", "Ice Lance 4", "Pyroblast 5"],
        "44": ["Blast Wave 3", "Blizzard 4", "Frostbolt 8", "Mana Shield 4"],
        "46": ["Arcane Explosion 5", "Fire Blast 6", "Ice Barrier 2", "Mage Armor 2", "Scorch 5"],
        "48": ["Conjure Mana Citrine", "Arcane Missiles 6", "Arcane Wrath 3", "Dampen Magic 4", "Fireball 9", "Flamestrike 5", "Ice Lance 5", "Pyroblast 6"],
        "50": ["Portal: Darnassus", "Portal: Thunder Bluff", "Arcane Blast 4", "Cone of Cold 4", "Conjure Water 6", "Fire Ward 4", "Frostbolt 9", "Frostfire Bolt 2", "Ice Armor 3"],
        "52": ["Blast Wave 4", "Blizzard 5", "Conjure Food 6", "Frost Ward 4", "Ice Barrier 3", "Mana Shield 5", "Scorch 6"],
        "54": ["Amplify Magic 4", "Arcane Explosion 6", "Fire Blast 7", "Fireball 10", "Frost Nova 4", "Pyroblast 7"],
        "56": ["Arcane Intellect 5", "Arcane Missiles 7", "Arcane Missiles 8", "Flamestrike 6", "Frostbolt 10", "Ice Lance 6"],
        "58": ["Conjure Mana Ruby", "Cone of Cold 5", "Ice Barrier 4", "Mage Armor 3", "Scorch 7"],
        "60": ["Arcane Blast 5", "Arcane Wrath 4", "Blast Wave 5", "Blizzard 6", "Conjure Food 7", "Conjure Water 7", "Conjure Water 8", "Dampen Magic 5", "Fire Ward 5", "Fireball 11", "Fireball 12", "Frost Ward 5", "Frostbolt 11", "Frostfire Bolt 3", "Ice Armor 4", "Mana Shield 6", "Pyroblast 8"]
      },
      "talentSpells": {
        "Pyroblast": "pyroblast",
        "Blast Wave": "blast-wave",
        "Ice Barrier": "ice-barrier",
        "Ice Lance": "ice-lance",
        "Arcane Blast": "arcane-blast",
        "Arcane Wrath": "arcane-wrath"
      },
      "rotations": [
        {
          "name": "Frost",
          "role": "Ranged damage",
          "builds": ["frost"],
          "trees": ["frost"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Ice Barrier", "talent": "ice-barrier"},
                {"name": "Fireball", "level": 1, "until": 4},
                {"name": "Frostbolt", "level": 4}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Fireball", "level": 1, "until": 4},
                {"name": "Frostbolt", "level": 4},
                {"name": "Frost Nova", "level": 10, "note": "then step back"},
                {"name": "Ice Lance", "talent": "ice-lance", "note": "while frozen"},
                {"name": "Fire Blast", "level": 6},
                {"name": "Wand to finish", "level": 5}
              ]
            },
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Arcane Explosion", "level": 14, "until": 20},
                {"name": "Cone of Cold", "level": 26},
                {"name": "Blizzard", "level": 20}
              ]
            },
            {
              "label": "In trouble",
              "steps": [
                {"name": "Ice Block", "talent": "ice-block"},
                {"name": "Blink", "level": 20},
                {"name": "Cold Snap", "talent": "cold-snap"}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 3, "text": "Fireball is all you have. Start from full range."},
            {"from": 10, "to": 60, "text": "Freeze with Frost Nova and step back for free casts."},
            {"from": 8, "to": 60, "text": "Polymorph a second enemy."}
          ],
          "stats": "Spell Power → Spell Hit → Critical strike → Intellect"
        },
        {
          "name": "Fire",
          "role": "Ranged damage",
          "builds": ["fire"],
          "trees": ["fire"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Pyroblast", "talent": "pyroblast"},
                {"name": "Fireball", "level": 1}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Fireball", "level": 1},
                {"name": "Scorch", "level": 22},
                {"name": "Fire Blast", "level": 6},
                {"name": "Wand to finish", "level": 5}
              ]
            },
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Flamestrike", "level": 16},
                {"name": "Blast Wave", "talent": "blast-wave"},
                {"name": "Arcane Explosion", "level": 14}
              ]
            },
            {"label": "Burst", "steps": [{"name": "Combustion", "talent": "combustion"}]}
          ],
          "tips": [
            {"from": 1, "to": 9, "text": "Fireball from full range, then finish with your wand."},
            {"from": 10, "to": 60, "text": "Freeze with Frost Nova and step back."},
            {"from": 25, "to": 60, "text": "Cast Pyroblast again when Heating Up has stacked."}
          ],
          "stats": "Spell Power → Critical strike → Spell Hit → Intellect"
        },
        {
          "name": "Arcane",
          "role": "Ranged damage",
          "builds": ["arcane"],
          "trees": ["arcane"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Fireball", "level": 1, "until": 4},
                {"name": "Frostbolt", "level": 4, "untilTalent": "arcane-blast"},
                {"name": "Arcane Blast", "talent": "arcane-blast"}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Fireball", "level": 1, "until": 4},
                {"name": "Frostbolt", "level": 4, "untilTalent": "arcane-blast"},
                {"name": "Arcane Blast", "talent": "arcane-blast"},
                {"name": "Arcane Missiles", "level": 8},
                {"name": "Arcane Wrath", "talent": "arcane-wrath"},
                {"name": "Fire Blast", "level": 6},
                {"name": "Wand to finish", "level": 5}
              ]
            },
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Arcane Explosion", "level": 14},
                {"name": "Frost Nova", "level": 10}
              ]
            },
            {
              "label": "Burst",
              "steps": [
                {"name": "Presence of Mind", "talent": "presence-of-mind"},
                {"name": "Arcane Power", "talent": "arcane-power"}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 19, "text": "Level with Frostbolt until you get Arcane Blast."},
            {"from": 20, "to": 60, "text": "Stop stacking Arcane Blast before it drains your Mana."},
            {"from": 20, "to": 60, "text": "Use Evocation to refill your Mana."}
          ],
          "stats": "Spell Power → Intellect → Spell Hit → Critical strike"
        }
      ],
      "classQuests": {},
      "macros": [
        {
          "name": "Wand without stopping",
          "level": 5,
          "why": "Starts your wand. Pressing it again never turns it off, so you can tap it freely. Needs a wand.",
          "text": "#showtooltip Shoot\n/cast !Shoot"
        },
        {
          "name": "Make water or food",
          "level": 6,
          "why": "Conjures water. Hold Shift for food.",
          "text": "#showtooltip\n/cast [mod:shift] Conjure Food; Conjure Water"
        },
        {
          "name": "Polymorph your focus",
          "level": 8,
          "why": "Sheeps your focus again while you keep fighting your target.",
          "text": "#showtooltip\n/cast [@focus,harm,nodead][harm,nodead] Polymorph"
        },
        {
          "name": "Remove a curse",
          "level": 18,
          "why": "Cleans the ally you point at, your target, or yourself.",
          "text": "#showtooltip\n/cast [@mouseover,help,nodead][help,nodead][@player] Remove Lesser Curse"
        },
        {
          "name": "Blink right now",
          "level": 20,
          "why": "Stops your cast so Blink goes off at once.",
          "text": "#showtooltip\n/stopcasting\n/cast Blink"
        },
        {
          "name": "Counterspell your focus",
          "level": 24,
          "why": "Stops your cast and interrupts your focus, or else your target.",
          "text": "#showtooltip\n/stopcasting\n/cast [@focus,harm,nodead][harm,nodead] Counterspell"
        },
        {
          "name": "Ice Block on and off",
          "level": 25,
          "talent": "Ice Block",
          "why": "Puts you in Ice Block at once. Press again to come out early.",
          "text": "#showtooltip Ice Block\n/cancelaura Ice Block\n/stopcasting\n/cast Ice Block"
        }
      ]
    },
    "paladin": {
      "name": "Paladin",
      "color": "#F48CBA",
      "resource": "Mana",
      "trees": [
        {
          "id": "holy",
          "name": "Holy",
          "talents": [
            {"id": "spiritual-focus", "name": "Spiritual Focus", "tier": 0, "col": 2, "max": 5, "desc": "14/28/42/56/70% chance not to lose cast time on heals when you are hit."},
            {"id": "divine-strength", "name": "Divine Strength", "tier": 0, "col": 3, "max": 5, "desc": "+2/4/6/8/10% Strength."},
            {"id": "healing-light", "name": "Healing Light", "tier": 1, "col": 1, "max": 3, "desc": "Holy Light, Flash of Light and Holy Shock heal for 4/8/12% more."},
            {"id": "reverence", "name": "Reverence", "tier": 1, "col": 2, "max": 2, "desc": "15/30% of your Mana regeneration continues while casting."},
            {"id": "improved-seals", "name": "Improved Seals", "tier": 1, "col": 3, "max": 5, "desc": "Seals and Judgements deal 3/6/9/12/15% more damage."},
            {"id": "purifying-power", "name": "Purifying Power", "tier": 1, "col": 4, "max": 2, "desc": "Cleanse and Purify cost 10/20% less Mana; Exorcism and Holy Wrath cool down 17/33% faster."},
            {"id": "divine-favor", "name": "Divine Favor", "tier": 2, "col": 1, "max": 1, "desc": "Your next Flash of Light, Holy Light or Holy Shock always crits."},
            {"id": "illumination", "name": "Illumination", "tier": 2, "col": 2, "max": 5, "req": "reverence", "desc": "Healing crits have a 20/40/60/80/100% chance to refund 70% of the spell's base Mana."},
            {"id": "holy-conduit", "name": "Holy Conduit", "tier": 2, "col": 3, "max": 2, "desc": "Consecration, Holy Wrath, Exorcism and Hammer of Wrath cost 20/40% less Mana."},
            {"id": "divine-precision", "name": "Divine Precision", "tier": 3, "col": 1, "max": 2, "desc": "+4/8% chance to hit with Holy spells, and Silences on you are 10/20% shorter."},
            {"id": "infusion-of-light", "name": "Infusion of Light", "tier": 3, "col": 2, "max": 2, "desc": "Holy Shock and Flash of Light crits make Holy Light cast 0.5/1 sec faster for 15 sec."},
            {"id": "oath-of-light", "name": "Oath of Light", "tier": 3, "col": 3, "max": 1, "desc": "Mark one ally for an hour to receive stronger Holy Light, Flash of Light and Holy Shock heals."},
            {"id": "consecrated-ground", "name": "Consecrated Ground", "tier": 4, "col": 1, "max": 2, "desc": "Holy spells deal 5/10% more damage to the first 4 enemies entering your Consecration."},
            {"id": "holy-shock", "name": "Holy Shock", "tier": 4, "col": 2, "max": 1, "desc": "Instant Holy blast that damages an enemy or heals an ally."},
            {"id": "boundless-light", "name": "Boundless Light", "tier": 4, "col": 3, "max": 2, "req": "holy-shock", "desc": "Holy Shock is 15/30% more likely to crit on allies without your Oath of Light."},
            {"id": "holy-power", "name": "Holy Power", "tier": 5, "col": 3, "max": 5, "desc": "Holy healing crits heal for 10/20/30/40/50% more."},
            {"id": "lights-vigil", "name": "Light's Vigil", "tier": 6, "col": 2, "max": 1, "req": "holy-shock", "desc": "Mark an ally for 30 sec: your next Holy Shock on them has no cooldown and heals their whole party."}
          ]
        },
        {
          "id": "protection",
          "name": "Protection",
          "talents": [
            {"id": "divine-intellect", "name": "Divine Intellect", "tier": 0, "col": 2, "max": 5, "desc": "+2/4/6/8/10% Intellect."},
            {"id": "redoubt", "name": "Redoubt", "tier": 0, "col": 3, "max": 5, "desc": "Being hit in melee can raise your block chance by 6/12/18/24/30% for 10 sec or 5 blocks."},
            {"id": "precision", "name": "Precision", "tier": 1, "col": 1, "max": 3, "desc": "+1/2/3% chance to hit."},
            {"id": "guardians-favor", "name": "Guardian's Favor", "tier": 1, "col": 2, "max": 2, "desc": "Blessing of Protection cools down 1/2 min sooner and Blessing of Freedom lasts 3/6 sec longer."},
            {"id": "sacred-duty", "name": "Sacred Duty", "tier": 1, "col": 4, "max": 2, "desc": "Divine Shield, Divine Protection and Templar's Bulwark cool down 30/60 sec sooner; Forbearance is 5/10 sec shorter."},
            {"id": "templars-bulwark", "name": "Templar's Bulwark", "tier": 2, "col": 1, "max": 1, "desc": "Shield yourself for your full maximum health for 8 sec. Causes Forbearance."},
            {"id": "improved-hammer-of-justice", "name": "Improved Hammer of Justice", "tier": 2, "col": 2, "max": 3, "desc": "Hammer of Justice cools down 5/10/15 sec sooner."},
            {"id": "shield-specialization", "name": "Shield Specialization", "tier": 2, "col": 3, "max": 2, "req": "redoubt", "desc": "Your shield absorbs 15/30% more, and blocks have a 50/100% chance to restore 4% Mana."},
            {"id": "toughness", "name": "Toughness", "tier": 2, "col": 4, "max": 5, "desc": "+2/4/6/8/10% armor from items."},
            {"id": "swift-judgement", "name": "Swift Judgement", "tier": 3, "col": 1, "max": 1, "req": "templars-bulwark", "desc": "A second Judgement with its own cooldown that does not use up your Seal."},
            {"id": "improved-righteous-fury", "name": "Improved Righteous Fury", "tier": 3, "col": 2, "max": 3, "desc": "Take 4/8/12% less damage while Righteous Fury is active."},
            {"id": "anticipation", "name": "Anticipation", "tier": 3, "col": 3, "max": 5, "desc": "+4/8/12/16/20 Defense skill."},
            {"id": "stoicism", "name": "Stoicism", "tier": 4, "col": 1, "max": 2, "desc": "Stuns and Charms on you are 10/20% shorter."},
            {"id": "holy-shield", "name": "Holy Shield", "tier": 4, "col": 2, "max": 1, "desc": "+30% block chance for 10 sec, and blocks deal Holy damage with extra threat."},
            {"id": "reckoning", "name": "Reckoning", "tier": 4, "col": 3, "max": 5, "desc": "8/16/24/32/40% chance after a block and 20/40/60/80/100% after being crit to gain an extra attack."},
            {"id": "iron-creed", "name": "Iron Creed", "tier": 5, "col": 3, "max": 3, "desc": "Holy Strike causes 10/20/30% more threat and, with Righteous Fury, cuts damage taken by 2/4/6% for 6 sec."},
            {"id": "shieldsworn", "name": "Shieldsworn", "tier": 6, "col": 2, "max": 1, "req": "holy-shield", "desc": "Holy Strike cools down 4 sec sooner, uses your shield and lets you block spells for 6 sec."}
          ]
        },
        {
          "id": "retribution",
          "name": "Retribution",
          "talents": [
            {"id": "deflection", "name": "Deflection", "tier": 0, "col": 2, "max": 5, "desc": "+1/2/3/4/5% chance to parry."},
            {"id": "benediction", "name": "Benediction", "tier": 0, "col": 3, "max": 5, "desc": "Instant spells and abilities cost 2/4/6/8/10% less Mana."},
            {"id": "improved-judgement", "name": "Improved Judgement", "tier": 1, "col": 1, "max": 2, "desc": "Judgement cools down 1/2 sec sooner."},
            {"id": "conviction", "name": "Conviction", "tier": 1, "col": 2, "max": 3, "desc": "+2/4/6% crit chance with spells and attacks."},
            {"id": "sanctified-judgement", "name": "Sanctified Judgement", "tier": 1, "col": 3, "max": 3, "desc": "Judgement has a 33/66/100% chance to refund 20/40/60% of the Seal's Mana cost."},
            {"id": "vindication", "name": "Vindication", "tier": 2, "col": 1, "max": 3, "desc": "Melee hits can lower the target's Attack Power by 68/136/204 for 30 sec."},
            {"id": "unyielding-faith", "name": "Unyielding Faith", "tier": 2, "col": 2, "max": 2, "desc": "Fears and Disorients on you are 15/30% shorter."},
            {"id": "seal-of-command", "name": "Seal of Command", "tier": 2, "col": 3, "max": 1, "desc": "New Seal: hits can deal 70% weapon damage as extra Holy damage. Judging it hits stunned targets harder."},
            {"id": "pursuit-of-justice", "name": "Pursuit of Justice", "tier": 2, "col": 4, "max": 2, "desc": "+8/15% movement and mounted speed."},
            {"id": "eye-for-an-eye", "name": "Eye for an Eye", "tier": 3, "col": 1, "max": 2, "desc": "Attackers that crit you take 5/10% of that damage back."},
            {"id": "sacred-arbiter", "name": "Sacred Arbiter", "tier": 3, "col": 2, "max": 1, "desc": "Holy Strike deals 20% more damage and refreshes your Judgements on the target."},
            {"id": "two-handed-weapon-specialization", "name": "Two-Handed Weapon Specialization", "tier": 3, "col": 4, "max": 3, "desc": "With a two-handed weapon: +2/4/6% Physical and Holy damage and 7/14/20% less threat."},
            {"id": "turn-evil", "name": "Turn Evil", "tier": 4, "col": 1, "max": 2, "desc": "Turn Undead casts 0.5/1 sec faster, cools down 5/10 sec sooner and works on Demons."},
            {"id": "repentance", "name": "Repentance", "tier": 4, "col": 2, "max": 1, "desc": "Incapacitates a humanoid for up to 6 sec. Damage breaks it."},
            {"id": "vengeance", "name": "Vengeance", "tier": 4, "col": 3, "max": 3, "req": "seal-of-command", "desc": "Crits raise Physical and Holy damage by 1/2/3% for 30 sec, stacking 5 times."},
            {"id": "champion-of-the-light", "name": "Champion of the Light", "tier": 5, "col": 3, "max": 5, "desc": "Spell damage rises by 12/24/36/48/60% of your Intellect, and Hammer of Wrath casts 0.2/0.4/0.6/0.8/1 sec faster."},
            {"id": "unsealed-wrath", "name": "Unsealed Wrath", "tier": 6, "col": 2, "max": 1, "req": "repentance", "desc": "Hits store up to 3 copies of your Seal; striking with a different Seal releases them all."}
          ]
        }
      ],
      "builds": [
        {
          "id": "retribution",
          "name": "Retribution",
          "steps": [["benediction", 5], ["conviction", 3], ["sanctified-judgement", 2], ["seal-of-command", 1], ["sanctified-judgement", 1], ["pursuit-of-justice", 2], ["improved-judgement", 1], ["sacred-arbiter", 1], ["two-handed-weapon-specialization", 3], ["improved-judgement", 1], ["vengeance", 3], ["repentance", 1], ["deflection", 5], ["vindication", 1], ["unsealed-wrath", 1], ["divine-strength", 5], ["improved-seals", 5], ["holy-conduit", 2], ["champion-of-the-light", 5], ["vindication", 2], ["unyielding-faith", 1]]
        },
        {
          "id": "protection",
          "name": "Protection",
          "steps": [["redoubt", 5], ["precision", 3], ["sacred-duty", 2], ["templars-bulwark", 1], ["shield-specialization", 2], ["toughness", 2], ["swift-judgement", 1], ["improved-righteous-fury", 3], ["toughness", 1], ["holy-shield", 1], ["reckoning", 5], ["iron-creed", 3], ["toughness", 1], ["shieldsworn", 1], ["anticipation", 5], ["stoicism", 2], ["toughness", 1], ["improved-hammer-of-justice", 3], ["divine-intellect", 5], ["guardians-favor", 2], ["benediction", 2]]
        },
        {
          "id": "holy",
          "name": "Holy",
          "steps": [["spiritual-focus", 5], ["healing-light", 3], ["reverence", 2], ["divine-favor", 1], ["illumination", 4], ["oath-of-light", 1], ["illumination", 1], ["infusion-of-light", 2], ["divine-precision", 1], ["holy-shock", 1], ["boundless-light", 2], ["holy-conduit", 2], ["holy-power", 5], ["lights-vigil", 1], ["divine-intellect", 5], ["benediction", 5], ["divine-precision", 1], ["purifying-power", 2], ["consecrated-ground", 2], ["improved-seals", 5]]
        }
      ],
      "training": {
        "4": ["Blessing of Might", "Judgement"],
        "6": ["Divine Protection", "Holy Strike", "Seal of the Crusader", "Holy Light 2"],
        "8": ["Hammer of Justice", "Purify"],
        "10": ["Blessing of Protection", "Lay on Hands", "Righteous Fury", "Seal of Fury", "Devotion Aura 2", "Seal of Righteousness 2"],
        "12": ["Redemption", "Blessing of Might 2", "Holy Strike 2", "Seal of the Crusader 2"],
        "14": ["Blessing of Wisdom", "Holy Light 3"],
        "16": ["Retribution Aura"],
        "18": ["Blessing of Freedom", "Divine Protection 2", "Seal of Fury 2", "Seal of Righteousness 3"],
        "20": ["Consecration", "Exorcism", "Flash of Light", "Devotion Aura 3", "Holy Strike 3"],
        "22": ["Concentration Aura", "Seal of Justice", "Blessing of Might 3", "Holy Light 4", "Seal of the Crusader 3"],
        "24": ["Turn Undead", "Blessing of Protection 2", "Blessing of Wisdom 2", "Hammer of Justice 2", "Redemption 2"],
        "26": ["Flash of Light 2", "Retribution Aura 2", "Seal of Fury 3", "Seal of Righteousness 4"],
        "28": ["Shadow Resistance Aura", "Exorcism 2", "Holy Strike 4"],
        "30": ["Divine Intervention", "Seal of Light", "Consecration 2", "Devotion Aura 4", "Holy Light 5", "Lay on Hands 2", "Seal of Command 2"],
        "32": ["Frost Resistance Aura", "Blessing of Might 4", "Seal of the Crusader 4"],
        "34": ["Divine Shield", "Blessing of Wisdom 3", "Flash of Light 3", "Seal of Fury 4", "Seal of Righteousness 5"],
        "36": ["Fire Resistance Aura", "Exorcism 3", "Holy Strike 5", "Redemption 3", "Retribution Aura 3"],
        "38": ["Seal of Wisdom", "Blessing of Protection 3", "Holy Light 6", "Turn Undead 2"],
        "40": ["Consecration 3", "Devotion Aura 5", "Hammer of Justice 3", "Holy Shield 2", "Holy Shock 2", "Seal of Command 3", "Seal of Light 2", "Shadow Resistance Aura 2"],
        "42": ["Cleanse", "Blessing of Might 5", "Flash of Light 4", "Seal of Fury 5", "Seal of Righteousness 6", "Seal of the Crusader 5"],
        "44": ["Hammer of Wrath", "Blessing of Wisdom 4", "Exorcism 4", "Frost Resistance Aura 2", "Holy Strike 6"],
        "46": ["Blessing of Sacrifice", "Holy Light 7", "Retribution Aura 4"],
        "48": ["Fire Resistance Aura 2", "Holy Shock 3", "Redemption 4", "Seal of Wisdom 2"],
        "50": ["Holy Wrath", "Consecration 4", "Devotion Aura 6", "Divine Shield 2", "Flash of Light 5", "Holy Shield 3", "Lay on Hands 3", "Seal of Command 4", "Seal of Fury 6", "Seal of Light 3", "Seal of Righteousness 7"],
        "52": ["Greater Blessing of Might", "Blessing of Might 6", "Exorcism 5", "Hammer of Wrath 2", "Holy Strike 7", "Seal of the Crusader 6", "Shadow Resistance Aura 3", "Turn Undead 3"],
        "54": ["Greater Blessing of Wisdom", "Blessing of Sacrifice 2", "Blessing of Wisdom 5", "Hammer of Justice 4", "Holy Light 8"],
        "56": ["Frost Resistance Aura 3", "Holy Shock 4", "Retribution Aura 5"],
        "58": ["Flash of Light 6", "Seal of Fury 7", "Seal of Righteousness 8", "Seal of Wisdom 3"],
        "60": ["Blessing of Might 7", "Blessing of Wisdom 6", "Consecration 5", "Devotion Aura 7", "Exorcism 6", "Fire Resistance Aura 3", "Greater Blessing of Might 2", "Greater Blessing of Wisdom 2", "Hammer of Wrath 3", "Holy Light 9", "Holy Shield 4", "Holy Strike 8", "Holy Wrath 2", "Redemption 5", "Seal of Command 5", "Seal of Light 4"]
      },
      "talentSpells": {"Seal of Command": "seal-of-command", "Holy Shield": "holy-shield", "Holy Shock": "holy-shock"},
      "rotations": [
        {
          "name": "Retribution",
          "role": "Melee damage",
          "builds": ["retribution"],
          "trees": ["retribution"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Blessing of Might", "level": 4},
                {"name": "Seal of Righteousness", "level": 1, "untilTalent": "seal-of-command"},
                {"name": "Seal of Command", "talent": "seal-of-command"},
                {"name": "Judgement", "level": 4}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Auto attack", "level": 1},
                {"name": "Holy Strike", "level": 6},
                {"name": "Judgement", "level": 4, "note": "then renew your Seal"},
                {"name": "Exorcism", "level": 20, "note": "undead and demons"},
                {"name": "Hammer of Wrath", "level": 44, "note": "to finish"}
              ]
            },
            {"label": "Two or more enemies", "steps": [{"name": "Consecration", "level": 20}]},
            {
              "label": "In trouble",
              "steps": [
                {"name": "Hammer of Justice", "level": 8, "note": "then heal"},
                {"name": "Divine Protection", "level": 6, "until": 34},
                {"name": "Divine Shield", "level": 34},
                {"name": "Lay on Hands", "level": 10}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 3, "text": "Put up your Seal and swing."},
            {"from": 4, "to": 60, "text": "Judge right away, then put your Seal back up."},
            {"from": 8, "to": 60, "text": "Hammer of Justice buys time for a heal."}
          ],
          "stats": "Strength → Hit → Critical strike → Intellect"
        },
        {
          "name": "Protection",
          "role": "Tank",
          "builds": ["protection"],
          "trees": ["protection"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Righteous Fury", "level": 10},
                {"name": "Seal of Righteousness", "level": 1},
                {"name": "Judgement", "level": 4}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Auto attack", "level": 1},
                {"name": "Holy Shield", "talent": "holy-shield"},
                {"name": "Holy Strike", "level": 6},
                {"name": "Judgement", "level": 4, "note": "then renew your Seal"},
                {"name": "Swift Judgement", "talent": "swift-judgement"}
              ]
            },
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Consecration", "level": 20},
                {"name": "Holy Shield", "talent": "holy-shield"},
                {"name": "Holy Wrath", "level": 50, "note": "undead and demons"}
              ]
            },
            {
              "label": "In trouble",
              "steps": [
                {"name": "Templar's Bulwark", "talent": "templars-bulwark"},
                {"name": "Hammer of Justice", "level": 8},
                {"name": "Lay on Hands", "level": 10}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 9, "text": "You have no threat ability yet, so play it like Retribution."},
            {"from": 10, "to": 60, "text": "Keep Righteous Fury on whenever you tank."},
            {"from": 8, "to": 60, "text": "Stun casters with Hammer of Justice."}
          ],
          "stats": "Stamina & Armor → Defense → Block → Strength"
        },
        {
          "name": "Holy",
          "role": "Healer",
          "builds": ["holy"],
          "trees": ["holy"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Oath of Light", "talent": "oath-of-light", "note": "on the tank"},
                {"name": "Light's Vigil", "talent": "lights-vigil"},
                {"name": "Blessing of Wisdom", "level": 14}
              ]
            },
            {
              "label": "Heal",
              "steps": [
                {"name": "Holy Shock", "talent": "holy-shock"},
                {"name": "Flash of Light", "level": 20, "note": "small hits"},
                {"name": "Holy Light", "level": 1, "note": "big hits"}
              ]
            },
            {
              "label": "Emergency",
              "steps": [
                {"name": "Divine Favor", "talent": "divine-favor"},
                {"name": "Lay on Hands", "level": 10},
                {"name": "Blessing of Protection", "level": 10}
              ]
            },
            {
              "label": "Solo",
              "steps": [
                {"name": "Seal of Righteousness", "level": 1},
                {"name": "Judgement", "level": 4},
                {"name": "Holy Strike", "level": 6},
                {"name": "Exorcism", "level": 20, "note": "undead and demons"}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 19, "text": "Holy Light is your only heal, so start it early."},
            {"from": 20, "to": 60, "text": "Use Flash of Light for small top-ups to save Mana."},
            {"from": 20, "to": 60, "text": "Pair Divine Favor with a big Holy Light in an emergency."}
          ],
          "stats": "Healing Power → Intellect → Critical strike → Mana regeneration"
        }
      ],
      "classQuests": {
        "12": "Redemption: a quest from your paladin trainer.",
        "20": "Alliance: The Tome of Valor starts the chain for Verigan's Fist. Undead paladins have their own weapon chain.",
        "40": "Your class mount: ask a paladin trainer for the quest."
      },
      "macros": [
        {
          "name": "Judge and keep swinging",
          "level": 4,
          "why": "Uses Judgement and makes sure you are attacking.",
          "text": "#showtooltip\n/startattack\n/cast Judgement"
        },
        {
          "name": "Stun under your mouse",
          "level": 8,
          "why": "Stops your cast and stuns the enemy you point at, or your target.",
          "text": "#showtooltip\n/stopcasting\n/cast [@mouseover,harm,nodead][harm,nodead] Hammer of Justice"
        },
        {
          "name": "Remove poison or disease",
          "level": 8,
          "why": "Cleans the ally you point at, your target, or yourself. Swap Purify for Cleanse at level 42.",
          "text": "#showtooltip\n/cast [@mouseover,help,nodead][help,nodead][@player] Purify"
        },
        {
          "name": "Save an ally",
          "level": 10,
          "why": "Lay on Hands on the ally you point at, your target, or yourself.",
          "text": "#showtooltip\n/stopcasting\n/cast [@mouseover,help,nodead][help,nodead][@player] Lay on Hands"
        },
        {
          "name": "Heal under your mouse",
          "level": 20,
          "why": "Holy Light on whoever you point at, your target, or yourself. Hold Shift for the quicker Flash of Light.",
          "text": "#showtooltip\n/cast [mod:shift,@mouseover,help,nodead][mod:shift,help,nodead][mod:shift,@player] Flash of Light; [@mouseover,help,nodead][help,nodead][@player] Holy Light"
        },
        {
          "name": "Divine Shield panic button",
          "level": 34,
          "why": "Stops your cast and shields you at once.",
          "text": "#showtooltip\n/stopcasting\n/cast Divine Shield"
        }
      ]
    },
    "priest": {
      "name": "Priest",
      "color": "#FFFFFF",
      "resource": "Mana",
      "trees": [
        {
          "id": "discipline",
          "name": "Discipline",
          "talents": [
            {"id": "power-in-light", "name": "Power in Light", "tier": 0, "col": 1, "max": 5, "desc": "Smite and Penance deal 2/4/6/8/10% more to targets with your Holy Fire or Shadow Word: Pain."},
            {"id": "wand-specialization", "name": "Wand Specialization", "tier": 0, "col": 2, "max": 2, "desc": "+13/25% wand damage."},
            {"id": "twin-disciplines", "name": "Twin Disciplines", "tier": 0, "col": 3, "max": 5, "desc": "Instant spells deal and heal 1/2/3/4/5% more."},
            {"id": "silent-resolve", "name": "Silent Resolve", "tier": 1, "col": 1, "max": 3, "desc": "Spells cause 10/20/30% less threat, and Stuns, Fears and Silences on you are 5/10/15% shorter."},
            {"id": "holy-precision", "name": "Holy Precision", "tier": 1, "col": 2, "max": 3, "desc": "+6/12/18% chance to hit with Holy spells."},
            {"id": "mental-strength", "name": "Mental Strength", "tier": 1, "col": 3, "max": 5, "desc": "+2/4/6/8/10% Intellect."},
            {"id": "martyrdom", "name": "Martyrdom", "tier": 1, "col": 4, "max": 2, "desc": "Being crit has a 50/100% chance to stop spell pushback for 6 sec and help you resist interrupts."},
            {"id": "mental-agility", "name": "Mental Agility", "tier": 2, "col": 1, "max": 3, "desc": "Smite, Holy Fire and instant spells cost 3/7/10% less Mana."},
            {"id": "inner-focus", "name": "Inner Focus", "tier": 2, "col": 2, "max": 1, "desc": "Your next spell is free and has +25% crit chance."},
            {"id": "improved-power-word-shield", "name": "Improved Power Word: Shield", "tier": 2, "col": 3, "max": 3, "desc": "Power Word: Shield absorbs 7/14/20% more."},
            {"id": "meditation", "name": "Meditation", "tier": 2, "col": 4, "max": 3, "desc": "17/33/50% of your Mana regeneration continues while casting."},
            {"id": "improved-inner-fire", "name": "Improved Inner Fire", "tier": 3, "col": 1, "max": 3, "desc": "Inner Fire gives 15/30/45% more armor and 4/8/12 more charges."},
            {"id": "improved-mana-burn", "name": "Improved Mana Burn", "tier": 3, "col": 2, "max": 2, "desc": "Mana Burn casts 0.5/1 sec faster."},
            {"id": "soul-warding", "name": "Soul Warding", "tier": 3, "col": 3, "max": 1, "req": "improved-power-word-shield", "desc": "Power Word: Shield cools down 4 sec sooner and costs 60% less Mana."},
            {"id": "penance", "name": "Penance", "tier": 4, "col": 2, "max": 1, "desc": "Channel three bolts over 2 sec that damage an enemy or heal an ally."},
            {"id": "renewed-hope", "name": "Renewed Hope", "tier": 4, "col": 3, "max": 5, "req": "soul-warding", "desc": "Direct heals gain 2/4/6/8/10% crit on targets with Weakened Soul and shorten it by 1/2/3/4/5 sec."},
            {"id": "divine-aegis", "name": "Divine Aegis", "tier": 5, "col": 3, "max": 3, "desc": "Crit heals also shield the target for 5/10/15% of the amount healed."},
            {"id": "power-infusion", "name": "Power Infusion", "tier": 6, "col": 2, "max": 1, "req": "penance", "desc": "You and an ally deal and heal 20% more for 15 sec."}
          ]
        },
        {
          "id": "holy",
          "name": "Holy",
          "talents": [
            {"id": "twilight-focus", "name": "Twilight Focus", "tier": 0, "col": 1, "max": 3, "desc": "23/47/70% chance not to lose cast time when you are hit."},
            {"id": "improved-renew", "name": "Improved Renew", "tier": 0, "col": 2, "max": 3, "desc": "Renew heals for 5/10/15% more."},
            {"id": "holy-specialization", "name": "Holy Specialization", "tier": 0, "col": 3, "max": 5, "desc": "+1/2/3/4/5% crit chance with Holy spells."},
            {"id": "spell-warding", "name": "Spell Warding", "tier": 1, "col": 2, "max": 5, "desc": "Take 2/4/6/8/10% less spell damage."},
            {"id": "divine-fury", "name": "Divine Fury", "tier": 1, "col": 3, "max": 5, "desc": "Smite, Holy Fire, Heal and Greater Heal cast 0.1/0.2/0.3/0.4/0.5 sec faster."},
            {"id": "holy-nova", "name": "Holy Nova", "tier": 2, "col": 1, "max": 1, "desc": "Instant burst that damages nearby enemies and heals your party without causing threat."},
            {"id": "blessed-recovery", "name": "Blessed Recovery", "tier": 2, "col": 2, "max": 3, "desc": "After a crit or very big hit, heal 8/17/25% of the damage over 6 sec."},
            {"id": "inspiration", "name": "Inspiration", "tier": 2, "col": 4, "max": 3, "desc": "Crit heals raise the target's armor by 8/17/25% for 15 sec."},
            {"id": "holy-reach", "name": "Holy Reach", "tier": 3, "col": 1, "max": 2, "desc": "Smite and Holy Fire reach 10/20% farther, and Prayer of Healing and Holy Nova cover 10/20% more area."},
            {"id": "improved-healing", "name": "Improved Healing", "tier": 3, "col": 2, "max": 3, "desc": "Lesser Heal, Heal, Greater Heal, Penance and Prayer of Mending cost 5/10/15% less Mana."},
            {"id": "searing-light", "name": "Searing Light", "tier": 3, "col": 3, "max": 2, "req": "divine-fury", "desc": "+2/5% Holy damage, and Holy Fire ticks have a 5/10% chance to make your next Holy Nova free."},
            {"id": "holy-binding", "name": "Holy Binding", "tier": 3, "col": 4, "max": 1, "desc": "Flash Heal on someone else also heals you for half as much."},
            {"id": "litany-of-light", "name": "Litany of Light", "tier": 4, "col": 1, "max": 2, "desc": "Switching between different heals refunds 5/10% of the base Mana cost."},
            {"id": "spirit-of-redemption", "name": "Spirit of Redemption", "tier": 4, "col": 2, "max": 1, "desc": "On death, become a spirit for 15 sec that casts healing spells for free."},
            {"id": "spiritual-guidance", "name": "Spiritual Guidance", "tier": 4, "col": 3, "max": 5, "desc": "Healing rises by 5/10/15/20/25% of your Spirit and spell damage by 1/3/5/6/8%."},
            {"id": "spiritual-healing", "name": "Spiritual Healing", "tier": 5, "col": 3, "max": 3, "desc": "Spells heal for 3/7/10% more."},
            {"id": "prayer-of-mending", "name": "Prayer of Mending", "tier": 6, "col": 2, "max": 1, "req": "spirit-of-redemption", "desc": "Places a heal on an ally that triggers when they are hurt, then jumps to someone else, up to 5 times."}
          ]
        },
        {
          "id": "shadow",
          "name": "Shadow",
          "talents": [
            {"id": "shadow-focus", "name": "Shadow Focus", "tier": 0, "col": 1, "max": 5, "desc": "+1/2/3/4/5% chance to hit with Shadow spells."},
            {"id": "blackout", "name": "Blackout", "tier": 0, "col": 2, "max": 5, "desc": "Shadow damage spells have a 2/4/6/8/10% chance to stun for 3 sec."},
            {"id": "spirit-tap", "name": "Spirit Tap", "tier": 0, "col": 3, "max": 5, "desc": "Kills have a 20/40/60/80/100% chance to double your Spirit for 15 sec, with half your Mana regeneration continuing while casting."},
            {"id": "improved-mind-blast", "name": "Improved Mind Blast", "tier": 1, "col": 1, "max": 5, "desc": "Mind Blast cools down 0.5/1/1.5/2/2.5 sec sooner."},
            {"id": "improved-shadow-word-pain", "name": "Improved Shadow Word: Pain", "tier": 1, "col": 3, "max": 2, "desc": "Shadow Word: Pain lasts 3/6 sec longer."},
            {"id": "shadow-reach", "name": "Shadow Reach", "tier": 1, "col": 4, "max": 2, "desc": "Offensive Shadow spells reach 10/20% farther."},
            {"id": "improved-psychic-scream", "name": "Improved Psychic Scream", "tier": 2, "col": 2, "max": 2, "req": "blackout", "desc": "Psychic Scream cools down 2/4 sec sooner."},
            {"id": "mind-flay", "name": "Mind Flay", "tier": 2, "col": 3, "max": 1, "desc": "Channel Shadow damage for 3 sec that slows the target by half."},
            {"id": "improved-mind-flay", "name": "Improved Mind Flay", "tier": 2, "col": 4, "max": 2, "req": "mind-flay", "desc": "Each Mind Flay tick deals 18/35% more than the one before."},
            {"id": "dark-inspiration", "name": "Dark Inspiration", "tier": 3, "col": 1, "max": 5, "desc": "Mind Blast and full Mind Flays raise your party's Spirit by 3/6/9/12/15% for 10 sec."},
            {"id": "vampiric-embrace", "name": "Vampiric Embrace", "tier": 3, "col": 2, "max": 1, "desc": "Marks the target for 30 sec: your Shadow damage on it heals your party for 10%, and you for twice that."},
            {"id": "shadow-weaving", "name": "Shadow Weaving", "tier": 3, "col": 3, "max": 3, "desc": "Shadow spells have a 33/67/100% chance to raise the Shadow damage the target takes from you by 3%, stacking 5 times."},
            {"id": "silence", "name": "Silence", "tier": 4, "col": 1, "max": 1, "desc": "Silences the target for 5 sec and interrupts its cast."},
            {"id": "devouring-contagion", "name": "Devouring Contagion", "tier": 4, "col": 3, "max": 2, "desc": "Devouring Plague costs 25/50% less Mana and spreads to 2 enemies within 5/10 yards if the target dies."},
            {"id": "early-demise", "name": "Early Demise", "tier": 5, "col": 1, "max": 2, "desc": "Shadow Word: Death gains 15/30% crit on targets at or below 20% health."},
            {"id": "darkness", "name": "Darkness", "tier": 5, "col": 3, "max": 5, "desc": "+2/4/6/8/10% Shadow damage."},
            {"id": "shadowform", "name": "Shadowform", "tier": 6, "col": 2, "max": 1, "req": "vampiric-embrace", "desc": "Form that gives +10% Shadow damage, halves Shadow Mana costs, doubles crit bonus damage and cuts Physical damage taken by 15%. No healing spells while in it."}
          ]
        }
      ],
      "builds": [
        {
          "id": "shadow",
          "name": "Shadow",
          "steps": [["spirit-tap", 5], ["improved-shadow-word-pain", 2], ["improved-mind-blast", 3], ["mind-flay", 1], ["improved-mind-flay", 2], ["improved-mind-blast", 2], ["shadow-weaving", 3], ["dark-inspiration", 2], ["vampiric-embrace", 1], ["silence", 1], ["devouring-contagion", 2], ["dark-inspiration", 1], ["darkness", 5], ["shadowform", 1], ["early-demise", 2], ["shadow-focus", 5], ["dark-inspiration", 2], ["twin-disciplines", 5], ["wand-specialization", 2], ["shadow-reach", 2], ["mental-strength", 2]]
        },
        {
          "id": "discipline",
          "name": "Discipline",
          "steps": [["twin-disciplines", 5], ["mental-strength", 5], ["inner-focus", 1], ["improved-power-word-shield", 3], ["meditation", 1], ["soul-warding", 1], ["meditation", 2], ["mental-agility", 2], ["penance", 1], ["renewed-hope", 5], ["mental-agility", 1], ["divine-aegis", 3], ["power-infusion", 1], ["silent-resolve", 3], ["holy-specialization", 5], ["improved-renew", 3], ["divine-fury", 5], ["inspiration", 3], ["holy-nova", 1]]
        },
        {
          "id": "holy",
          "name": "Holy",
          "steps": [["holy-specialization", 5], ["divine-fury", 5], ["holy-nova", 1], ["improved-renew", 3], ["inspiration", 1], ["holy-binding", 1], ["improved-healing", 3], ["inspiration", 1], ["spirit-of-redemption", 1], ["spiritual-guidance", 5], ["spiritual-healing", 3], ["inspiration", 1], ["prayer-of-mending", 1], ["litany-of-light", 2], ["twilight-focus", 3], ["twin-disciplines", 5], ["mental-strength", 5], ["meditation", 3], ["holy-reach", 2]]
        }
      ],
      "training": {
        "4": ["Shadow Word: Pain", "Lesser Heal 2"],
        "6": ["Power Word: Shield", "Smite 2"],
        "8": ["Fade", "Renew"],
        "10": ["Mind Blast", "Resurrection", "Lesser Heal 3", "Shadow Word: Pain 2"],
        "12": ["Inner Fire", "Power Word: Fortitude 2", "Power Word: Shield 2"],
        "14": ["Cure Disease", "Psychic Scream", "Renew 2", "Smite 3"],
        "16": ["Heal", "Mind Blast 2"],
        "18": ["Dispel Magic", "Power Word: Shield 3", "Shadow Word: Pain 3"],
        "20": ["Devouring Plague", "Fear Ward", "Flash Heal", "Holy Fire", "Mind Soothe", "Shackle Undead", "Fade 2", "Inner Fire 2", "Renew 3"],
        "22": ["Mind Vision", "Heal 2", "Mind Blast 3", "Resurrection 2", "Smite 4"],
        "24": ["Mana Burn", "Holy Fire 2", "Power Word: Fortitude 3", "Power Word: Shield 4"],
        "26": ["Flash Heal 2", "Renew 4", "Shadow Word: Pain 4"],
        "28": ["Devouring Plague 2", "Heal 3", "Mind Blast 4", "Mind Flay 2", "Psychic Scream 2"],
        "30": ["Divine Spirit", "Mind Control", "Prayer of Healing", "Shadow Protection", "Fade 3", "Holy Fire 3", "Inner Fire 3", "Power Word: Shield 5", "Smite 5"],
        "32": ["Abolish Disease", "Shadow Word: Death", "Flash Heal 3", "Mana Burn 2", "Renew 5"],
        "34": ["Levitate", "Heal 4", "Mind Blast 5", "Resurrection 3", "Shadow Word: Pain 5"],
        "36": ["Devouring Plague 3", "Dispel Magic 2", "Holy Fire 4", "Mind Flay 3", "Mind Soothe 2", "Power Word: Fortitude 4", "Power Word: Shield 6"],
        "38": ["Flash Heal 4", "Renew 6", "Smite 6"],
        "40": ["Greater Heal", "Divine Spirit 2", "Fade 4", "Inner Fire 4", "Mana Burn 3", "Mind Blast 6", "Penance 2", "Prayer of Healing 2", "Shackle Undead 2", "Shadow Word: Death 2"],
        "42": ["Holy Fire 5", "Power Word: Shield 7", "Psychic Scream 3", "Shadow Protection 2", "Shadow Word: Pain 6"],
        "44": ["Devouring Plague 4", "Flash Heal 5", "Mind Control 2", "Mind Flay 4", "Mind Vision 2", "Renew 7"],
        "46": ["Greater Heal 2", "Mind Blast 7", "Resurrection 4", "Smite 7"],
        "48": ["Prayer of Fortitude", "Holy Fire 6", "Mana Burn 4", "Power Word: Fortitude 5", "Power Word: Shield 8", "Shadow Word: Death 3"],
        "50": ["Divine Spirit 3", "Fade 5", "Flash Heal 6", "Inner Fire 5", "Penance 3", "Prayer of Healing 3", "Renew 8", "Shadow Word: Pain 7"],
        "52": ["Devouring Plague 5", "Greater Heal 3", "Mind Blast 8", "Mind Flay 5", "Mind Soothe 3"],
        "54": ["Holy Fire 7", "Power Word: Shield 9", "Smite 8"],
        "56": ["Flash Heal 7", "Mana Burn 5", "Psychic Scream 4", "Renew 9", "Shadow Protection 3", "Shadow Word: Death 4"],
        "58": ["Greater Heal 4", "Mind Blast 9", "Mind Control 3", "Resurrection 5", "Shadow Word: Pain 8"],
        "60": ["Devouring Plague 6", "Divine Spirit 4", "Fade 6", "Greater Heal 5", "Holy Fire 8", "Inner Fire 6", "Mind Flay 6", "Penance 4", "Power Word: Fortitude 6", "Power Word: Shield 10", "Prayer of Fortitude 2", "Prayer of Healing 4", "Prayer of Healing 5", "Renew 10", "Shackle Undead 3"]
      },
      "talentSpells": {"Mind Flay": "mind-flay", "Penance": "penance"},
      "rotations": [
        {
          "name": "Shadow",
          "role": "Ranged damage",
          "builds": ["shadow"],
          "trees": ["shadow"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Shadowform", "talent": "shadowform"},
                {"name": "Power Word: Shield", "level": 6},
                {"name": "Smite", "level": 1, "until": 10},
                {"name": "Mind Blast", "level": 10}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Vampiric Embrace", "talent": "vampiric-embrace"},
                {"name": "Shadow Word: Pain", "level": 4},
                {"name": "Devouring Plague", "level": 20},
                {"name": "Mind Blast", "level": 10},
                {"name": "Mind Flay", "talent": "mind-flay"},
                {"name": "Smite", "level": 1, "untilTalent": "mind-flay"},
                {"name": "Wand to finish", "level": 5}
              ]
            },
            {"label": "Finish", "steps": [{"name": "Shadow Word: Death", "level": 32}]},
            {
              "label": "In trouble",
              "steps": [
                {"name": "Psychic Scream", "level": 14},
                {"name": "Silence", "talent": "silence"},
                {"name": "Fade", "level": 8}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 3, "text": "Smite from full range, then hit with your weapon."},
            {"from": 6, "to": 60, "text": "Shield yourself before the pull so you keep casting."},
            {
              "from": 5,
              "to": 60,
              "text": "Let Shadow Word: Pain tick while you finish with a wand. It saves a lot of Mana."
            }
          ],
          "stats": "Spell Power → Spell Hit → Spirit → Intellect"
        },
        {
          "name": "Discipline",
          "role": "Healer",
          "builds": ["discipline"],
          "trees": ["discipline"],
          "rows": [
            {
              "label": "Heal",
              "steps": [
                {"name": "Power Word: Shield", "level": 6},
                {"name": "Penance", "talent": "penance"},
                {"name": "Lesser Heal", "level": 1, "until": 16},
                {"name": "Heal", "level": 16, "until": 20},
                {"name": "Flash Heal", "level": 20},
                {"name": "Greater Heal", "level": 40}
              ]
            },
            {
              "label": "Emergency",
              "steps": [
                {"name": "Inner Focus", "talent": "inner-focus"},
                {"name": "Power Infusion", "talent": "power-infusion"}
              ]
            },
            {
              "label": "Group",
              "steps": [
                {"name": "Prayer of Healing", "level": 30},
                {"name": "Holy Nova", "talent": "holy-nova"}
              ]
            },
            {
              "label": "Solo",
              "steps": [
                {"name": "Holy Fire", "level": 20},
                {"name": "Shadow Word: Pain", "level": 4},
                {"name": "Smite", "level": 1},
                {"name": "Penance", "talent": "penance"},
                {"name": "Wand to finish", "level": 5}
              ]
            }
          ],
          "tips": [
            {
              "from": 6,
              "to": 60,
              "text": "Shield first: Renewed Hope boosts heals on targets you have shielded."
            },
            {"from": 20, "to": 60, "text": "Use Inner Focus with your most expensive heal."}
          ],
          "stats": "Healing Power → Intellect → Spirit → Critical strike"
        },
        {
          "name": "Holy",
          "role": "Healer",
          "builds": ["holy"],
          "trees": ["holy"],
          "rows": [
            {
              "label": "Heal",
              "steps": [
                {"name": "Prayer of Mending", "talent": "prayer-of-mending"},
                {"name": "Renew", "level": 8},
                {"name": "Lesser Heal", "level": 1, "until": 16},
                {"name": "Heal", "level": 16, "until": 20},
                {"name": "Flash Heal", "level": 20},
                {"name": "Greater Heal", "level": 40}
              ]
            },
            {
              "label": "Group",
              "steps": [
                {"name": "Holy Nova", "talent": "holy-nova"},
                {"name": "Prayer of Healing", "level": 30}
              ]
            },
            {
              "label": "Solo",
              "steps": [
                {"name": "Holy Fire", "level": 20},
                {"name": "Shadow Word: Pain", "level": 4},
                {"name": "Smite", "level": 1},
                {"name": "Wand to finish", "level": 5}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 7, "text": "Lesser Heal is slow to help, so start it early."},
            {"from": 8, "to": 60, "text": "Use Renew while you move."},
            {
              "from": 40,
              "to": 60,
              "text": "Switch between different heals to get Mana back from Litany of Light."
            }
          ],
          "stats": "Healing Power → Spirit → Intellect → Critical strike"
        }
      ],
      "classQuests": {},
      "macros": [
        {
          "name": "Wand without stopping",
          "level": 5,
          "why": "Starts your wand. Pressing it again never turns it off, so you can tap it freely. Needs a wand.",
          "text": "#showtooltip Shoot\n/cast !Shoot"
        },
        {
          "name": "Shield under your mouse",
          "level": 6,
          "why": "Power Word: Shield on whoever you point at, your target, or yourself.",
          "text": "#showtooltip\n/cast [@mouseover,help,nodead][help,nodead][@player] Power Word: Shield"
        },
        {
          "name": "Dispel friend or enemy",
          "level": 18,
          "why": "Removes harmful magic from an ally you point at, or a buff from an enemy. With no target it cleans you.",
          "text": "#showtooltip\n/cast [@mouseover,help,nodead][@mouseover,harm,nodead][help,nodead][harm,nodead][@player] Dispel Magic"
        },
        {
          "name": "Heal under your mouse",
          "level": 20,
          "why": "Flash Heal on whoever you point at, your target, or yourself. Hold Shift for Renew.",
          "text": "#showtooltip\n/cast [mod:shift,@mouseover,help,nodead][mod:shift,help,nodead][mod:shift,@player] Renew; [@mouseover,help,nodead][help,nodead][@player] Flash Heal"
        },
        {
          "name": "Mind Flay without clipping",
          "level": 20,
          "talent": "Mind Flay",
          "why": "Will not restart Mind Flay while you are still channeling it.",
          "text": "#showtooltip Mind Flay\n/cast [nochanneling] Mind Flay"
        },
        {
          "name": "Silence your focus",
          "level": 30,
          "talent": "Silence",
          "why": "Stops your cast and silences your focus, or else your target.",
          "text": "#showtooltip\n/stopcasting\n/cast [@focus,harm,nodead][harm,nodead] Silence"
        }
      ]
    },
    "rogue": {
      "name": "Rogue",
      "color": "#FFF468",
      "resource": "Energy",
      "trees": [
        {
          "id": "assassination",
          "name": "Assassination",
          "talents": [
            {"id": "improved-gouge", "name": "Improved Gouge", "tier": 0, "col": 1, "max": 3, "desc": "Gouge lasts 0.5/1/1.5 sec longer."},
            {"id": "remorseless-attacks", "name": "Remorseless Attacks", "tier": 0, "col": 2, "max": 2, "desc": "After a kill, your next combo strike has +20/40% crit chance. Lasts 20 sec."},
            {"id": "malice", "name": "Malice", "tier": 0, "col": 3, "max": 5, "desc": "+1/2/3/4/5% crit chance with attacks and poisons."},
            {"id": "ruthlessness", "name": "Ruthlessness", "tier": 1, "col": 1, "max": 3, "desc": "Finishing moves have a 20/40/60% chance to leave a Combo Point on the target."},
            {"id": "improved-expose-armor", "name": "Improved Expose Armor", "tier": 1, "col": 2, "max": 2, "desc": "Expose Armor costs 5/10 less Energy and refunds 1/2 Combo Points when used at 5."},
            {"id": "improved-slice-and-dice", "name": "Improved Slice and Dice", "tier": 1, "col": 4, "max": 3, "desc": "Slice and Dice lasts 15/30/45% longer."},
            {"id": "vigor", "name": "Vigor", "tier": 2, "col": 1, "max": 2, "desc": "+5/10 maximum Energy."},
            {"id": "blood-splatter", "name": "Blood Splatter", "tier": 2, "col": 2, "max": 1, "desc": "Rupture lasts 4 sec longer and Garrote 6 sec longer."},
            {"id": "lethality", "name": "Lethality", "tier": 2, "col": 3, "max": 2, "req": "malice", "desc": "Most combo strikes deal 10/20% more bonus damage when they crit."},
            {"id": "vile-poisons", "name": "Vile Poisons", "tier": 3, "col": 1, "max": 5, "desc": "Poisons deal 4/8/12/16/20% more damage and are 8/16/24/32/40% harder to dispel."},
            {"id": "cold-blood", "name": "Cold Blood", "tier": 3, "col": 2, "max": 1, "desc": "Your next main strike or Eviscerate always crits."},
            {"id": "improved-poisons", "name": "Improved Poisons", "tier": 3, "col": 3, "max": 5, "desc": "Poisons are 2/4/6/8/10% more likely to apply and have a 10/20/30/40/50% chance not to use a charge."},
            {"id": "relentless-strikes", "name": "Relentless Strikes", "tier": 4, "col": 1, "max": 5, "desc": "Finishing moves have a 4/8/12/16/20% chance per Combo Point to restore 25 Energy."},
            {"id": "venom", "name": "Venom", "tier": 4, "col": 2, "max": 1, "desc": "Shank raises poison damage by 30% and your chance to apply poisons by 20% for 6 sec."},
            {"id": "improved-kidney-shot", "name": "Improved Kidney Shot", "tier": 4, "col": 3, "max": 2, "desc": "Targets stunned by Kidney Shot take 5/10% more damage from you."},
            {"id": "seal-fate", "name": "Seal Fate", "tier": 5, "col": 3, "max": 3, "desc": "Crits that build Combo Points have a 33/66/100% chance to add another."},
            {"id": "mutilate", "name": "Mutilate", "tier": 6, "col": 2, "max": 1, "req": "venom", "desc": "Strike with both weapons for 2 Combo Points. Hits poisoned targets 50% harder."}
          ]
        },
        {
          "id": "combat",
          "name": "Combat",
          "talents": [
            {"id": "coup-de-grace", "name": "Coup de Grace", "tier": 0, "col": 1, "max": 3, "desc": "Eviscerate deals 7/13/20% more damage, and Death Mark stores and deals 7/13/20% more."},
            {"id": "efficient-strikes", "name": "Efficient Strikes", "tier": 0, "col": 2, "max": 2, "desc": "Sinister Strike and Hemorrhage cost 3/5 less Energy."},
            {"id": "lightning-reflexes", "name": "Lightning Reflexes", "tier": 0, "col": 3, "max": 5, "desc": "+1/2/3/4/5% dodge chance."},
            {"id": "puncturing-wounds", "name": "Puncturing Wounds", "tier": 1, "col": 1, "max": 3, "desc": "Backstab gains 10/20/30% crit and a 15/30/45% chance for an extra Combo Point; Mutilate gains 5/10/15% crit."},
            {"id": "deflection", "name": "Deflection", "tier": 1, "col": 2, "max": 3, "desc": "+2/4/6% chance to parry."},
            {"id": "precision", "name": "Precision", "tier": 1, "col": 3, "max": 3, "desc": "+1/2/3% chance to hit."},
            {"id": "improved-sprint", "name": "Improved Sprint", "tier": 1, "col": 4, "max": 2, "desc": "Sprint has a 50/100% chance to break slows and roots."},
            {"id": "endurance", "name": "Endurance", "tier": 2, "col": 1, "max": 2, "desc": "Sprint and Evasion cool down 30/60% faster."},
            {"id": "riposte", "name": "Riposte", "tier": 2, "col": 2, "max": 1, "req": "deflection", "desc": "Usable after a parry: 150% weapon damage and disarms the target."},
            {"id": "composure", "name": "Composure", "tier": 2, "col": 4, "max": 2, "desc": "Poised saves 5/10 more Energy."},
            {"id": "improved-kick", "name": "Improved Kick", "tier": 3, "col": 1, "max": 2, "desc": "Kick has a 50/100% chance to silence for 2 sec."},
            {"id": "flawless-execution", "name": "Flawless Execution", "tier": 3, "col": 2, "max": 1, "desc": "Eviscerate costs 15 less Energy."},
            {"id": "weapon-expertise", "name": "Weapon Expertise", "tier": 3, "col": 3, "max": 2, "req": "precision", "desc": "Enemies are 1/2% less likely to dodge or parry you."},
            {"id": "aggression", "name": "Aggression", "tier": 3, "col": 4, "max": 3, "desc": "Sinister Strike and Eviscerate deal 10/20/30% more damage."},
            {"id": "dual-wield-specialization", "name": "Dual Wield Specialization", "tier": 4, "col": 1, "max": 2, "desc": "Off-hand weapon deals 50/100% more damage."},
            {"id": "blade-flurry", "name": "Blade Flurry", "tier": 4, "col": 2, "max": 1, "desc": "For 15 sec: +20% attack speed and your attacks hit a second nearby enemy."},
            {"id": "hack-and-slash", "name": "Hack and Slash", "tier": 4, "col": 3, "max": 5, "desc": "Bonus by weapon. Axe or sword: 1/2/3/4/5% chance of an extra attack. Dagger or fist: +1/2/3/4/5% crit. Mace: ignore 3/6/9/12/15% armor."},
            {"id": "flash-of-steel", "name": "Flash of Steel", "tier": 5, "col": 3, "max": 5, "desc": "Shank gives 3/6/9/12/15 more Energy and cools down 0.4/0.8/1.2/1.6/2 sec sooner."},
            {"id": "adrenaline-rush", "name": "Adrenaline Rush", "tier": 6, "col": 2, "max": 1, "req": "blade-flurry", "desc": "Energy returns twice as fast for 15 sec."}
          ]
        },
        {
          "id": "subtlety",
          "name": "Subtlety",
          "talents": [
            {"id": "setup", "name": "Setup", "tier": 0, "col": 1, "max": 3, "desc": "Dodging or fully resisting has a 15/30/45% chance to add a Combo Point."},
            {"id": "master-of-deception", "name": "Master of Deception", "tier": 0, "col": 2, "max": 3, "desc": "Stealth works as if you were 1/2/3 levels higher."},
            {"id": "opportunity", "name": "Opportunity", "tier": 0, "col": 3, "max": 5, "desc": "Backstab, Garrote, Ambush and Mutilate deal 4/8/12/16/20% more damage."},
            {"id": "dirty-deeds", "name": "Dirty Deeds", "tier": 1, "col": 1, "max": 2, "desc": "Cheap Shot and Garrote cost 10/20 less Energy, and Garrote works from any side."},
            {"id": "camouflage", "name": "Camouflage", "tier": 1, "col": 2, "max": 3, "desc": "Stealth slows you 5/10/15% less and cools down 2/4/6 sec sooner."},
            {"id": "improved-ambush", "name": "Improved Ambush", "tier": 1, "col": 3, "max": 3, "desc": "Ambush gains 15/30/45% crit chance."},
            {"id": "dirty-tricks", "name": "Dirty Tricks", "tier": 1, "col": 4, "max": 2, "desc": "Sap and Blind cost 25/50% less Energy."},
            {"id": "initiative", "name": "Initiative", "tier": 2, "col": 1, "max": 3, "desc": "Ambush, Garrote and Cheap Shot have a 33/67/100% chance to add an extra Combo Point."},
            {"id": "premeditation", "name": "Premeditation", "tier": 2, "col": 2, "max": 1, "desc": "Adds 2 Combo Points, which must be used within 20 sec."},
            {"id": "serrated-blades", "name": "Serrated Blades", "tier": 2, "col": 3, "max": 3, "desc": "Ignore 3/6/9% of the target's armor, and Rupture deals 10/20/30% more."},
            {"id": "elusiveness", "name": "Elusiveness", "tier": 3, "col": 1, "max": 2, "desc": "Vanish and Blind cool down 45/90 sec sooner."},
            {"id": "ghostly-strike", "name": "Ghostly Strike", "tier": 3, "col": 2, "max": 1, "desc": "Strike for 125% weapon damage (180% with a dagger) that gives 15% dodge for 7 sec and allows one Ambush or Garrote outside Stealth."},
            {"id": "quick-getaway", "name": "Quick Getaway", "tier": 3, "col": 4, "max": 2, "req": "dirty-tricks", "desc": "Sap one more target, and run 15/30% faster for 3 sec after a Sap."},
            {"id": "heightened-senses", "name": "Heightened Senses", "tier": 4, "col": 1, "max": 2, "desc": "Detect Stealth as if 1/3 levels higher, and spells and ranged attacks hit you 2/4% less."},
            {"id": "preparation", "name": "Preparation", "tier": 4, "col": 2, "max": 1, "desc": "Instantly resets your other Rogue cooldowns."},
            {"id": "hemorrhage", "name": "Hemorrhage", "tier": 4, "col": 3, "max": 1, "req": "serrated-blades", "desc": "Strike for 145% weapon damage (210% with a dagger); the target takes 40% more from Rupture and Garrote for 15 sec."},
            {"id": "boot-knife", "name": "Boot Knife", "tier": 5, "col": 3, "max": 5, "desc": "Shank has a 20/40/60/80/100% chance to add 2 Combo Points and make your next finisher cost 10 less Energy."},
            {"id": "death-mark", "name": "Death Mark", "tier": 6, "col": 2, "max": 1, "req": "preparation", "desc": "Finisher that marks the target, stores part of your damage for 6 sec and then deals it all at once. Bleeds count double."}
          ]
        }
      ],
      "builds": [
        {
          "id": "combat",
          "name": "Combat",
          "steps": [["efficient-strikes", 2], ["coup-de-grace", 3], ["deflection", 3], ["precision", 2], ["riposte", 1], ["endurance", 2], ["precision", 1], ["composure", 1], ["flawless-execution", 1], ["aggression", 3], ["composure", 1], ["blade-flurry", 1], ["dual-wield-specialization", 2], ["hack-and-slash", 5], ["weapon-expertise", 2], ["adrenaline-rush", 1], ["flash-of-steel", 5], ["malice", 5], ["remorseless-attacks", 2], ["ruthlessness", 3], ["improved-slice-and-dice", 3], ["lightning-reflexes", 2]]
        },
        {
          "id": "assassination",
          "name": "Assassination",
          "steps": [["malice", 5], ["ruthlessness", 3], ["remorseless-attacks", 2], ["blood-splatter", 1], ["lethality", 2], ["vigor", 2], ["cold-blood", 1], ["vile-poisons", 4], ["venom", 1], ["relentless-strikes", 5], ["vile-poisons", 1], ["seal-fate", 3], ["mutilate", 1], ["improved-poisons", 5], ["improved-slice-and-dice", 3], ["improved-kidney-shot", 2], ["efficient-strikes", 2], ["coup-de-grace", 3], ["precision", 3], ["lightning-reflexes", 2]]
        },
        {
          "id": "subtlety",
          "name": "Subtlety",
          "steps": [["opportunity", 5], ["dirty-deeds", 2], ["camouflage", 3], ["premeditation", 1], ["improved-ambush", 3], ["initiative", 1], ["ghostly-strike", 1], ["initiative", 2], ["serrated-blades", 2], ["preparation", 1], ["serrated-blades", 1], ["hemorrhage", 1], ["dirty-tricks", 2], ["quick-getaway", 2], ["elusiveness", 2], ["setup", 1], ["death-mark", 1], ["boot-knife", 5], ["malice", 5], ["ruthlessness", 3], ["improved-slice-and-dice", 3], ["remorseless-attacks", 2], ["setup", 2]]
        }
      ],
      "training": {
        "4": ["Backstab", "Pick Pocket"],
        "6": ["Gouge", "Sinister Strike 2"],
        "8": ["Evasion", "Eviscerate 2"],
        "10": ["Sap", "Slice and Dice", "Sprint"],
        "12": ["Kick", "Backstab 2"],
        "14": ["Expose Armor", "Garrote", "Sinister Strike 3"],
        "16": ["Feint", "Eviscerate 3"],
        "18": ["Ambush", "Poised", "Gouge 2"],
        "20": ["Rupture", "Backstab 3", "Stealth 2"],
        "22": ["Distract", "Vanish", "Garrote 2", "Sinister Strike 4"],
        "24": ["Detect Traps", "Shank", "Eviscerate 4"],
        "26": ["Cheap Shot", "Ambush 2", "Expose Armor 2", "Kick 2"],
        "28": ["Backstab 4", "Feint 2", "Rupture 2", "Sap 2"],
        "30": ["Disarm Trap", "Kidney Shot", "Garrote 3", "Sinister Strike 5"],
        "32": ["Eviscerate 5", "Gouge 3"],
        "34": ["Blind", "Ambush 3", "Sprint 2"],
        "36": ["Backstab 5", "Expose Armor 3", "Rupture 3"],
        "38": ["Garrote 4", "Sinister Strike 6"],
        "40": ["Safe Fall", "Eviscerate 6", "Feint 3", "Stealth 3"],
        "42": ["Ambush 4", "Kick 3", "Slice and Dice 2", "Vanish 2"],
        "44": ["Backstab 6", "Rupture 4", "Shank 2"],
        "46": ["Expose Armor 4", "Garrote 5", "Gouge 4", "Sinister Strike 7"],
        "48": ["Death Mark 2", "Eviscerate 7", "Sap 3"],
        "50": ["Ambush 5", "Kidney Shot 2", "Mutilate 2"],
        "52": ["Backstab 7", "Feint 4", "Rupture 5"],
        "54": ["Garrote 6", "Sinister Strike 8"],
        "56": ["Death Mark 3", "Eviscerate 8", "Expose Armor 5"],
        "58": ["Ambush 6", "Kick 4", "Sprint 3"],
        "60": ["Backstab 8", "Backstab 9", "Death Mark 4", "Eviscerate 9", "Feint 5", "Gouge 5", "Mutilate 3", "Rupture 6", "Stealth 4"]
      },
      "talentSpells": {"Mutilate": "mutilate", "Death Mark": "death-mark"},
      "rotations": [
        {
          "name": "Combat",
          "role": "Melee damage",
          "builds": ["combat"],
          "trees": ["combat"],
          "rows": [
            {"label": "Start", "steps": [{"name": "Stealth", "level": 1}, {"name": "Cheap Shot", "level": 26}]},
            {
              "label": "Fight",
              "steps": [
                {"name": "Sinister Strike", "level": 1, "note": "build points"},
                {"name": "Riposte", "talent": "riposte", "note": "after a parry"},
                {"name": "Slice and Dice", "level": 10, "note": "keep up"},
                {"name": "Shank", "level": 24},
                {"name": "Eviscerate", "level": 1}
              ]
            },
            {
              "label": "Burst",
              "steps": [
                {"name": "Blade Flurry", "talent": "blade-flurry", "note": "two enemies"},
                {"name": "Adrenaline Rush", "talent": "adrenaline-rush"}
              ]
            },
            {
              "label": "In trouble",
              "steps": [
                {"name": "Evasion", "level": 8},
                {"name": "Gouge", "level": 6},
                {"name": "Vanish", "level": 22}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 9, "text": "Build points with Sinister Strike, then spend them on Eviscerate."},
            {"from": 10, "to": 60, "text": "Keep Slice and Dice up, then spend the rest on Eviscerate."},
            {"from": 12, "to": 60, "text": "Kick interrupts casters."}
          ],
          "stats": "Hit → Agility → Strength → Critical strike"
        },
        {
          "name": "Assassination",
          "role": "Melee damage",
          "builds": ["assassination"],
          "trees": ["assassination"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Stealth", "level": 1},
                {"name": "Garrote", "level": 14, "until": 18},
                {"name": "Ambush", "level": 18, "note": "with a dagger"}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Sinister Strike", "level": 1, "untilTalent": "mutilate"},
                {"name": "Backstab", "level": 4, "untilTalent": "mutilate", "note": "from behind"},
                {"name": "Mutilate", "talent": "mutilate"},
                {"name": "Slice and Dice", "level": 10, "note": "keep up"},
                {"name": "Shank", "level": 24},
                {"name": "Eviscerate", "level": 1}
              ]
            },
            {
              "label": "Burst",
              "steps": [
                {"name": "Cold Blood", "talent": "cold-blood", "note": "then Eviscerate"}
              ]
            },
            {
              "label": "In trouble",
              "steps": [
                {"name": "Evasion", "level": 8},
                {"name": "Gouge", "level": 6},
                {"name": "Vanish", "level": 22}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 9, "text": "Build points with Sinister Strike, then spend them on Eviscerate."},
            {"from": 4, "to": 39, "text": "Use Backstab whenever you are behind the target."},
            {"from": 20, "to": 60, "text": "Keep poisons on both weapons."}
          ],
          "stats": "Agility → Hit → Critical strike → Attack Power"
        },
        {
          "name": "Subtlety",
          "role": "Melee damage",
          "builds": ["subtlety"],
          "trees": ["subtlety"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Stealth", "level": 1},
                {"name": "Premeditation", "talent": "premeditation"},
                {"name": "Ambush", "level": 18, "note": "with a dagger"},
                {"name": "Cheap Shot", "level": 26, "note": "instead, without one"}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Sinister Strike", "level": 1, "untilTalent": "hemorrhage"},
                {"name": "Hemorrhage", "talent": "hemorrhage"},
                {"name": "Ghostly Strike", "talent": "ghostly-strike"},
                {"name": "Slice and Dice", "level": 10, "untilTalent": "death-mark"},
                {"name": "Rupture", "level": 20},
                {"name": "Death Mark", "talent": "death-mark"},
                {"name": "Eviscerate", "level": 1}
              ]
            },
            {
              "label": "In trouble",
              "steps": [
                {"name": "Evasion", "level": 8},
                {"name": "Vanish", "level": 22},
                {"name": "Preparation", "talent": "preparation", "note": "resets both"}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 60, "text": "Start fights from Stealth whenever you can."},
            {"from": 32, "to": 60, "text": "Hemorrhage makes your Rupture and Garrote hurt more."}
          ],
          "stats": "Agility → Critical strike → Hit → Stamina"
        }
      ],
      "classQuests": {},
      "macros": [
        {
          "name": "Sinister Strike opener",
          "level": 1,
          "why": "Picks a target if you have none, attacks and uses Sinister Strike.",
          "text": "#showtooltip Sinister Strike\n/targetenemy [noharm][dead]\n/startattack\n/cast Sinister Strike"
        },
        {
          "name": "Kick your focus",
          "level": 12,
          "why": "Interrupts your focus if you set one, or else your target.",
          "text": "#showtooltip\n/cast [@focus,harm,nodead][harm,nodead] Kick"
        },
        {
          "name": "Clean Vanish",
          "level": 22,
          "why": "Stops your attack first, so a swing does not pull you out of Stealth.",
          "text": "#showtooltip\n/stopattack\n/cast Vanish"
        },
        {
          "name": "Guaranteed critical Eviscerate",
          "level": 25,
          "talent": "Cold Blood",
          "why": "Uses Cold Blood, then Eviscerate. If only one fires, press again.",
          "text": "#showtooltip Eviscerate\n/cast Cold Blood\n/cast Eviscerate"
        },
        {
          "name": "One button in and out of Stealth",
          "level": 26,
          "why": "Cheap Shot from Stealth, or Ambush while holding Shift. Out of Stealth it is Sinister Strike.",
          "text": "#showtooltip\n/startattack [nostealth]\n/cast [stealth,mod:shift] Ambush; [stealth] Cheap Shot; Sinister Strike"
        },
        {
          "name": "Blind your focus",
          "level": 34,
          "why": "Blinds your focus if you set one, or else your target.",
          "text": "#showtooltip\n/cast [@focus,harm,nodead][harm,nodead] Blind"
        }
      ]
    },
    "shaman": {
      "name": "Shaman",
      "color": "#3B9DFF",
      "resource": "Mana",
      "trees": [
        {
          "id": "elemental",
          "name": "Elemental",
          "talents": [
            {"id": "convection", "name": "Convection", "tier": 0, "col": 2, "max": 5, "desc": "Shocks, Lightning Bolt and Chain Lightning cost 2/4/6/8/10% less Mana."},
            {"id": "concussion", "name": "Concussion", "tier": 0, "col": 3, "max": 5, "desc": "Lightning Bolt, Chain Lightning and Earth Shock deal 1/2/3/4/5% more damage."},
            {"id": "elemental-devastation", "name": "Elemental Devastation", "tier": 1, "col": 1, "max": 3, "desc": "Spell crits give +3/6/9% melee crit chance for 10 sec."},
            {"id": "reverberation", "name": "Reverberation", "tier": 1, "col": 2, "max": 5, "desc": "Shocks cool down 0.2/0.4/0.6/0.8/1 sec sooner."},
            {"id": "elemental-alacrity", "name": "Elemental Alacrity", "tier": 1, "col": 3, "max": 3, "desc": "Lightning Bolt and Chain Lightning cast 0.17/0.33/0.5 sec faster."},
            {"id": "call-of-flame", "name": "Call of Flame", "tier": 1, "col": 4, "max": 3, "desc": "Fire Totems, Flame Shock and Fire Nova deal 5/10/15% more, and Flame Shock lasts 3/6/9 sec longer."},
            {"id": "elemental-focus", "name": "Elemental Focus", "tier": 2, "col": 1, "max": 1, "desc": "Damage spells have a 10% chance to make your next one free."},
            {"id": "elemental-warding", "name": "Elemental Warding", "tier": 2, "col": 2, "max": 3, "desc": "Take 3/7/10% less Fire, Frost and Nature damage."},
            {"id": "trial-by-fire", "name": "Trial by Fire", "tier": 3, "col": 1, "max": 2, "desc": "Fire Nova deals 10/20% more and cools down 2/4 sec sooner; Magma Totem lasts 10/20 sec longer."},
            {"id": "eye-of-the-storm", "name": "Eye of the Storm", "tier": 3, "col": 2, "max": 3, "desc": "23/47/70% chance for lightning spells not to lose cast time when you are hit."},
            {"id": "earthbound", "name": "Earthbound", "tier": 3, "col": 4, "max": 1, "desc": "Earthbind Totem also roots nearby enemies for 5 sec when placed."},
            {"id": "elemental-reach", "name": "Elemental Reach", "tier": 4, "col": 1, "max": 2, "desc": "Lightning Bolt, Chain Lightning and Fire Nova reach 3/6 yards farther."},
            {"id": "call-of-thunder", "name": "Call of Thunder", "tier": 4, "col": 2, "max": 1, "desc": "Lightning Bolt and Chain Lightning gain 5% crit and cost half the Mana."},
            {"id": "lightning-overload", "name": "Lightning Overload", "tier": 4, "col": 3, "max": 3, "req": "elemental-alacrity", "desc": "Lightning spells have a 10/20/30% chance to fire a second, free bolt for half damage."},
            {"id": "elemental-fury", "name": "Elemental Fury", "tier": 5, "col": 3, "max": 5, "req": "lightning-overload", "desc": "Spells and Fire Totems deal 20/40/60/80/100% more bonus damage when they crit."},
            {"id": "lightning-mastery", "name": "Lightning Mastery", "tier": 6, "col": 2, "max": 1, "req": "call-of-thunder", "desc": "For 15 sec, Lightning Bolt casts 0.5 sec faster and Chain Lightning has no cooldown."}
          ]
        },
        {
          "id": "enhancement",
          "name": "Enhancement",
          "talents": [
            {"id": "earths-grasp", "name": "Earth's Grasp", "tier": 0, "col": 1, "max": 2, "desc": "Stoneclaw Totem has 25/50% more health and Earthbind Totem reaches 10/20% farther."},
            {"id": "thundering-strikes", "name": "Thundering Strikes", "tier": 0, "col": 2, "max": 5, "desc": "+1/2/3/4/5% crit chance with spells and attacks."},
            {"id": "ancestral-knowledge", "name": "Ancestral Knowledge", "tier": 0, "col": 3, "max": 5, "desc": "+2/4/6/8/10% Intellect."},
            {"id": "guardian-totems", "name": "Guardian Totems", "tier": 1, "col": 1, "max": 2, "desc": "Stoneskin and Windwall Totems block 10/20% more, and Grounding Totem cools down 1/2 sec sooner."},
            {"id": "mental-dexterity", "name": "Mental Dexterity", "tier": 1, "col": 2, "max": 3, "desc": "Attack Power rises by 33/66/100% of your Intellect."},
            {"id": "improved-lightning-shield", "name": "Improved Lightning Shield", "tier": 1, "col": 3, "max": 3, "desc": "Lightning Shield deals 5/10/15% more damage."},
            {"id": "elemental-weapons", "name": "Elemental Weapons", "tier": 2, "col": 1, "max": 3, "desc": "Weapon enchants are stronger: Rockbiter by 7/13/20%, Windfury by 13/27/40%, Flametongue and Frostbrand by 5/10/15%."},
            {"id": "shamanistic-focus", "name": "Shamanistic Focus", "tier": 2, "col": 3, "max": 1, "desc": "Shocks and Lightning Shield cost 45% less Mana."},
            {"id": "anticipation", "name": "Anticipation", "tier": 2, "col": 4, "max": 3, "desc": "+2/4/6% dodge chance."},
            {"id": "toughness", "name": "Toughness", "tier": 3, "col": 1, "max": 5, "desc": "+2/4/6/8/10% Stamina."},
            {"id": "flurry", "name": "Flurry", "tier": 3, "col": 2, "max": 5, "req": "mental-dexterity", "desc": "+6/12/18/24/30% attack speed for 3 swings after a melee crit."},
            {"id": "stormstrike", "name": "Stormstrike", "tier": 3, "col": 3, "max": 1, "desc": "Instant 100% weapon strike that makes your next lightning spell or Earth Shock on the target deal 20% more."},
            {"id": "improved-ghost-wolf", "name": "Improved Ghost Wolf", "tier": 3, "col": 4, "max": 2, "desc": "Ghost Wolf casts 1/3 sec faster and works indoors."},
            {"id": "spirit-weapons", "name": "Spirit Weapons", "tier": 4, "col": 1, "max": 1, "desc": "You can parry, and cause 30% less threat, or 30% more with Rockbiter Weapon."},
            {"id": "mental-quickness", "name": "Mental Quickness", "tier": 4, "col": 2, "max": 2, "desc": "Spell damage and healing rise by 15/30% of your Intellect."},
            {"id": "improved-stormstrike", "name": "Improved Stormstrike", "tier": 4, "col": 3, "max": 2, "req": "stormstrike", "desc": "Stormstrike has a 50/100% chance to keep half your Mana regeneration going while casting, and a 50/100% chance to reset when you dodge or parry."},
            {"id": "maelstrom-weapon", "name": "Maelstrom Weapon", "tier": 5, "col": 3, "max": 5, "desc": "+1/3/5/7/9% spell hit, and melee hits can make your next Lightning Bolt faster, cheaper and 3/6/9/12/15% stronger, stacking 5 times."},
            {"id": "rage-of-the-farseer", "name": "Rage of the Farseer", "tier": 6, "col": 2, "max": 1, "req": "mental-quickness", "desc": "+30% attack speed for 25 sec."}
          ]
        },
        {
          "id": "restoration",
          "name": "Restoration",
          "talents": [
            {"id": "improved-healing-wave", "name": "Improved Healing Wave", "tier": 0, "col": 2, "max": 5, "desc": "Healing Wave casts 0.1/0.2/0.3/0.4/0.5 sec faster."},
            {"id": "tidal-focus", "name": "Tidal Focus", "tier": 0, "col": 3, "max": 5, "desc": "Healing spells cost 2/4/6/8/10% less Mana, and you gain 1/2/3/4/5% chance to hit."},
            {"id": "mindfulness", "name": "Mindfulness", "tier": 1, "col": 1, "max": 3, "desc": "17/33/50% of your Mana regeneration continues while casting."},
            {"id": "natural-grace", "name": "Natural Grace", "tier": 1, "col": 2, "max": 3, "desc": "Spells cause 5/10/15% less threat."},
            {"id": "totemic-focus", "name": "Totemic Focus", "tier": 1, "col": 3, "max": 5, "desc": "Totems cost 5/10/15/20/25% less Mana."},
            {"id": "improved-reincarnation", "name": "Improved Reincarnation", "tier": 1, "col": 4, "max": 2, "desc": "Reincarnation cools down 10/20 min sooner and returns 10/20% more health and Mana; +2/4% maximum health."},
            {"id": "ancestral-healing", "name": "Ancestral Healing", "tier": 2, "col": 1, "max": 3, "desc": "Crit heals raise the target's armor by 8/17/25% for 15 sec."},
            {"id": "healing-focus", "name": "Healing Focus", "tier": 2, "col": 2, "max": 3, "desc": "23/47/70% chance for heals not to lose cast time when you are hit."},
            {"id": "water-shield", "name": "Water Shield", "tier": 2, "col": 3, "max": 1, "desc": "Shield with 3 globes that each restore 2% Mana when you are hit or a spell crits."},
            {"id": "tidal-mastery", "name": "Tidal Mastery", "tier": 3, "col": 1, "max": 5, "desc": "+1/2/3/4/5% crit chance with healing spells."},
            {"id": "restorative-totems", "name": "Restorative Totems", "tier": 3, "col": 2, "max": 5, "desc": "Mana Spring Totem is 5/10/15/20/25% stronger and Healing Stream Totem 10/20/30/40/50% stronger."},
            {"id": "mana-tide-totem", "name": "Mana Tide Totem", "tier": 3, "col": 3, "max": 1, "desc": "Totem that restores Mana to your group every 3 sec for 12 sec."},
            {"id": "healing-way", "name": "Healing Way", "tier": 4, "col": 2, "max": 3, "desc": "Healing Wave heals for 8/17/25% more."},
            {"id": "natures-swiftness", "name": "Nature's Swiftness", "tier": 4, "col": 3, "max": 1, "desc": "Your next Nature spell is instant."},
            {"id": "purification", "name": "Purification", "tier": 5, "col": 3, "max": 5, "desc": "Heals are 2/4/6/8/10% stronger, and Healing Wave and Chain Heal cast 0.1/0.2/0.3/0.4/0.5 sec faster."},
            {"id": "riptide", "name": "Riptide", "tier": 6, "col": 2, "max": 1, "req": "healing-way", "desc": "Heals an ally over 15 sec and makes your Chain Heal on them 50% stronger."}
          ]
        }
      ],
      "builds": [
        {
          "id": "enhancement",
          "name": "Enhancement",
          "steps": [["thundering-strikes", 5], ["mental-dexterity", 3], ["ancestral-knowledge", 2], ["shamanistic-focus", 1], ["elemental-weapons", 3], ["anticipation", 1], ["stormstrike", 1], ["flurry", 4], ["spirit-weapons", 1], ["flurry", 1], ["improved-stormstrike", 2], ["mental-quickness", 2], ["maelstrom-weapon", 4], ["rage-of-the-farseer", 1], ["maelstrom-weapon", 1], ["anticipation", 2], ["improved-ghost-wolf", 2], ["toughness", 5], ["ancestral-knowledge", 3], ["tidal-focus", 5], ["improved-lightning-shield", 2]]
        },
        {
          "id": "elemental",
          "name": "Elemental",
          "steps": [["convection", 5], ["elemental-alacrity", 3], ["concussion", 2], ["elemental-focus", 1], ["concussion", 3], ["reverberation", 1], ["earthbound", 1], ["eye-of-the-storm", 3], ["reverberation", 1], ["call-of-thunder", 1], ["lightning-overload", 3], ["elemental-reach", 1], ["elemental-fury", 5], ["lightning-mastery", 1], ["thundering-strikes", 5], ["reverberation", 3], ["elemental-reach", 1], ["call-of-flame", 3], ["elemental-warding", 3], ["tidal-focus", 5]]
        },
        {
          "id": "restoration",
          "name": "Restoration",
          "steps": [["improved-healing-wave", 5], ["mindfulness", 3], ["tidal-focus", 2], ["water-shield", 1], ["tidal-focus", 3], ["healing-focus", 1], ["mana-tide-totem", 1], ["tidal-mastery", 4], ["natures-swiftness", 1], ["healing-way", 3], ["tidal-mastery", 1], ["purification", 5], ["riptide", 1], ["restorative-totems", 5], ["healing-focus", 2], ["natural-grace", 3], ["totemic-focus", 5], ["improved-reincarnation", 2], ["ancestral-healing", 3]]
        },
        {
          "id": "spellhance",
          "name": "Spellhance",
          "steps": [["thundering-strikes", 5], ["mental-dexterity", 3], ["ancestral-knowledge", 2], ["shamanistic-focus", 1], ["elemental-weapons", 3], ["ancestral-knowledge", 1], ["stormstrike", 1], ["flurry", 4], ["mental-quickness", 2], ["concussion", 5], ["elemental-alacrity", 3], ["call-of-flame", 2], ["elemental-focus", 1], ["call-of-flame", 1], ["elemental-devastation", 3], ["trial-by-fire", 2], ["convection", 2], ["reverberation", 1], ["call-of-thunder", 1], ["lightning-overload", 3], ["reverberation", 1], ["elemental-fury", 4]]
        },
        {
          "id": "tank",
          "name": "Tank",
          "steps": [["thundering-strikes", 5], ["improved-lightning-shield", 3], ["mental-dexterity", 2], ["anticipation", 3], ["elemental-weapons", 2], ["stormstrike", 1], ["toughness", 4], ["spirit-weapons", 1], ["improved-stormstrike", 2], ["toughness", 1], ["elemental-weapons", 1], ["mental-dexterity", 1], ["shamanistic-focus", 1], ["tidal-focus", 5], ["mindfulness", 3], ["totemic-focus", 2], ["healing-focus", 3], ["ancestral-healing", 2], ["guardian-totems", 2], ["mental-quickness", 2], ["ancestral-knowledge", 5]]
        }
      ],
      "training": {
        "4": ["Earth Shock", "Stoneskin Totem"],
        "6": ["Earthbind Totem", "Healing Wave 2"],
        "8": ["Lightning Shield", "Stoneclaw Totem", "Earth Shock 2", "Lightning Bolt 2", "Rockbiter Weapon 2"],
        "10": ["Flame Shock", "Flametongue Weapon", "Searing Totem", "Strength of Earth Totem"],
        "12": ["Ancestral Spirit", "Fire Nova", "Purge", "Healing Wave 3"],
        "14": ["Earth Shock 3", "Lightning Bolt 3", "Stoneskin Totem 2"],
        "16": ["Cure Poison", "Lightning Shield 2", "Rockbiter Weapon 3"],
        "18": ["Tremor Totem", "Flame Shock 2", "Flametongue Weapon 2", "Healing Wave 4", "Stoneclaw Totem 2"],
        "20": ["Call of the Elements", "Frost Shock", "Frostbrand Weapon", "Ghost Wolf", "Healing Stream Totem", "Lesser Healing Wave", "Totemic Recall", "Lightning Bolt 4", "Searing Totem 2"],
        "22": ["Cure Disease", "Poison Cleansing Totem", "Totemic Call", "Water Breathing", "Fire Nova 2"],
        "24": ["Frost Resistance Totem", "Ancestral Spirit 2", "Earth Shock 4", "Healing Wave 5", "Lightning Shield 3", "Rockbiter Weapon 4", "Stoneskin Totem 3", "Strength of Earth Totem 2"],
        "26": ["Far Sight", "Magma Totem", "Mana Spring Totem", "Flametongue Weapon 3", "Lightning Bolt 5"],
        "28": ["Fire Resistance Totem", "Flametongue Totem", "Water Walking", "Flame Shock 3", "Frostbrand Weapon 2", "Lesser Healing Wave 2", "Stoneclaw Totem 3"],
        "30": ["Astral Recall", "Call of the Ancestors", "Grounding Totem", "Nature Resistance Totem", "Reincarnation", "Windfury Weapon", "Healing Stream Totem 2", "Searing Totem 3"],
        "32": ["Chain Lightning", "Windfury Totem", "Fire Nova 3", "Healing Wave 6", "Lightning Bolt 6", "Lightning Shield 4", "Purge 2"],
        "34": ["Sentry Totem", "Frost Shock 2", "Rockbiter Weapon 5", "Stoneskin Totem 4"],
        "36": ["Windwall Totem", "Ancestral Spirit 3", "Earth Shock 5", "Flametongue Weapon 4", "Lesser Healing Wave 3", "Magma Totem 2", "Mana Spring Totem 2"],
        "38": ["Disease Cleansing Totem", "Flametongue Totem 2", "Frost Resistance Totem 2", "Frostbrand Weapon 3", "Lightning Bolt 7", "Mana Tide Totem 2", "Stoneclaw Totem 4", "Strength of Earth Totem 3"],
        "40": ["Call of the Spirits", "Chain Heal", "Chain Lightning 2", "Flame Shock 4", "Healing Stream Totem 3", "Healing Wave 7", "Lightning Shield 5", "Searing Totem 4", "Windfury Weapon 2"],
        "42": ["Grace of Air Totem", "Fire Nova 4", "Fire Resistance Totem 2", "Windfury Totem 2"],
        "44": ["Lesser Healing Wave 4", "Lightning Bolt 8", "Nature Resistance Totem 2", "Rockbiter Weapon 6", "Stoneskin Totem 5"],
        "46": ["Chain Heal 2", "Flametongue Weapon 5", "Frost Shock 3", "Magma Totem 3", "Mana Spring Totem 3", "Windwall Totem 2"],
        "48": ["Ancestral Spirit 4", "Chain Lightning 3", "Earth Shock 6", "Flametongue Totem 3", "Frostbrand Weapon 4", "Healing Wave 8", "Lightning Shield 6", "Mana Tide Totem 3", "Stoneclaw Totem 5"],
        "50": ["Healing Stream Totem 4", "Lightning Bolt 9", "Riptide 2", "Searing Totem 5", "Windfury Weapon 3"],
        "52": ["Fire Nova 5", "Flame Shock 5", "Lesser Healing Wave 5", "Strength of Earth Totem 4", "Windfury Totem 3"],
        "54": ["Chain Heal 3", "Frost Resistance Totem 3", "Rockbiter Weapon 7", "Stoneskin Totem 6"],
        "56": ["Chain Lightning 4", "Flametongue Weapon 6", "Grace of Air Totem 2", "Healing Wave 9", "Lightning Bolt 10", "Lightning Shield 7", "Magma Totem 4", "Mana Spring Totem 4", "Windwall Totem 3"],
        "58": ["Fire Resistance Totem 3", "Flametongue Totem 4", "Frost Shock 4", "Frostbrand Weapon 5", "Mana Tide Totem 4", "Stoneclaw Totem 6"],
        "60": ["Ancestral Spirit 5", "Earth Shock 7", "Flame Shock 6", "Grace of Air Totem 3", "Healing Stream Totem 5", "Healing Wave 10", "Lesser Healing Wave 6", "Nature Resistance Totem 3", "Riptide 3", "Searing Totem 6", "Strength of Earth Totem 5", "Windfury Weapon 4"]
      },
      "talentSpells": {"Mana Tide Totem": "mana-tide-totem", "Riptide": "riptide"},
      "rotations": [
        {
          "name": "Enhancement",
          "role": "Melee damage",
          "builds": ["enhancement"],
          "trees": ["enhancement"],
          "rows": [
            {
              "label": "Before the fight",
              "steps": [
                {"name": "Rockbiter Weapon", "level": 1, "until": 10},
                {"name": "Flametongue Weapon", "level": 10, "until": 30},
                {"name": "Windfury Weapon", "level": 30},
                {"name": "Lightning Shield", "level": 8}
              ]
            },
            {
              "label": "Start",
              "steps": [
                {"name": "Lightning Bolt", "level": 1},
                {"name": "Strength of Earth Totem", "level": 10},
                {"name": "Searing Totem", "level": 10, "until": 32},
                {"name": "Windfury Totem", "level": 32}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Auto attack", "level": 1},
                {"name": "Stormstrike", "talent": "stormstrike"},
                {"name": "Flame Shock", "level": 10},
                {"name": "Earth Shock", "level": 4},
                {"name": "Lightning Bolt", "level": 1, "untilTalent": "maelstrom-weapon"}
              ]
            },
            {
              "label": "With 5 stacks",
              "steps": [
                {"name": "Maelstrom Weapon", "talent": "maelstrom-weapon", "note": "then Lightning Bolt"}
              ]
            },
            {"label": "Burst", "steps": [{"name": "Rage of the Farseer", "talent": "rage-of-the-farseer"}]}
          ],
          "tips": [
            {"from": 1, "to": 3, "text": "Lightning Bolt as they run in, then swing."},
            {"from": 4, "to": 60, "text": "Earth Shock can interrupt casters, so save it for them."},
            {"from": 10, "to": 29, "text": "Use Flametongue Weapon until you learn Windfury Weapon at 30."}
          ],
          "stats": "Strength → Hit → Agility → Intellect"
        },
        {
          "name": "Elemental",
          "role": "Ranged damage",
          "builds": ["elemental"],
          "trees": ["elemental"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Searing Totem", "level": 10},
                {"name": "Lightning Bolt", "level": 1, "note": "from full range"}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Flame Shock", "level": 10},
                {"name": "Chain Lightning", "level": 32},
                {"name": "Lightning Bolt", "level": 1},
                {"name": "Earth Shock", "level": 4, "until": 10}
              ]
            },
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Chain Lightning", "level": 32},
                {"name": "Fire Nova", "level": 12},
                {"name": "Magma Totem", "level": 26}
              ]
            },
            {"label": "Burst", "steps": [{"name": "Lightning Mastery", "talent": "lightning-mastery"}]},
            {
              "label": "In trouble",
              "steps": [
                {"name": "Frost Shock", "level": 20},
                {"name": "Earthbind Totem", "level": 6},
                {"name": "Healing Wave", "level": 1, "until": 20},
                {"name": "Lesser Healing Wave", "level": 20}
              ]
            }
          ],
          "tips": [
            {
              "from": 1,
              "to": 9,
              "text": "Pull with Lightning Bolt from full range, then finish with your weapon."
            },
            {"from": 20, "to": 60, "text": "Slow runners with Frost Shock."}
          ],
          "stats": "Spell Power → Spell Hit → Critical strike → Intellect"
        },
        {
          "name": "Restoration",
          "role": "Healer",
          "builds": ["restoration"],
          "trees": ["restoration"],
          "rows": [
            {
              "label": "Before the fight",
              "steps": [
                {"name": "Lightning Shield", "level": 8, "untilTalent": "water-shield"},
                {"name": "Water Shield", "talent": "water-shield"},
                {"name": "Mana Spring Totem", "level": 26},
                {"name": "Healing Stream Totem", "level": 20, "until": 26}
              ]
            },
            {
              "label": "Heal",
              "steps": [
                {"name": "Riptide", "talent": "riptide"},
                {"name": "Healing Wave", "level": 1},
                {"name": "Chain Heal", "level": 40, "note": "several hurt"},
                {"name": "Lesser Healing Wave", "level": 20, "note": "quick"}
              ]
            },
            {
              "label": "Emergency",
              "steps": [
                {"name": "Nature's Swiftness", "talent": "natures-swiftness", "note": "then Healing Wave"},
                {"name": "Mana Tide Totem", "talent": "mana-tide-totem", "note": "low Mana"}
              ]
            },
            {
              "label": "Solo",
              "steps": [
                {"name": "Lightning Bolt", "level": 1},
                {"name": "Flame Shock", "level": 10},
                {"name": "Earth Shock", "level": 4}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 19, "text": "Healing Wave is slow, so start it early."},
            {"from": 20, "to": 60, "text": "Use Lesser Healing Wave when someone needs it now."},
            {"from": 40, "to": 60, "text": "Chain Heal works best on a target with Riptide."}
          ],
          "stats": "Healing Power → Mana regeneration → Intellect → Critical strike"
        },
        {
          "name": "Spellhance",
          "role": "Melee and spell damage",
          "builds": ["spellhance"],
          "trees": ["elemental", "enhancement"],
          "rows": [
            {
              "label": "Before the fight",
              "steps": [
                {"name": "Rockbiter Weapon", "level": 1, "until": 10},
                {"name": "Flametongue Weapon", "level": 10},
                {"name": "Lightning Shield", "level": 8}
              ]
            },
            {
              "label": "Start",
              "steps": [
                {"name": "Lightning Bolt", "level": 1},
                {"name": "Strength of Earth Totem", "level": 10},
                {"name": "Searing Totem", "level": 10}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Auto attack", "level": 1},
                {"name": "Flame Shock", "level": 10},
                {"name": "Stormstrike", "talent": "stormstrike"},
                {"name": "Earth Shock", "level": 4},
                {"name": "Lightning Bolt", "level": 1, "note": "right after a swing"}
              ]
            },
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Fire Nova", "level": 12},
                {"name": "Chain Lightning", "level": 32, "note": "three or more"}
              ]
            }
          ],
          "tips": [
            {
              "from": 1,
              "to": 39,
              "text": "You play like Enhancement for now. The spell side comes together around level 40."
            },
            {"from": 20, "to": 60, "text": "Use a staff with Flametongue Weapon."},
            {"from": 40, "to": 60, "text": "Works best in a melee group."}
          ],
          "stats": "Spell Hit → Spell Power → Intellect & Critical strike → Haste"
        },
        {
          "name": "Tank",
          "role": "Dungeon tank",
          "builds": ["tank"],
          "trees": ["enhancement"],
          "rows": [
            {
              "label": "Before the fight",
              "steps": [
                {"name": "Rockbiter Weapon", "level": 1},
                {"name": "Lightning Shield", "level": 8},
                {"name": "Shield equipped", "level": 1}
              ]
            },
            {
              "label": "Start",
              "steps": [
                {"name": "Lightning Bolt", "level": 1},
                {"name": "Stoneskin Totem", "level": 4, "until": 10},
                {"name": "Strength of Earth Totem", "level": 10},
                {"name": "Searing Totem", "level": 10, "until": 26},
                {"name": "Magma Totem", "level": 26}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Auto attack", "level": 1},
                {"name": "Stormstrike", "talent": "stormstrike"},
                {"name": "Earth Shock", "level": 4},
                {"name": "Flame Shock", "level": 10}
              ]
            },
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Fire Nova", "level": 12},
                {"name": "Chain Lightning", "level": 32}
              ]
            },
            {
              "label": "In trouble",
              "steps": [
                {"name": "Stoneclaw Totem", "level": 8},
                {"name": "Healing Wave", "level": 1, "until": 20},
                {"name": "Lesser Healing Wave", "level": 20}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 60, "text": "Keep Rockbiter Weapon on."},
            {
              "from": 4,
              "to": 60,
              "text": "You have no taunt. Use Earth Shock on anything that runs for your healer."
            },
            {"from": 15, "to": 60, "text": "Good for dungeons, but not as the main tank in raids."}
          ],
          "stats": "Stamina & Armor → Agility → Defense & Dodge → Hit → Strength"
        }
      ],
      "classQuests": {
        "4": "Earth Totem: the quest Call of Earth.",
        "10": "Fire Totem: the quest Call of Fire.",
        "20": "Water Totem: the quest Call of Water.",
        "30": "Air Totem: the quest Call of Air."
      },
      "macros": [
        {
          "name": "Interrupt with Earth Shock",
          "level": 4,
          "why": "Stops your cast and shocks your target. Hold Shift to shock your focus.",
          "text": "#showtooltip\n/stopcasting\n/cast [mod:shift,@focus,harm,nodead][harm,nodead] Earth Shock"
        },
        {
          "name": "Cure poison",
          "level": 16,
          "why": "Cleans the ally you point at, your target, or yourself.",
          "text": "#showtooltip\n/cast [@mouseover,help,nodead][help,nodead][@player] Cure Poison"
        },
        {
          "name": "Heal under your mouse",
          "level": 20,
          "why": "Healing Wave on whoever you point at, your target, or yourself. Hold Shift for the quicker Lesser Healing Wave.",
          "text": "#showtooltip\n/cast [mod:shift,@mouseover,help,nodead][mod:shift,help,nodead][mod:shift,@player] Lesser Healing Wave; [@mouseover,help,nodead][help,nodead][@player] Healing Wave"
        },
        {
          "name": "Drop totems in order",
          "level": 20,
          "why": "Each press places the next totem. Starts over after 15 seconds. Swap in the totems you like.",
          "text": "#showtooltip\n/castsequence reset=15 Strength of Earth Totem, Searing Totem, Healing Stream Totem"
        },
        {
          "name": "Ghost Wolf, no mistakes",
          "level": 20,
          "why": "Turns you into a wolf, and extra presses will not turn you back.",
          "text": "#showtooltip Ghost Wolf\n/cast [noform] Ghost Wolf"
        },
        {
          "name": "Stormstrike and swing",
          "level": 25,
          "talent": "Stormstrike",
          "why": "Keeps you attacking while you use Stormstrike.",
          "text": "#showtooltip Stormstrike\n/startattack\n/cast Stormstrike"
        },
        {
          "name": "Grounding Totem right now",
          "level": 30,
          "why": "Stops your cast and drops the totem to catch a spell.",
          "text": "#showtooltip\n/stopcasting\n/cast Grounding Totem"
        },
        {
          "name": "Instant big heal",
          "level": 30,
          "talent": "Nature's Swiftness",
          "why": "Uses Nature's Swiftness, then Healing Wave. If only one fires, press again.",
          "text": "#showtooltip Healing Wave\n/stopcasting\n/cast Nature's Swiftness\n/cast [@mouseover,help,nodead][help,nodead][@player] Healing Wave"
        }
      ]
    },
    "warlock": {
      "name": "Warlock",
      "color": "#9C95F0",
      "resource": "Mana",
      "trees": [
        {
          "id": "affliction",
          "name": "Affliction",
          "talents": [
            {"id": "improved-life-tap", "name": "Improved Life Tap", "tier": 0, "col": 1, "max": 2, "desc": "Life Tap gives 10/20% more Mana."},
            {"id": "suppression", "name": "Suppression", "tier": 0, "col": 2, "max": 5, "desc": "+1/2/3/4/5% chance to hit, and you cause 4/8/12/16/20% less threat."},
            {"id": "improved-corruption", "name": "Improved Corruption", "tier": 0, "col": 3, "max": 5, "desc": "Corruption casts 0.4/0.8/1.2/1.6/2 sec faster and deals 2/4/6/8/10% more damage."},
            {"id": "grim-reach", "name": "Grim Reach", "tier": 1, "col": 1, "max": 2, "desc": "Affliction spells reach 10/20% farther."},
            {"id": "soul-harvest", "name": "Soul Harvest", "tier": 1, "col": 2, "max": 2, "desc": "Kills with Drain Soul raise Mana regeneration by 50/100% for 10 sec, with 50/100% continuing while casting."},
            {"id": "improved-drains", "name": "Improved Drains", "tier": 1, "col": 3, "max": 3, "desc": "Drain Life, Drain Soul and Drain Mana are 7/13/20% stronger."},
            {"id": "improved-bane-of-agony", "name": "Improved Bane of Agony", "tier": 2, "col": 1, "max": 2, "desc": "Bane of Agony deals 5/10% more damage."},
            {"id": "fel-concentration", "name": "Fel Concentration", "tier": 2, "col": 2, "max": 3, "desc": "Drains and Wrack have a 23/47/70% chance not to lose cast time when you are hit."},
            {"id": "amplify-curse", "name": "Amplify Curse", "tier": 2, "col": 3, "max": 1, "desc": "Strengthens your next Curse of Weakness or Bane of Agony by 50%, or Curse of Exhaustion by 20%."},
            {"id": "pandemic", "name": "Pandemic", "tier": 2, "col": 4, "max": 3, "desc": "Affliction damage spells deal 33/67/100% more bonus damage when they crit."},
            {"id": "malevolence", "name": "Malevolence", "tier": 3, "col": 1, "max": 5, "desc": "+1/2/3/4/5% crit chance with Shadow spells."},
            {"id": "nightfall", "name": "Nightfall", "tier": 3, "col": 2, "max": 2, "desc": "Corruption, drains and Wrack have a 2/4% chance to make your next Shadow Bolt instant."},
            {"id": "curse-of-exhaustion", "name": "Curse of Exhaustion", "tier": 3, "col": 3, "max": 1, "req": "amplify-curse", "desc": "Curse that slows the target by 30% for 12 sec."},
            {"id": "siphon-life", "name": "Siphon Life", "tier": 4, "col": 2, "max": 1, "desc": "Drains health from the target to you every 3 sec for 30 sec."},
            {"id": "soul-siphon", "name": "Soul Siphon", "tier": 4, "col": 3, "max": 3, "desc": "Drain Life, Drain Soul and Wrack gain 4/8/12% for each of your damage effects on the target, up to 12/24/36%."},
            {"id": "shadow-mastery", "name": "Shadow Mastery", "tier": 5, "col": 3, "max": 5, "desc": "Shadow spells deal or drain 2/4/6/8/10% more."},
            {"id": "wrack", "name": "Wrack", "tier": 6, "col": 2, "max": 1, "req": "siphon-life", "desc": "Channel Shadow damage for 6 sec while your other damage effects on the target tick twice as fast."}
          ]
        },
        {
          "id": "demonology",
          "name": "Demonology",
          "talents": [
            {"id": "improved-health-funnel", "name": "Improved Health Funnel", "tier": 0, "col": 1, "max": 2, "desc": "Health Funnel heals 20/40% more, costs 15/30% less health and causes 50/100% less threat."},
            {"id": "improved-imp", "name": "Improved Imp", "tier": 0, "col": 2, "max": 3, "desc": "Imp's Firebolt deals 10/20/30% more, and its Fire Shield is 10/20/30% stronger."},
            {"id": "demonic-embrace", "name": "Demonic Embrace", "tier": 0, "col": 3, "max": 5, "desc": "+3/6/9/12/15% Stamina."},
            {"id": "unholy-power", "name": "Unholy Power", "tier": 0, "col": 4, "max": 5, "desc": "Your demon deals 2/4/6/8/10% more damage."},
            {"id": "demonic-aegis", "name": "Demonic Aegis", "tier": 1, "col": 1, "max": 2, "desc": "Demon Skin and Demon Armor are 15/30% stronger."},
            {"id": "improved-voidwalker", "name": "Improved Voidwalker", "tier": 1, "col": 2, "max": 3, "desc": "Voidwalker abilities are 10/20/30% stronger."},
            {"id": "fel-vitality", "name": "Fel Vitality", "tier": 1, "col": 3, "max": 3, "desc": "Your demon has 5/10/15% more health and Mana, and you have 5/10/15% more Mana."},
            {"id": "demonic-energies", "name": "Demonic Energies", "tier": 1, "col": 4, "max": 2, "desc": "Your spells heal your pet for 8/15% of their damage, and it gains 50/100% of the Mana from Life Tap."},
            {"id": "improved-sayaad", "name": "Improved Sayaad", "tier": 2, "col": 1, "max": 3, "desc": "Succubus and Incubus abilities are 10/20/30% stronger, and Seduction lasts 10/20/30% longer."},
            {"id": "demonic-sacrifice", "name": "Demonic Sacrifice", "tier": 2, "col": 2, "max": 1, "desc": "Sacrifice your demon for a 2-hour bonus. Imp: +15% Shadow damage. Voidwalker: Mana over time. Succubus or Incubus: +15% Fire damage. Felhunter: health over time."},
            {"id": "master-summoner", "name": "Master Summoner", "tier": 2, "col": 3, "max": 2, "desc": "Demons are summoned 2/4 sec faster for 20/40% less Mana."},
            {"id": "decimation", "name": "Decimation", "tier": 3, "col": 1, "max": 2, "desc": "Soul Fire cools down 45/90% faster. On targets below 35% health, Shadow Bolt and Searing Pain deal 3/6% more and make Soul Fire 20/40% faster and free of Soul Shards."},
            {"id": "fel-domination", "name": "Fel Domination", "tier": 3, "col": 3, "max": 1, "req": "master-summoner", "desc": "Your next demon is summoned 5.5 sec faster for half the Mana."},
            {"id": "demonic-brand", "name": "Demonic Brand", "tier": 3, "col": 4, "max": 3, "desc": "Searing Pain causes 17/33/50% less threat and makes your pet's next 2/4/6 attacks on the target deal bonus damage."},
            {"id": "improved-felhunter", "name": "Improved Felhunter", "tier": 4, "col": 1, "max": 3, "desc": "Felhunter abilities are 10/20/30% stronger, and Spell Lock cools down 2/4/6 sec sooner."},
            {"id": "soul-link", "name": "Soul Link", "tier": 4, "col": 2, "max": 1, "req": "demonic-sacrifice", "desc": "Your demon takes 30% of the damage you would take, and you both deal 3% more."},
            {"id": "demonic-knowledge", "name": "Demonic Knowledge", "tier": 4, "col": 3, "max": 3, "desc": "You and your demon gain spell damage equal to 33/67/100% of your level."},
            {"id": "master-demonologist", "name": "Master Demonologist", "tier": 5, "col": 3, "max": 5, "desc": "Bonus from your active demon. Imp: +2/4/6/8/10% Fire damage. Voidwalker: 2/4/6/8/10% less Physical damage taken. Succubus or Incubus: +2/4/6/8/10% Shadow damage. Felhunter: 2/4/6/8/10% less Magic damage taken."},
            {"id": "demonic-pact", "name": "Demonic Pact", "tier": 6, "col": 2, "max": 1, "req": "soul-link", "desc": "Keep your Demonic Sacrifice bonus when you summon a different demon."}
          ]
        },
        {
          "id": "destruction",
          "name": "Destruction",
          "talents": [
            {"id": "destructive-reach", "name": "Destructive Reach", "tier": 0, "col": 1, "max": 2, "desc": "Destruction spells reach 10/20% farther."},
            {"id": "improved-shadow-bolt", "name": "Improved Shadow Bolt", "tier": 0, "col": 2, "max": 5, "desc": "Shadow Bolt crits raise the Shadow damage the target takes from you by 4/8/12/16/20% for 12 sec."},
            {"id": "bane", "name": "Bane", "tier": 0, "col": 3, "max": 5, "desc": "Shadow Bolt, Immolate and Incinerate cast 0.1/0.2/0.3/0.4/0.5 sec faster, and Soul Fire 0.4/0.8/1.2/1.6/2 sec faster."},
            {"id": "molten-skin", "name": "Molten Skin", "tier": 1, "col": 1, "max": 5, "desc": "Take 2/4/6/8/10% less damage."},
            {"id": "cataclysm", "name": "Cataclysm", "tier": 1, "col": 2, "max": 3, "desc": "Destruction spells cost 3/6/10% less Mana."},
            {"id": "aftermath", "name": "Aftermath", "tier": 1, "col": 3, "max": 5, "desc": "Immolate hits 10/20/30/40/50% harder at first, and Conflagrate has a 20/40/60/80/100% chance to slow the target."},
            {"id": "ruin", "name": "Ruin", "tier": 2, "col": 2, "max": 5, "desc": "Destruction crits deal 20/40/60/80/100% more bonus damage."},
            {"id": "shadowburn", "name": "Shadowburn", "tier": 2, "col": 3, "max": 1, "desc": "Instant Shadow hit that gives a Soul Shard if the target dies within 8 sec."},
            {"id": "intensity", "name": "Intensity", "tier": 3, "col": 1, "max": 3, "desc": "Destruction spells have a 23/47/70% chance not to lose cast time when you are hit."},
            {"id": "agonizing-flames", "name": "Agonizing Flames", "tier": 3, "col": 2, "max": 3, "desc": "Searing Pain gains 3/7/10% crit, and Destruction spells deal 3/7/10% more damage."},
            {"id": "conflagrate", "name": "Conflagrate", "tier": 3, "col": 3, "max": 1, "desc": "Burst of Fire damage that uses up your Immolate on the target."},
            {"id": "pyroclasm", "name": "Pyroclasm", "tier": 4, "col": 1, "max": 2, "req": "intensity", "desc": "Soul Fire has a 13/26% chance, and Rain of Fire and Hellfire 13/26%, to stun for 3 sec."},
            {"id": "bane-of-havoc", "name": "Bane of Havoc", "tier": 4, "col": 2, "max": 1, "desc": "Mark one enemy: it takes 15% of the damage you deal to others."},
            {"id": "fire-and-brimstone", "name": "Fire and Brimstone", "tier": 4, "col": 3, "max": 3, "req": "conflagrate", "desc": "Conflagrate gains 8/17/25% crit chance."},
            {"id": "shadow-and-flame", "name": "Shadow and Flame", "tier": 5, "col": 3, "max": 5, "desc": "Conflagrate raises Shadow damage by 4/8/12/16/20% and Shadowburn raises Fire damage by 4/8/12/16/20% for 20 sec. Conflagrate has a 20/40/60/80/100% chance to keep Immolate, and Shadowburn a 20/40/60/80/100% chance to refund its Shard."},
            {"id": "incinerate", "name": "Incinerate", "tier": 6, "col": 2, "max": 1, "req": "bane-of-havoc", "desc": "Fire nuke that deals 25% more to targets with Immolate."}
          ]
        }
      ],
      "builds": [
        {
          "id": "affliction",
          "name": "Affliction",
          "steps": [["improved-corruption", 5], ["improved-drains", 3], ["improved-life-tap", 2], ["amplify-curse", 1], ["fel-concentration", 3], ["improved-bane-of-agony", 1], ["curse-of-exhaustion", 1], ["nightfall", 2], ["malevolence", 2], ["siphon-life", 1], ["soul-siphon", 3], ["improved-bane-of-agony", 1], ["shadow-mastery", 5], ["wrack", 1], ["malevolence", 3], ["pandemic", 3], ["soul-harvest", 2], ["suppression", 5], ["grim-reach", 2], ["demonic-embrace", 5]]
        },
        {
          "id": "demonology",
          "name": "Demonology",
          "steps": [["demonic-embrace", 5], ["improved-voidwalker", 3], ["demonic-energies", 2], ["demonic-sacrifice", 1], ["master-summoner", 2], ["demonic-aegis", 2], ["fel-domination", 1], ["fel-vitality", 3], ["unholy-power", 1], ["soul-link", 1], ["demonic-knowledge", 3], ["unholy-power", 1], ["master-demonologist", 5], ["demonic-pact", 1], ["unholy-power", 3], ["demonic-brand", 3], ["improved-health-funnel", 2], ["decimation", 2], ["improved-corruption", 5], ["improved-drains", 3], ["improved-life-tap", 2]]
        },
        {
          "id": "destruction",
          "name": "Destruction",
          "steps": [["bane", 5], ["cataclysm", 3], ["molten-skin", 2], ["shadowburn", 1], ["ruin", 4], ["conflagrate", 1], ["ruin", 1], ["agonizing-flames", 3], ["bane-of-havoc", 1], ["fire-and-brimstone", 3], ["molten-skin", 1], ["shadow-and-flame", 5], ["incinerate", 1], ["molten-skin", 2], ["improved-shadow-bolt", 5], ["intensity", 3], ["destructive-reach", 2], ["aftermath", 3], ["demonic-embrace", 5]]
        }
      ],
      "training": {
        "4": ["Corruption", "Curse of Weakness"],
        "6": ["Life Tap", "Shadow Bolt 2"],
        "8": ["Bane of Agony", "Fear"],
        "10": ["Create Healthstone", "Drain Soul", "Summon Voidwalker", "Demon Skin 2", "Immolate 2"],
        "12": ["Health Funnel", "Curse of Weakness 2", "Shadow Bolt 3"],
        "14": ["Curse of Recklessness", "Drain Life", "Corruption 2"],
        "16": ["Unending Breath", "Life Tap 2"],
        "18": ["Create Soulstone", "Searing Pain", "Bane of Agony 2"],
        "20": ["Curse of the Elements", "Demon Armor", "Rain of Fire", "Ritual of Summoning", "Summon Incubus", "Summon Succubus", "Health Funnel 2", "Immolate 3", "Shadow Bolt 4"],
        "22": ["Eye of Kilrogg", "Create Healthstone 2", "Curse of Weakness 3", "Drain Life 2"],
        "24": ["Drain Mana", "Sense Demons", "Corruption 3", "Drain Soul 2", "Shadowburn 2"],
        "26": ["Curse of Tongues", "Detect Invisibility", "Life Tap 3", "Searing Pain 2"],
        "28": ["Banish", "Create Firestone", "Bane of Agony 3", "Curse of Recklessness 2", "Health Funnel 3", "Shadow Bolt 5"],
        "30": ["Hellfire", "Subjugate Demon", "Summon Felhunter", "Create Soulstone 2", "Curse of the Elements 2", "Demon Armor 2", "Drain Life 3", "Immolate 4"],
        "32": ["Shadow Ward", "Conflagrate 2", "Curse of Weakness 4", "Fear 2", "Shadowburn 3"],
        "34": ["Corruption 4", "Create Healthstone 3", "Drain Mana 2", "Rain of Fire 2", "Searing Pain 3"],
        "36": ["Create Spellstone", "Create Firestone 2", "Health Funnel 4", "Life Tap 4", "Shadow Bolt 6"],
        "38": ["Bane of Agony 4", "Detect Invisibility 2", "Drain Life 4", "Drain Soul 3", "Siphon Life 2"],
        "40": ["Howl of Terror", "Conflagrate 3", "Create Soulstone 3", "Curse of the Elements 3", "Demon Armor 3", "Immolate 5", "Shadowburn 4"],
        "42": ["Death Coil", "Curse of Recklessness 3", "Curse of Weakness 5", "Hellfire 2", "Searing Pain 4", "Shadow Ward 2"],
        "44": ["Corruption 5", "Drain Mana 3", "Health Funnel 5", "Shadow Bolt 7", "Subjugate Demon 2"],
        "46": ["Create Firestone 3", "Create Healthstone 4", "Drain Life 5", "Life Tap 5", "Rain of Fire 3"],
        "48": ["Soul Fire", "Bane of Agony 5", "Banish 2", "Conflagrate 4", "Create Spellstone 2", "Shadowburn 5", "Siphon Life 3"],
        "50": ["Inferno", "Create Soulstone 4", "Curse of Tongues 2", "Curse of the Elements 4", "Death Coil 2", "Demon Armor 4", "Detect Invisibility 3", "Immolate 6", "Incinerate 2", "Searing Pain 5"],
        "52": ["Curse of Weakness 6", "Drain Soul 4", "Health Funnel 6", "Shadow Bolt 8", "Shadow Ward 3"],
        "54": ["Conflagrate 5", "Corruption 6", "Drain Life 6", "Drain Mana 4", "Hellfire 3", "Howl of Terror 2"],
        "56": ["Create Firestone 4", "Curse of Recklessness 4", "Fear 3", "Life Tap 6", "Shadowburn 6", "Soul Fire 2"],
        "58": ["Bane of Agony 6", "Create Healthstone 5", "Death Coil 3", "Rain of Fire 4", "Searing Pain 6", "Siphon Life 4", "Subjugate Demon 3"],
        "60": ["Conflagrate 6", "Corruption 7", "Create Soulstone 5", "Create Spellstone 3", "Demon Armor 5", "Health Funnel 7", "Immolate 7", "Immolate 8", "Incinerate 3", "Shadow Bolt 9", "Shadow Bolt 10", "Shadow Ward 4"]
      },
      "talentSpells": {
        "Shadowburn": "shadowburn",
        "Siphon Life": "siphon-life",
        "Conflagrate": "conflagrate",
        "Incinerate": "incinerate"
      },
      "rotations": [
        {
          "name": "Affliction",
          "role": "Ranged damage",
          "builds": ["affliction"],
          "trees": ["affliction"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Send your demon", "level": 1},
                {"name": "Shadow Bolt", "level": 1, "until": 4},
                {"name": "Corruption", "level": 4}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Bane of Agony", "level": 8},
                {"name": "Immolate", "level": 1, "untilTalent": "siphon-life"},
                {"name": "Siphon Life", "talent": "siphon-life"},
                {"name": "Wrack", "talent": "wrack"},
                {"name": "Drain Life", "level": 14},
                {"name": "Shadow Bolt", "level": 1},
                {"name": "Wand to finish", "level": 5}
              ]
            },
            {"label": "Finish", "steps": [{"name": "Drain Soul", "level": 10, "note": "for a Soul Shard"}]},
            {
              "label": "In trouble",
              "steps": [
                {"name": "Fear", "level": 8},
                {"name": "Death Coil", "level": 42},
                {"name": "Howl of Terror", "level": 40}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 3, "text": "Immolate, then Shadow Bolt from full range."},
            {"from": 6, "to": 60, "text": "Use Life Tap for Mana when your health is high."},
            {"from": 14, "to": 60, "text": "Let your damage effects tick while Drain Life heals you."}
          ],
          "stats": "Spell Power → Spell Hit → Stamina → Intellect"
        },
        {
          "name": "Demonology",
          "role": "Ranged damage",
          "builds": ["demonology"],
          "trees": ["demonology"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Send your demon", "level": 1},
                {"name": "Corruption", "level": 4}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Bane of Agony", "level": 8},
                {"name": "Immolate", "level": 1},
                {"name": "Shadow Bolt", "level": 1},
                {"name": "Wand to finish", "level": 5}
              ]
            },
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Rain of Fire", "level": 20},
                {"name": "Hellfire", "level": 30}
              ]
            },
            {
              "label": "Look after your demon",
              "steps": [
                {"name": "Health Funnel", "level": 12},
                {"name": "Soul Link", "talent": "soul-link"},
                {"name": "Fel Domination", "talent": "fel-domination", "note": "if it dies"}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 9, "text": "Your Imp cannot hold enemies, so start from full range."},
            {"from": 10, "to": 60, "text": "Let the Voidwalker hold the enemy before you cast hard."},
            {
              "from": 40,
              "to": 60,
              "text": "Demonic Pact keeps your sacrifice bonus with a different demon out."
            }
          ],
          "stats": "Spell Power → Stamina → Spell Hit → Intellect"
        },
        {
          "name": "Destruction",
          "role": "Ranged damage",
          "builds": ["destruction"],
          "trees": ["destruction"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Send your demon", "level": 1},
                {"name": "Immolate", "level": 1}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Corruption", "level": 4, "untilTalent": "conflagrate"},
                {"name": "Conflagrate", "talent": "conflagrate", "note": "uses up Immolate"},
                {"name": "Incinerate", "talent": "incinerate"},
                {"name": "Shadow Bolt", "level": 1},
                {"name": "Wand to finish", "level": 5}
              ]
            },
            {"label": "Finish", "steps": [{"name": "Shadowburn", "talent": "shadowburn"}]},
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Bane of Havoc", "talent": "bane-of-havoc"},
                {"name": "Rain of Fire", "level": 20}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 60, "text": "Immolate goes on first."},
            {"from": 6, "to": 60, "text": "Use Life Tap for Mana when your health is high."},
            {"from": 20, "to": 60, "text": "Shadowburn can return its Soul Shard if the enemy dies."}
          ],
          "stats": "Spell Power → Spell Hit → Critical strike → Intellect"
        }
      ],
      "classQuests": {
        "10": "Voidwalker: ask a warlock trainer in your capital city.",
        "20": "Succubus: ask a warlock trainer in your capital city.",
        "30": "Felhunter: Tome of the Cabal, from Strahad Farsan.",
        "40": "Felsteed, your class mount: from Strahad Farsan."
      },
      "macros": [
        {
          "name": "Send or recall your demon",
          "level": 1,
          "why": "Sends your demon at your target. Hold Shift to call it back.",
          "text": "/petfollow [mod:shift]\n/petattack [nomod:shift,harm,nodead]"
        },
        {
          "name": "Wand without stopping",
          "level": 5,
          "why": "Starts your wand. Pressing it again never turns it off, so you can tap it freely. Needs a wand.",
          "text": "#showtooltip Shoot\n/cast !Shoot"
        },
        {
          "name": "Fear under your mouse",
          "level": 8,
          "why": "Fears the enemy you point at, or your target.",
          "text": "#showtooltip\n/cast [@mouseover,harm,nodead][harm,nodead] Fear"
        },
        {
          "name": "Damage over time in order",
          "level": 10,
          "why": "Each press casts the next one and sends your demon in. Starts over on a new target or after 10 seconds.",
          "text": "#showtooltip\n/petattack\n/castsequence reset=target/10 Corruption, Bane of Agony, Immolate"
        },
        {
          "name": "Shadowburn finisher",
          "level": 20,
          "talent": "Shadowburn",
          "why": "Stops your cast to finish a dying enemy.",
          "text": "#showtooltip\n/stopcasting\n/cast Shadowburn"
        },
        {
          "name": "Death Coil panic button",
          "level": 42,
          "why": "Stops your cast and uses Death Coil on the enemy you point at, or your target.",
          "text": "#showtooltip\n/stopcasting\n/cast [@mouseover,harm,nodead][harm,nodead] Death Coil"
        }
      ]
    },
    "warrior": {
      "name": "Warrior",
      "color": "#C69B6D",
      "resource": "Rage",
      "trees": [
        {
          "id": "arms",
          "name": "Arms",
          "talents": [
            {"id": "improved-heroic-strike", "name": "Improved Heroic Strike", "tier": 0, "col": 1, "max": 3, "desc": "Heroic Strike costs 1/2/3 less Rage."},
            {"id": "deflection", "name": "Deflection", "tier": 0, "col": 2, "max": 5, "desc": "+1/2/3/4/5% chance to parry."},
            {"id": "improved-rend", "name": "Improved Rend", "tier": 0, "col": 3, "max": 3, "desc": "Rend bleeds for 12/23/35% more."},
            {"id": "improved-charge", "name": "Improved Charge", "tier": 1, "col": 1, "max": 2, "desc": "Charge gives 3/6 more Rage."},
            {"id": "improved-tactical-mastery", "name": "Improved Tactical Mastery", "tier": 1, "col": 2, "max": 3, "desc": "Keep up to 5/10/15 more Rage when changing stance."},
            {"id": "improved-overpower", "name": "Improved Overpower", "tier": 1, "col": 4, "max": 2, "desc": "+25/50% critical strike chance with Overpower."},
            {"id": "anger-management", "name": "Anger Management", "tier": 2, "col": 2, "max": 1, "req": "improved-tactical-mastery", "desc": "Gain 1 Rage every 3 sec in combat and lose Rage 30% slower outside it."},
            {"id": "deep-wounds", "name": "Deep Wounds", "tier": 2, "col": 3, "max": 3, "req": "improved-rend", "desc": "Your crits make the target bleed for 20/40/60% of your weapon damage over 12 sec."},
            {"id": "spearing-strike", "name": "Spearing Strike", "tier": 3, "col": 1, "max": 1, "desc": "New attack: 75% weapon damage and 15 Rage. Hits giants, dragonkin, mounted and shielded targets twice as hard."},
            {"id": "two-handed-weapon-specialization", "name": "Two-Handed Weapon Specialization", "tier": 3, "col": 2, "max": 3, "desc": "+2/4/6% damage with two-handed weapons."},
            {"id": "impale", "name": "Impale", "tier": 3, "col": 3, "max": 2, "req": "deep-wounds", "desc": "Ability crits deal 10/20% more bonus damage."},
            {"id": "bloodthrill", "name": "Bloodthrill", "tier": 4, "col": 1, "max": 2, "desc": "Main-hand hits on targets with your Rend have a 10/20% chance to enable Overpower."},
            {"id": "sweeping-strikes", "name": "Sweeping Strikes", "tier": 4, "col": 2, "max": 1, "desc": "Your next 5 melee attacks also hit a second nearby enemy."},
            {"id": "weaponmaster", "name": "Weaponmaster", "tier": 4, "col": 3, "max": 5, "desc": "Bonus by weapon. Axe or polearm: +1/2/3/4/5% crit. Mace or staff: ignore 3/6/9/12/15% armor. Sword: 1/2/3/4/5% chance of an extra attack."},
            {"id": "improved-slam", "name": "Improved Slam", "tier": 5, "col": 1, "max": 2, "desc": "Slam cools down 2.5/5 sec sooner, casts 0.25/0.5 sec faster and no longer delays your swings."},
            {"id": "improved-hamstring", "name": "Improved Hamstring", "tier": 5, "col": 3, "max": 3, "desc": "Hamstring has a 5/10/15% chance to root the target for 5 sec."},
            {"id": "mortal-strike", "name": "Mortal Strike", "tier": 6, "col": 2, "max": 1, "req": "sweeping-strikes", "desc": "New attack: 150% weapon damage plus a bonus, and halves healing on the target for 10 sec."}
          ]
        },
        {
          "id": "fury",
          "name": "Fury",
          "talents": [
            {"id": "booming-voice", "name": "Booming Voice", "tier": 0, "col": 2, "max": 5, "desc": "Shouts reach 10/20/30/40/50% farther and cost 5/10/15/20/25% less Rage."},
            {"id": "cruelty", "name": "Cruelty", "tier": 0, "col": 3, "max": 5, "desc": "+1/2/3/4/5% melee critical strike chance."},
            {"id": "lingering-rage", "name": "Lingering Rage", "tier": 1, "col": 2, "max": 5, "desc": "Rage starts to decay 2/4/6/8/10 sec later after combat."},
            {"id": "unbridled-wrath", "name": "Unbridled Wrath", "tier": 1, "col": 3, "max": 5, "desc": "Weapon hits have a 12/24/36/48/60% chance to give 1 extra Rage."},
            {"id": "furious-precision", "name": "Furious Precision", "tier": 2, "col": 1, "max": 3, "desc": "+4/7/10% chance to hit with your off hand."},
            {"id": "piercing-howl", "name": "Piercing Howl", "tier": 2, "col": 2, "max": 1, "desc": "Shout that dazes nearby enemies, halving their speed for 6 sec."},
            {"id": "blood-craze", "name": "Blood Craze", "tier": 2, "col": 3, "max": 3, "desc": "Heal 1/2/3% of your health over 6 sec after taking a crit or a very big hit."},
            {"id": "enrage", "name": "Enrage", "tier": 2, "col": 4, "max": 5, "desc": "Being hit can raise your Physical damage by 2/4/6/8/10% for 12 sec, and being crit always raises it by 5/10/15/20/25%."},
            {"id": "dual-wield-specialization", "name": "Dual Wield Specialization", "tier": 3, "col": 1, "max": 5, "desc": "Off-hand weapon deals 5/10/15/20/25% more damage and gives 10/20/30/40/50% more Rage."},
            {"id": "reckless-swings", "name": "Reckless Swings", "tier": 3, "col": 2, "max": 1, "desc": "Your next 4 melee attacks each give 5 extra Rage."},
            {"id": "improved-execute", "name": "Improved Execute", "tier": 3, "col": 4, "max": 2, "desc": "Execute costs 3/5 less Rage."},
            {"id": "improved-berserker-rage", "name": "Improved Berserker Rage", "tier": 4, "col": 1, "max": 2, "desc": "Berserker Rage gives 5/10 Rage and has a 50/100% chance to break slows and roots."},
            {"id": "death-wish", "name": "Death Wish", "tier": 4, "col": 2, "max": 1, "desc": "For 30 sec: +20% Physical damage and immune to Fear, but you take 5% more damage."},
            {"id": "gore-drinker", "name": "Gore Drinker", "tier": 4, "col": 3, "max": 2, "req": "blood-craze", "desc": "After using most Fury cooldowns, your next 3 melee attacks heal you, up to 1% of maximum health each at rank 2."},
            {"id": "improved-intercept", "name": "Improved Intercept", "tier": 4, "col": 4, "max": 2, "desc": "Intercept cools down 5/10 sec sooner."},
            {"id": "improved-whirlwind", "name": "Improved Whirlwind", "tier": 5, "col": 1, "max": 2, "desc": "Whirlwind cools down 1/2 sec sooner and hits the closest enemy 15/30% harder."},
            {"id": "flurry", "name": "Flurry", "tier": 5, "col": 3, "max": 3, "desc": "+10/20/30% attack speed for 3 swings after a melee crit."},
            {"id": "bloodthirst", "name": "Bloodthirst", "tier": 6, "col": 2, "max": 1, "req": "death-wish", "desc": "New attack based on 45% of your Attack Power, plus 10% movement speed for 10 sec."}
          ]
        },
        {
          "id": "protection",
          "name": "Protection",
          "talents": [
            {"id": "improved-bloodrage", "name": "Improved Bloodrage", "tier": 0, "col": 1, "max": 2, "desc": "Bloodrage gives 25/50% more Rage."},
            {"id": "shield-specialization", "name": "Shield Specialization", "tier": 0, "col": 2, "max": 5, "desc": "+1/2/3/4/5% block chance, and blocks have a 20/40/60/80/100% chance to give 5 Rage."},
            {"id": "iron-will", "name": "Iron Will", "tier": 0, "col": 3, "max": 3, "desc": "Stuns and Fears on you are 5/10/15% shorter."},
            {"id": "anticipation", "name": "Anticipation", "tier": 1, "col": 1, "max": 5, "desc": "+4/8/12/16/20 Defense skill."},
            {"id": "improved-revenge", "name": "Improved Revenge", "tier": 1, "col": 3, "max": 3, "desc": "Revenge deals 20/40/60% more damage."},
            {"id": "improved-thunder-clap", "name": "Improved Thunder Clap", "tier": 1, "col": 4, "max": 3, "desc": "Thunder Clap costs 2/4/6 less Rage."},
            {"id": "last-stand", "name": "Last Stand", "tier": 2, "col": 1, "max": 1, "desc": "Gain 30% of your maximum health for 20 sec."},
            {"id": "master-of-defense", "name": "Master of Defense", "tier": 2, "col": 2, "max": 2, "req": "shield-specialization", "desc": "Dodging or parrying with a shield has a 50/100% chance to give 5 Rage."},
            {"id": "improved-disarm", "name": "Improved Disarm", "tier": 2, "col": 3, "max": 3, "desc": "Disarm cools down 7/13/20 sec sooner."},
            {"id": "defiance", "name": "Defiance", "tier": 2, "col": 4, "max": 3, "desc": "+7/13/20% threat in Defensive Stance with a shield."},
            {"id": "improved-sunder-armor", "name": "Improved Sunder Armor", "tier": 3, "col": 1, "max": 3, "desc": "Sunder Armor costs 1/2/3 less Rage."},
            {"id": "vanguard", "name": "Vanguard", "tier": 3, "col": 2, "max": 1, "desc": "Charge can be used in Defensive Stance."},
            {"id": "improved-shield-bash", "name": "Improved Shield Bash", "tier": 3, "col": 3, "max": 2, "desc": "Shield Bash has a 50/100% chance to silence for 3 sec."},
            {"id": "improved-shield-wall", "name": "Improved Shield Wall", "tier": 4, "col": 1, "max": 2, "desc": "Shield Wall cools down 5.5/11 min sooner."},
            {"id": "concussion-blow", "name": "Concussion Blow", "tier": 4, "col": 2, "max": 1, "desc": "Stuns the target for 5 sec."},
            {"id": "focused-rage", "name": "Focused Rage", "tier": 4, "col": 3, "max": 3, "desc": "Offensive abilities cost 1/2/3 less Rage."},
            {"id": "bastion", "name": "Bastion", "tier": 5, "col": 3, "max": 5, "desc": "+2/4/6/8/10% Physical damage with a shield."},
            {"id": "shield-slam", "name": "Shield Slam", "tier": 6, "col": 2, "max": 1, "req": "concussion-blow", "desc": "Shield attack that scales with Block Value, causes very high threat and can dispel a magic effect."}
          ]
        }
      ],
      "builds": [
        {
          "id": "protection",
          "name": "Protection",
          "steps": [["shield-specialization", 5], ["improved-revenge", 3], ["improved-thunder-clap", 2], ["last-stand", 1], ["master-of-defense", 2], ["improved-thunder-clap", 1], ["anticipation", 1], ["vanguard", 1], ["anticipation", 4], ["concussion-blow", 1], ["focused-rage", 3], ["improved-bloodrage", 1], ["bastion", 5], ["shield-slam", 1], ["defiance", 3], ["improved-sunder-armor", 3], ["improved-bloodrage", 1], ["improved-shield-wall", 2], ["improved-shield-bash", 2], ["deflection", 5], ["cruelty", 4]]
        },
        {
          "id": "arms",
          "name": "Arms",
          "steps": [["improved-rend", 3], ["deflection", 2], ["improved-tactical-mastery", 3], ["improved-overpower", 2], ["anger-management", 1], ["deep-wounds", 3], ["improved-charge", 1], ["spearing-strike", 1], ["two-handed-weapon-specialization", 3], ["improved-charge", 1], ["sweeping-strikes", 1], ["bloodthrill", 2], ["weaponmaster", 5], ["improved-slam", 2], ["mortal-strike", 1], ["impale", 2], ["deflection", 3], ["improved-heroic-strike", 3], ["cruelty", 5], ["unbridled-wrath", 5], ["booming-voice", 2]]
        },
        {
          "id": "fury",
          "name": "Fury",
          "steps": [["cruelty", 5], ["unbridled-wrath", 5], ["piercing-howl", 1], ["blood-craze", 3], ["enrage", 1], ["reckless-swings", 1], ["dual-wield-specialization", 4], ["death-wish", 1], ["gore-drinker", 2], ["furious-precision", 2], ["flurry", 3], ["improved-whirlwind", 2], ["bloodthirst", 1], ["enrage", 4], ["dual-wield-specialization", 1], ["furious-precision", 1], ["improved-berserker-rage", 2], ["improved-execute", 2], ["lingering-rage", 5], ["booming-voice", 5]]
        }
      ],
      "training": {
        "4": ["Charge", "Rend"],
        "6": ["Thunder Clap"],
        "8": ["Hamstring", "Heroic Strike 2"],
        "10": ["Bloodrage", "Defensive Stance", "Sunder Armor", "Taunt", "Rend 2"],
        "12": ["Overpower", "Shield Bash", "Battle Shout 2"],
        "14": ["Demoralizing Shout", "Revenge", "Tactical Mastery"],
        "16": ["Mocking Blow", "Shield Block", "Heroic Strike 3"],
        "18": ["Disarm", "Thunder Clap 2"],
        "20": ["Cleave", "Retaliation", "Slam", "Victory Rush", "Rend 3"],
        "22": ["Intimidating Shout", "Battle Shout 3", "Sunder Armor 2"],
        "24": ["Execute", "Demoralizing Shout 2", "Heroic Strike 4", "Revenge 2"],
        "26": ["Challenging Shout", "Charge 2", "Mocking Blow 2"],
        "28": ["Shield Wall", "Overpower 2", "Thunder Clap 3"],
        "30": ["Berserker Rage", "Berserker Stance", "Intercept", "Cleave 2", "Rend 4", "Slam 2"],
        "32": ["Battle Shout 4", "Execute 2", "Hamstring 2", "Heroic Strike 5", "Shield Bash 2"],
        "34": ["Demoralizing Shout 3", "Revenge 3", "Sunder Armor 3"],
        "36": ["Whirlwind", "Mocking Blow 3"],
        "38": ["Pummel", "Slam 3", "Thunder Clap 4"],
        "40": ["Cleave 3", "Execute 3", "Heroic Strike 6", "Rend 5"],
        "42": ["Battle Shout 5", "Intercept 2"],
        "44": ["Demoralizing Shout 4", "Overpower 3", "Revenge 4"],
        "46": ["Charge 3", "Mocking Blow 4", "Slam 4", "Sunder Armor 4"],
        "48": ["Bloodthirst 2", "Execute 4", "Heroic Strike 7", "Mortal Strike 2", "Shield Slam 2", "Thunder Clap 5"],
        "50": ["Recklessness", "Cleave 4", "Rend 6"],
        "52": ["Battle Shout 6", "Intercept 3", "Shield Bash 3"],
        "54": ["Bloodthirst 3", "Demoralizing Shout 5", "Hamstring 3", "Mortal Strike 3", "Revenge 5", "Shield Slam 3", "Slam 5"],
        "56": ["Execute 5", "Heroic Strike 8", "Mocking Blow 5"],
        "58": ["Pummel 2", "Sunder Armor 5", "Thunder Clap 6"],
        "60": ["Battle Shout 7", "Bloodthirst 4", "Cleave 5", "Heroic Strike 9", "Mortal Strike 4", "Overpower 4", "Rend 7", "Revenge 6", "Shield Slam 4"]
      },
      "talentSpells": {"Mortal Strike": "mortal-strike", "Bloodthirst": "bloodthirst", "Shield Slam": "shield-slam"},
      "rotations": [
        {
          "name": "Arms",
          "role": "Melee damage",
          "builds": ["arms"],
          "trees": ["arms"],
          "rows": [
            {"label": "Start", "steps": [{"name": "Battle Shout", "level": 1}, {"name": "Charge", "level": 4}]},
            {
              "label": "Fight",
              "steps": [
                {"name": "Auto attack", "level": 1},
                {"name": "Rend", "level": 4},
                {"name": "Mortal Strike", "talent": "mortal-strike"},
                {"name": "Overpower", "level": 12},
                {"name": "Spearing Strike", "talent": "spearing-strike"},
                {"name": "Slam", "level": 20},
                {"name": "Heroic Strike", "level": 1, "note": "extra Rage"}
              ]
            },
            {"label": "Finish", "steps": [{"name": "Execute", "level": 24, "note": "under 20% health"}]},
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Thunder Clap", "level": 6},
                {"name": "Sweeping Strikes", "talent": "sweeping-strikes"},
                {"name": "Cleave", "level": 20},
                {"name": "Demoralizing Shout", "level": 14}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 3, "text": "Save Rage for Heroic Strike."},
            {"from": 4, "to": 60, "text": "Start every fight with Charge for free Rage."},
            {"from": 20, "to": 60, "text": "Use Victory Rush after a kill if you have it ready."}
          ],
          "stats": "Strength → Hit → Critical strike → Stamina"
        },
        {
          "name": "Fury",
          "role": "Melee damage",
          "builds": ["fury"],
          "trees": ["fury"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Battle Shout", "level": 1},
                {"name": "Charge", "level": 4},
                {"name": "Bloodrage", "level": 10}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Auto attack", "level": 1},
                {"name": "Rend", "level": 4, "untilTalent": "bloodthirst"},
                {"name": "Bloodthirst", "talent": "bloodthirst"},
                {"name": "Whirlwind", "level": 36, "note": "Berserker Stance"},
                {"name": "Slam", "level": 20, "untilTalent": "bloodthirst"},
                {"name": "Heroic Strike", "level": 1, "note": "extra Rage"}
              ]
            },
            {"label": "Finish", "steps": [{"name": "Execute", "level": 24, "note": "under 20% health"}]},
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Cleave", "level": 20},
                {"name": "Whirlwind", "level": 36}
              ]
            },
            {
              "label": "Burst",
              "steps": [
                {"name": "Death Wish", "talent": "death-wish"},
                {"name": "Reckless Swings", "talent": "reckless-swings"},
                {"name": "Recklessness", "level": 50}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 3, "text": "Save Rage for Heroic Strike."},
            {"from": 4, "to": 60, "text": "Start every fight with Charge for free Rage."},
            {"from": 30, "to": 60, "text": "Whirlwind needs Berserker Stance."}
          ],
          "stats": "Hit → Strength → Critical strike → Agility"
        },
        {
          "name": "Protection",
          "role": "Tank",
          "builds": ["protection"],
          "trees": ["protection"],
          "rows": [
            {
              "label": "Start",
              "steps": [
                {"name": "Battle Shout", "level": 1},
                {"name": "Charge", "level": 4},
                {"name": "Defensive Stance", "level": 10},
                {"name": "Bloodrage", "level": 10}
              ]
            },
            {
              "label": "Fight",
              "steps": [
                {"name": "Auto attack", "level": 1},
                {"name": "Shield Slam", "talent": "shield-slam"},
                {"name": "Shield Block", "level": 16},
                {"name": "Revenge", "level": 14, "note": "after a block"},
                {"name": "Sunder Armor", "level": 10},
                {"name": "Heroic Strike", "level": 1, "note": "extra Rage"}
              ]
            },
            {
              "label": "Two or more enemies",
              "steps": [
                {"name": "Thunder Clap", "level": 6},
                {"name": "Demoralizing Shout", "level": 14},
                {"name": "Cleave", "level": 20}
              ]
            },
            {
              "label": "In trouble",
              "steps": [
                {"name": "Concussion Blow", "talent": "concussion-blow"},
                {"name": "Last Stand", "talent": "last-stand"},
                {"name": "Shield Wall", "level": 28}
              ]
            }
          ],
          "tips": [
            {"from": 1, "to": 9, "text": "You have no Defensive Stance yet, so play it like Arms."},
            {"from": 10, "to": 60, "text": "Taunt anything that turns on your group."},
            {"from": 16, "to": 60, "text": "Shield Block sets up Revenge."}
          ],
          "stats": "Stamina & Armor → Defense → Block → Strength"
        }
      ],
      "classQuests": {
        "10": "Defensive Stance: ask a warrior trainer to start the quest.",
        "30": "Berserker Stance: The Affray, from Klannoc Macleod on Fray Island, off Ratchet."
      },
      "macros": [
        {
          "name": "Taunt under your mouse",
          "level": 10,
          "why": "Taunts the enemy you point at without losing your target. Switches to Defensive Stance first if needed.",
          "text": "#showtooltip Taunt\n/cast [nostance:2] Defensive Stance; [@mouseover,harm,nodead][harm,nodead] Taunt"
        },
        {
          "name": "Overpower from any stance",
          "level": 12,
          "why": "Switches to Battle Stance if needed. Press again to use Overpower.",
          "text": "#showtooltip Overpower\n/startattack\n/cast [stance:1] Overpower; Battle Stance"
        },
        {
          "name": "Attack with Heroic Strike or Cleave",
          "level": 20,
          "why": "Keeps you swinging. Hold Shift for Cleave when there are two enemies.",
          "text": "#showtooltip\n/startattack\n/cast [mod:shift] Cleave; Heroic Strike"
        },
        {
          "name": "Shield Wall panic button",
          "level": 28,
          "why": "Goes to Defensive Stance if needed. Press again for Shield Wall. Needs a shield.",
          "text": "#showtooltip Shield Wall\n/cast [nostance:2] Defensive Stance; Shield Wall"
        },
        {
          "name": "Charge or Intercept",
          "level": 30,
          "why": "Intercept in Berserker Stance, Charge in Battle Stance. From Defensive Stance it changes stance first.",
          "text": "#showtooltip\n/startattack\n/cast [stance:3] Intercept; [stance:1] Charge; Battle Stance"
        },
        {
          "name": "Interrupt a cast",
          "level": 38,
          "why": "Pummel in Berserker Stance, or Shield Bash with a shield on. Otherwise it switches to Berserker Stance.",
          "text": "#showtooltip\n/cast [stance:3] Pummel; [equipped:Shields] Shield Bash; Berserker Stance"
        }
      ]
    }
  },
  "races": {
    "human": {
      "name": "Human",
      "faction": "alliance",
      "classes": ["hunter", "mage", "paladin", "priest", "rogue", "warlock", "warrior"],
      "startZone": {"label": "Elwynn Forest (Lv 1–12)", "note": "Northshire, then Goldshire"},
      "racials": [
        {"name": "Will to Survive", "kind": "Active, 3 min cooldown", "desc": "Removes all Stun effects."},
        {
          "name": "Perception",
          "kind": "Active, 3 min cooldown",
          "desc": "Greatly improves stealth detection for 20 sec."
        },
        {
          "name": "Ruthless",
          "kind": "Passive",
          "desc": "+1% critical strike chance with spells and attacks."
        },
        {"name": "The Human Spirit", "kind": "Passive", "desc": "+10% Spirit."}
      ]
    },
    "dwarf": {
      "name": "Dwarf",
      "faction": "alliance",
      "classes": ["hunter", "paladin", "priest", "rogue", "shaman", "warrior"],
      "startZone": {"label": "Dun Morogh (Lv 1–12)", "note": "Coldridge Valley, then Kharanos"},
      "racials": [
        {
          "name": "Stoneform",
          "kind": "Active, 3 min cooldown",
          "desc": "For 8 sec: immune to Bleed, Poison and Disease, and 10% less Physical damage taken."
        },
        {
          "name": "Find Treasure",
          "kind": "Active",
          "desc": "Shows nearby treasure on the minimap, and chests can hold extra items."
        },
        {
          "name": "Artisan's Precision",
          "kind": "Passive",
          "desc": "+1% chance to hit with spells and attacks."
        },
        {"name": "Big Game Hunter", "kind": "Passive", "desc": "+5% damage to Beasts."}
      ]
    },
    "night-elf": {
      "name": "Night Elf",
      "faction": "alliance",
      "classes": ["druid", "hunter", "priest", "rogue", "warrior"],
      "startZone": {"label": "Teldrassil (Lv 1–12)", "note": "Shadowglen, then Dolanaar"},
      "racials": [
        {
          "name": "Elune's Light",
          "kind": "Active, 3 min cooldown",
          "desc": "+10% critical strike chance for 15 sec."
        },
        {
          "name": "Shadowmeld",
          "kind": "Active, 10 sec cooldown, 2 min in combat",
          "desc": "Hides you until you move or cancel it."
        },
        {"name": "Quickness", "kind": "Passive", "desc": "+1% dodge and +2% movement speed."},
        {"name": "Wisp Spirit", "kind": "Passive", "desc": "Move 75% faster as a ghost."}
      ],
      "classQuests": {
        "druid": {
          "10": "Bear Form and Teleport: Moonglade: ask a druid trainer for Heeding the Call, which leads to Darnassus and Moonglade.",
          "20": "Cat Form: starts in Darnassus, then continues in Moonglade."
        }
      },
      "secondZone": {"label": "Darkshore (Lv 10–18)", "note": "Auberdine hub"}
    },
    "gnome": {
      "name": "Gnome",
      "faction": "alliance",
      "classes": ["mage", "priest", "rogue", "warlock", "warrior"],
      "startZone": {"label": "Dun Morogh (Lv 1–12)", "note": "Coldridge Valley, then Kharanos"},
      "racials": [
        {
          "name": "Eureka!",
          "kind": "Active, 2 min cooldown",
          "desc": "For 8 sec, direct damage abilities cost 10% less and hit 10% harder."
        },
        {
          "name": "Escape Artist",
          "kind": "Active, 2 min cooldown",
          "desc": "Breaks slows and roots and blocks them for 3 sec."
        },
        {"name": "Expansive Mind", "kind": "Passive", "desc": "+5% maximum Mana, Rage or Energy."},
        {
          "name": "Engineering Specialization",
          "kind": "Passive",
          "desc": "Engineering gadgets backfire 20% less often."
        }
      ]
    },
    "skyborne-alliance": {
      "name": "Skyborne (High Order)",
      "faction": "alliance",
      "classes": ["druid", "hunter", "mage", "rogue", "warrior"],
      "startZone": {
        "label": "Zephras Isle (Lv 1–12)",
        "note": "Start in Thendal Village, then take the portal through Dalaran to Stormwind"
      },
      "racials": [
        {
          "name": "Read Leyline",
          "kind": "Active, 2 min cooldown",
          "desc": "+50% health and Mana regeneration for 15 sec. Used near a leyline, the bonus doubles for an hour."
        },
        {
          "name": "Walk on Air",
          "kind": "Active, 90 sec cooldown",
          "desc": "Glide down from heights for 10 sec."
        },
        {"name": "Wind Blessed", "kind": "Passive", "desc": "+2% melee, ranged and spell haste."},
        {"name": "Elemental Insight", "kind": "Passive", "desc": "+5% damage to Elementals."}
      ],
      "classQuests": {
        "druid": {
          "10": "Bear Form: The Great Ursera Spirit, from Lotheluum Starbreeze in Valanaar on Zephras Isle. Teleport: Moonglade: the quest Moonglade, which starts in Stormwind.",
          "20": "Cat Form: the whole quest is in Moonglade."
        }
      }
    },
    "orc": {
      "name": "Orc",
      "faction": "horde",
      "classes": ["hunter", "mage", "rogue", "shaman", "warlock", "warrior"],
      "startZone": {"label": "Durotar (Lv 1–12)", "note": "Valley of Trials, then Razor Hill"},
      "racials": [
        {
          "name": "Blood Fury",
          "kind": "Active, 2 min cooldown",
          "desc": "+10% Attack Power and Spell Power for 15 sec."
        },
        {
          "name": "Shatter Curse",
          "kind": "Active, 3 min cooldown",
          "desc": "Removes Curses and Banes and cuts magic damage taken by 5% for 8 sec."
        },
        {"name": "Command", "kind": "Passive", "desc": "Hunter and Warlock pets deal 5% more damage."},
        {"name": "Hardiness", "kind": "Passive", "desc": "Stuns on you are 20% shorter."}
      ]
    },
    "undead": {
      "name": "Undead",
      "faction": "horde",
      "classes": ["mage", "paladin", "priest", "rogue", "warlock", "warrior"],
      "startZone": {"label": "Tirisfal Glades (Lv 1–12)", "note": "Deathknell, then Brill"},
      "racials": [
        {
          "name": "Will of the Forsaken",
          "kind": "Active, 2 min cooldown",
          "desc": "Breaks Charm, Fear and Sleep effects."
        },
        {
          "name": "Cannibalize",
          "kind": "Active, 2 min cooldown",
          "desc": "Eat a Humanoid or Undead corpse to restore health and Mana over 10 sec."
        },
        {
          "name": "Touch of the Grave",
          "kind": "Passive",
          "desc": "Attacks and spells can drain up to 5% of your maximum health from the target, once every 15 sec."
        },
        {"name": "Underwater Breathing", "kind": "Passive", "desc": "Hold your breath much longer."}
      ]
    },
    "tauren": {
      "name": "Tauren",
      "faction": "horde",
      "classes": ["druid", "hunter", "shaman", "warrior"],
      "startZone": {"label": "Mulgore (Lv 1–12)", "note": "Camp Narache, then Bloodhoof Village"},
      "racials": [
        {
          "name": "War Stomp",
          "kind": "Active, 90 sec cooldown",
          "desc": "Stuns up to 5 enemies within 8 yards for 2 sec. Works in druid forms."
        },
        {
          "name": "Cultivation",
          "kind": "Active, 15 min cooldown",
          "desc": "Grows a copy of a nearby herb that anyone can pick, even without Herbalism."
        },
        {
          "name": "Plainsrunning",
          "kind": "Passive",
          "desc": "Run speed builds by 2% at a time while you keep moving, up to 60%. Stopping or taking damage lowers it."
        },
        {"name": "Endurance", "kind": "Passive", "desc": "Increases total health by 5%."}
      ],
      "classQuests": {
        "druid": {
          "10": "Bear Form and Teleport: Moonglade: ask a druid trainer for Heeding the Call, which leads to Thunder Bluff and Moonglade.",
          "20": "Cat Form: starts in Thunder Bluff, then continues in Moonglade."
        }
      }
    },
    "troll": {
      "name": "Troll",
      "faction": "horde",
      "classes": ["hunter", "mage", "priest", "rogue", "shaman", "warlock", "warrior"],
      "startZone": {"label": "Durotar (Lv 1–12)", "note": "Valley of Trials, then Razor Hill"},
      "racials": [
        {
          "name": "Berserking",
          "kind": "Active, 3 min cooldown",
          "desc": "+10% attack and casting speed for 15 sec."
        },
        {
          "name": "Rapid Regeneration",
          "kind": "Active, 3 min cooldown",
          "desc": "Restores half your health over 6 sec unless you move, act or take damage."
        },
        {
          "name": "Regeneration",
          "kind": "Passive",
          "desc": "+20% health regeneration, and 20% of it continues in combat."
        },
        {"name": "Beast Slaying", "kind": "Passive", "desc": "+5% damage to Beasts."}
      ]
    },
    "skyborne": {
      "name": "Skyborne (Windshaper)",
      "faction": "horde",
      "classes": ["druid", "hunter", "rogue", "shaman", "warrior"],
      "startZone": {
        "label": "Zephras Isle (Lv 1–12)",
        "note": "Start in Thendal Village, then take the skyship to Mulgore"
      },
      "racials": [
        {
          "name": "Skysight",
          "kind": "Active",
          "desc": "Increases movement speed by 15%. Used near an elemental convergence, the bonus doubles for an hour."
        },
        {
          "name": "Walk on Air",
          "kind": "Active, 90 sec cooldown",
          "desc": "Glide down from heights for 10 sec. Works in druid forms."
        },
        {
          "name": "Wind Blessed",
          "kind": "Passive",
          "desc": "Increases melee, ranged and spell haste by 2%."
        },
        {
          "name": "Elemental Insight",
          "kind": "Passive",
          "desc": "Increases damage against Elementals by 5%."
        }
      ],
      "classQuests": {
        "druid": {
          "10": "Bear Form: The Great Ursera Spirit, from Lotheluum Starbreeze in Valanaar on Zephras Isle. Teleport: Moonglade: the quest Moonglade, from Turak Runetotem in Thunder Bluff.",
          "20": "Cat Form: the whole quest is in Moonglade."
        }
      }
    }
  },
  "generalMacros": [
    {
      "name": "Attack the nearest enemy",
      "level": 1,
      "why": "Picks the closest enemy if you have no living target, then starts attacking.",
      "text": "/targetenemy [noharm][dead]\n/startattack"
    },
    {
      "name": "Help your tank",
      "level": 1,
      "why": "Targets whatever your friend is fighting. Point at them or target them first.",
      "text": "/assist [@mouseover,help,nodead][help,nodead]\n/startattack"
    },
    {
      "name": "Set your focus",
      "level": 1,
      "why": "Remembers one enemy so the focus macros can hit it while you fight another. Hold Shift to clear it.",
      "text": "/clearfocus [mod:shift]\n/stopmacro [mod:shift]\n/focus [@mouseover,exists][]"
    },
    {
      "name": "Use both trinkets",
      "level": 1,
      "why": "Uses your top trinket, then the bottom one if it is ready.",
      "text": "#showtooltip 13\n/use 13\n/use 14"
    }
  ],
  "routes": {
    "horde": [
      {
        "id": "mulgore-durotar",
        "label": "Mulgore / Durotar (Lv 1–12)",
        "note": "Starting zone hubs (Bloodhoof Village / Razor Hill) & Druid Bear Form quest at Lv 10"
      },
      {
        "id": "barrens-early",
        "label": "The Barrens — North (Lv 12–20)",
        "note": "Crossroads hubs & Wailing Caverns prep"
      },
      {
        "id": "barrens-stonetalon",
        "label": "Southern Barrens & Stonetalon Mts (Lv 20–25)",
        "note": "Camp Taurajo, Sun Rock Retreat & high-density beast quests"
      },
      {
        "id": "ashenvale-hillsbrad",
        "label": "Ashenvale / Hillsbrad Foothills (Lv 24–28)",
        "note": "Splintertree Post, Tarren Mill & early PvP/group hubs"
      },
      {
        "id": "thousand-needles",
        "label": "Thousand Needles & Shimmering Flats (Lv 26–32)",
        "note": "Freewind Post & Mirage Raceway fast grind loops"
      },
      {
        "id": "stv-early",
        "label": "Stranglethorn Vale (Lv 30–35)",
        "note": "Grom'gol Base Camp & Nesingwary beast mastery quests"
      },
      {
        "id": "desolace",
        "label": "Desolace (Lv 33–38)",
        "note": "Shadowprey Village hub, Centaur clans & Kodo/Basilisk quests"
      },
      {
        "id": "arathi-badlands",
        "label": "Arathi Highlands / Badlands (Lv 37–42)",
        "note": "Hammerfall, Kargath quests & rock elementals for mount gold"
      },
      {
        "id": "stv-late",
        "label": "Stranglethorn Vale Part 2 (Lv 38–44)",
        "note": "Finish southern Grom'gol & Booty Bay chains"
      },
      {
        "id": "tanaris",
        "label": "Tanaris (Lv 44–50)",
        "note": "Gadgetzan hubs, Wastewander bandits & Zul'Farrak prep"
      },
      {
        "id": "ungoro",
        "label": "Un'Goro Crater (Lv 50–55)",
        "note": "Marshal's Refuge & high-XP dinosaur kill loops"
      },
      {
        "id": "felwood-winterspring",
        "label": "Felwood / Winterspring (Lv 53–58)",
        "note": "Bloodvenom Post, Timbermaw rep & Everlook quest hubs"
      },
      {
        "id": "wpl-epl",
        "label": "Western & Eastern Plaguelands (Lv 55–60)",
        "note": "Bulwark, Light's Hope Chapel & dungeon quest chains"
      }
    ],
    "alliance": [
      {"id": "start", "label": "", "note": ""},
      {
        "id": "second",
        "label": "Loch Modan (Lv 10–15)",
        "note": "Thelsamar, Stonewrought Dam & Farstrider Lodge"
      },
      {
        "id": "westfall",
        "label": "Westfall (Lv 15–20)",
        "note": "Sentinel Hill and the farms, then The Deadmines"
      },
      {"id": "redridge", "label": "Redridge Mountains (Lv 19–23)", "note": "Lakeshire hub"},
      {"id": "duskwood", "label": "Duskwood (Lv 23–27)", "note": "Darkshire hub"},
      {
        "id": "wetlands",
        "label": "Wetlands (Lv 26–31)",
        "note": "Menethil Harbor, Whelgar's Excavation & Dun Modr"
      },
      {"id": "hillsbrad", "label": "Hillsbrad Foothills / Alterac (Lv 30–33)", "note": "Southshore hub"},
      {
        "id": "a-stv",
        "label": "Stranglethorn Vale (Lv 32–37)",
        "note": "Rebel Camp, Nesingwary's Expedition & Booty Bay"
      },
      {"id": "a-arathi", "label": "Arathi Highlands (Lv 36–39)", "note": "Refuge Pointe & Faldir's Cove"},
      {"id": "a-desolace", "label": "Desolace (Lv 37–40)", "note": "Nijel's Point hub"},
      {
        "id": "riverglades",
        "label": "Riverglades / Shen'dralas (Lv 40–44)",
        "note": "New zones in Forever; Farholde Keep has the flight point"
      },
      {"id": "a-badlands", "label": "Badlands (Lv 41–44)", "note": "Small camps only, no Alliance town"},
      {
        "id": "a-tanaris",
        "label": "Tanaris / Feralas (Lv 44–48)",
        "note": "Gadgetzan & Feathermoon Stronghold"
      },
      {
        "id": "a-hinterlands",
        "label": "The Hinterlands / Searing Gorge (Lv 47–50)",
        "note": "Aerie Peak & Thorium Point"
      },
      {
        "id": "a-ungoro",
        "label": "Un'Goro Crater / Azshara (Lv 50–53)",
        "note": "Marshal's Refuge & Talrendis Point"
      },
      {
        "id": "a-felwood",
        "label": "Felwood / Burning Steppes (Lv 53–56)",
        "note": "Talonbranch Glade & Morgan's Vigil"
      },
      {
        "id": "a-plaguelands",
        "label": "Plaguelands / Winterspring (Lv 55–58)",
        "note": "Chillwind Camp, Light's Hope Chapel & Everlook"
      },
      {
        "id": "hyjal",
        "label": "Mount Hyjal / Silithus (Lv 57–60)",
        "note": "Tainted Foothills & Cenarion Hold"
      }
    ]
  },
  "moreZones": {
    "horde": [
      {"id": "more-zephras-isle", "label": "Zephras Isle (Lv 1–12)", "note": "Skyborne starting zone"},
      {
        "id": "more-durotar",
        "label": "Durotar (Lv 1–10)",
        "note": "Orc and Troll starting zone: Razor Hill"
      },
      {
        "id": "more-mulgore",
        "label": "Mulgore (Lv 1–10)",
        "note": "Tauren starting zone: Bloodhoof Village"
      },
      {
        "id": "more-tirisfal-glades",
        "label": "Tirisfal Glades (Lv 1–10)",
        "note": "Undead starting zone: Brill"
      },
      {
        "id": "more-silverpine-forest",
        "label": "Silverpine Forest (Lv 10–20)",
        "note": "The Sepulcher; Shadowfang Keep"
      },
      {
        "id": "more-redridge-mountains",
        "label": "Redridge Mountains (Lv 15–25)",
        "note": "No Horde town"
      },
      {"id": "more-duskwood", "label": "Duskwood (Lv 18–30)", "note": "No Horde town"},
      {"id": "more-wetlands", "label": "Wetlands (Lv 20–30)", "note": "No Horde town"},
      {
        "id": "more-alterac-mountains",
        "label": "Alterac Mountains (Lv 30–40)",
        "note": "No flight point; use Tarren Mill next door"
      },
      {"id": "more-swamp-of-sorrows", "label": "Swamp of Sorrows (Lv 35–45)", "note": "Stonard"},
      {
        "id": "more-dustwallow-marsh",
        "label": "Dustwallow Marsh (Lv 35–45)",
        "note": "Brackenwall Village"
      },
      {
        "id": "more-riverglades",
        "label": "Riverglades (Lv 35–45)",
        "note": "New in Forever: Rog'mar & Powderfuse Port"
      },
      {
        "id": "more-shendralas",
        "label": "Shen'dralas (Lv 38–45)",
        "note": "New in Forever: between Mulgore and Desolace"
      },
      {"id": "more-feralas", "label": "Feralas (Lv 40–50)", "note": "Camp Mojache"},
      {"id": "more-the-hinterlands", "label": "The Hinterlands (Lv 40–50)", "note": "Revantusk Village"},
      {"id": "more-searing-gorge", "label": "Searing Gorge (Lv 45–50)", "note": "Thorium Point"},
      {"id": "more-azshara", "label": "Azshara (Lv 45–55)", "note": "Valormok"},
      {
        "id": "more-blasted-lands",
        "label": "Blasted Lands (Lv 45–55)",
        "note": "No Horde flight point; use Stonard"
      },
      {"id": "more-burning-steppes", "label": "Burning Steppes (Lv 50–58)", "note": "Flame Crest"},
      {
        "id": "more-deadwind-pass",
        "label": "Deadwind Pass (Lv 55–60)",
        "note": "No flight point and few quests"
      },
      {"id": "more-moonglade", "label": "Moonglade (Lv 55–60)", "note": "Mostly druid quests"},
      {"id": "more-silithus", "label": "Silithus (Lv 55–60)", "note": "Cenarion Hold"},
      {
        "id": "more-mount-hyjal",
        "label": "Mount Hyjal (Lv 55–60)",
        "note": "New in Forever: Tainted Foothills"
      }
    ],
    "alliance": [
      {"id": "more-zephras-isle", "label": "Zephras Isle (Lv 1–12)", "note": "Skyborne starting zone"},
      {
        "id": "more-elwynn-forest",
        "label": "Elwynn Forest (Lv 1–10)",
        "note": "Human starting zone: Goldshire"
      },
      {
        "id": "more-dun-morogh",
        "label": "Dun Morogh (Lv 1–10)",
        "note": "Dwarf and Gnome starting zone: Kharanos"
      },
      {
        "id": "more-teldrassil",
        "label": "Teldrassil (Lv 1–10)",
        "note": "Night Elf starting zone: Dolanaar"
      },
      {"id": "more-darkshore", "label": "Darkshore (Lv 10–20)", "note": "Auberdine"},
      {"id": "more-loch-modan", "label": "Loch Modan (Lv 10–20)", "note": "Thelsamar"},
      {
        "id": "more-stonetalon-mountains",
        "label": "Stonetalon Mountains (Lv 15–27)",
        "note": "Stonetalon Peak"
      },
      {"id": "more-ashenvale", "label": "Ashenvale (Lv 18–30)", "note": "Astranaar"},
      {
        "id": "more-thousand-needles",
        "label": "Thousand Needles (Lv 25–35)",
        "note": "No Alliance flight point"
      },
      {
        "id": "more-swamp-of-sorrows",
        "label": "Swamp of Sorrows (Lv 35–45)",
        "note": "No Alliance flight point; use Nethergarde Keep"
      },
      {"id": "more-dustwallow-marsh", "label": "Dustwallow Marsh (Lv 35–45)", "note": "Theramore"},
      {"id": "more-blasted-lands", "label": "Blasted Lands (Lv 45–55)", "note": "Nethergarde Keep"},
      {
        "id": "more-deadwind-pass",
        "label": "Deadwind Pass (Lv 55–60)",
        "note": "No flight point and few quests"
      },
      {"id": "more-moonglade", "label": "Moonglade (Lv 55–60)", "note": "Mostly druid quests"}
    ]
  }
};
