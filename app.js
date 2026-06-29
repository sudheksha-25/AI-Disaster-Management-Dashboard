/**
 * DISASTERGPT: CORE CLIENT ENGINE AND SIMULATOR
 * Fully implements 11 disaster command structures, presets, tool behaviors, and live visualization.
 */

// ==========================================
// 1. DATA CONSTANTS: 11 DISASTERS REGISTRY
// ==========================================
const DISASTERS = {
    earthquake: {
        name: "Earthquake",
        theme: "earthquake",
        alertText: "ALERT: MULTIPLE TECTONIC SHOCKS DETECTED SECTOR 4 - SEISMIC RECORDING IN PROGRESS",
        sensorLabel1: "SEISMIC MAG",
        sensorLabel2: "FOCAL DEPTH",
        sensorVal1Suffix: " M",
        sensorVal2Suffix: " km",
        baseSens1Val: 0,
        baseSens2Val: 10,
        mapCenter: { x: 400, y: 220 },
        tools: ["analyze_seismic_sensors", "query_emergency_infrastructure", "calculate_optimum_evacuation_routes"],
        scenarios: [
            {
                id: "eq_active",
                title: "San Francisco Sector 4 Breach",
                type: "Active Event",
                badgeClass: "drill-alert",
                desc: "Assess damage of a magnitude 6.8 tremor in downtown SF. Citizens trapped in structural Sector 4. Blockages reported.",
                prompt: "Determine building integrity in SF Sector 4 after the 6.8 magnitude tremor. Query seismic sensors, check nearest hospitals, and plot a clear evacuation route for trapped citizens bypassing blocked streets."
            },
            {
                id: "eq_prevent",
                title: "Pacific Rim Seismic Retrofitting",
                type: "Prevention & Preparedness",
                badgeClass: "drill-prevention",
                desc: "Run a risk drill to check vulnerability of coastal school zones and detail early warning system procedures.",
                prompt: "Evaluate seismic vulnerability of Sector 7 school zones. Check structural load sensor reports and generate a public awareness and retrofitting prevention checklist."
            }
        ],
        awareness: {
            definition: "An earthquake is the shaking of the surface of the Earth resulting from a sudden release of energy in the Earth's lithosphere that creates seismic waves.",
            causes: "Tectonic plate movements, fault slips, volcanic activity, or deep underground explosions.",
            statistics: "On average, there are about 15 earthquakes with magnitude 7.0 or higher globally each year.",
            preparedness: [
                "Secure heavy items in your home (bookcases, TVs, water heaters).",
                "Create an family disaster plan and prepare a emergency kit with 3 days of supplies.",
                "Identify safe spots in each room: under sturdy desks, interior walls.",
                "Know how to turn off gas, water, and electricity lines."
            ],
            response: [
                "DROP, COVER, and HOLD ON! Protect your head under sturdy furniture.",
                "Stay indoors until the shaking stops and it is safe to exit.",
                "If outdoors, move away from buildings, streetlights, and utility wires.",
                "Expect aftershocks. Do not use elevators under any circumstances."
            ],
            recovery: [
                "Check yourself and others for injuries. Administer first aid.",
                "Check utility lines for gas leaks. If you smell gas, turn off the main valve.",
                "Listen to local radio or emergency alerts for instructions.",
                "Be cautious of structural damage, fallen glass, and debris."
            ]
        }
    },
    flood: {
        name: "Flood",
        theme: "flood",
        alertText: "ALERT: RIVER LEVEL CRITICAL SECTOR B-12 - STORM DISCHARGE THRESHOLD BREACHED",
        sensorLabel1: "RIVER HEIGHT",
        sensorLabel2: "RAIN RATE",
        sensorVal1Suffix: " m",
        sensorVal2Suffix: " mm/hr",
        baseSens1Val: 2.1,
        baseSens2Val: 4,
        mapCenter: { x: 300, y: 150 },
        tools: ["predict_flood_inundation", "query_emergency_infrastructure", "calculate_optimum_evacuation_routes"],
        scenarios: [
            {
                id: "fl_active",
                title: "Basin B-12 Flash Inundation",
                type: "Active Event",
                badgeClass: "drill-alert",
                desc: "River discharge levels rising over 4.5m/sec. Multiple residential sectors threatened in low-elevation basins.",
                prompt: "A flash flood is hitting Sector B-12 due to a storm discharge. Simulate the flood inundation model, locate the nearest dry shelters, and routing trucks to evacuate low-income residential blocks."
            },
            {
                id: "fl_prevent",
                title: "Monsoon Preparedness Audit",
                type: "Prevention & Preparedness",
                badgeClass: "drill-prevention",
                desc: "Assess retention pond capacity and draft emergency city drainage clears ahead of the heavy rainfall season.",
                prompt: "Evaluate coastal drainage infrastructure capacity in Sector B-12. Recommend storm channel maintenance schedules, sandbag deployment layout, and early alert broadcast parameters."
            }
        ],
        awareness: {
            definition: "A flood is an overflow of water that submerges land that is usually dry, occurring due to intense precipitation, storm surges, or dam failures.",
            causes: "Prolonged rainfall, severe thunderstorms, tropical cyclones, rapid snowmelt, or tsunamis.",
            statistics: "Flooding causes more damage worldwide than any other atmospheric or weather-related hazard.",
            preparedness: [
                "Determine if your property is in a high-risk flood zone.",
                "Install check valves in plumbing to prevent floodwater back-up.",
                "Elevate furnaces, water heaters, and electrical panels above potential flood levels.",
                "Keep sandbags, plastic sheeting, and plywood boards ready."
            ],
            response: [
                "Turn around, don't drown! Avoid driving or walking through moving water.",
                "If instructed to evacuate, do so immediately. Turn off main power switches.",
                "Move to higher ground or upper floors. Do not climb into a closed attic.",
                "Avoid contact with floodwater, which may contain sewage or chemicals."
            ],
            recovery: [
                "Only return home after authorities declare it safe.",
                "Do not eat food that has come into contact with floodwaters.",
                "Dispose of saturated materials to prevent mold growth.",
                "Verify tap water safety before drinking; boil or use bottled water."
            ]
        }
    },
    tsunami: {
        name: "Tsunami",
        theme: "tsunami",
        alertText: "ALERT: DEEP OCEAN DART BUOY 21415 DETECTED HARMONIC WAVES - SHORE IMPACT RETRIEVING ETA",
        sensorLabel1: "WAVE HEIGHT",
        sensorLabel2: "BUOY PROP VEL",
        sensorVal1Suffix: " m",
        sensorVal2Suffix: " km/h",
        baseSens1Val: 0.1,
        baseSens2Val: 720,
        mapCenter: { x: 580, y: 310 },
        tools: ["tsunami_buoy_telemetry", "query_emergency_infrastructure", "calculate_optimum_evacuation_routes"],
        scenarios: [
            {
                id: "ts_active",
                title: "DART Buoy 21415 Ocean Wave Surge",
                type: "Active Event",
                badgeClass: "drill-alert",
                desc: "A submarine earthquake triggered a 4.5m wave. Coastal sectors must evacuate within a 22 minute window.",
                prompt: "Deep ocean pressure sensors detected a tsunami wave headed towards the east coast. Retrieve DART Buoy 21415 telemetry, calculate arrival time, map the inundation contour, and direct coastal citizens to high-ground assembly points."
            },
            {
                id: "ts_prevent",
                title: "Coastal Inundation Risk Zonation",
                type: "Prevention & Preparedness",
                badgeClass: "drill-prevention",
                desc: "Map safe elevation contours and design coastal mangrove buffer zones to dissipate wave energy.",
                prompt: "Draft a coastal buffer zone plan. Map safe elevation lines (+15m contour) for the harbor zone, plan evacuation signage layout, and outline school drill protocols."
            }
        ],
        awareness: {
            definition: "A tsunami is a series of giant waves caused by major underwater disturbances, typically earthquakes or volcanic eruptions, displacing massive volumes of water.",
            causes: "Undersea earthquakes, volcanic eruptions, coastal landslides, or meteorite impacts.",
            statistics: "About 80% of all tsunamis occur in the Pacific Ocean's 'Ring of Fire'. Waves can travel across deep ocean basins at speeds exceeding 800 km/h.",
            preparedness: [
                "Learn the elevation of your home and proximity to the coastline.",
                "Understand the natural warning signs: severe earthquakes, sudden ocean retreat.",
                "Plan evacuation routes to safe areas at least 100 feet (30m) above sea level or 2 miles inland.",
                "Familiarize yourself with local sirens and emergency broadcast systems."
            ],
            response: [
                "Move inland to high ground immediately if you feel a strong coastal earthquake.",
                "If the ocean recedes dramatically, do not walk out to look. Run inland!",
                "Do not wait for official evacuation orders if you observe warning signs.",
                "Stay away from the coast until emergency officials declare the threat has passed."
            ],
            recovery: [
                "Stay clear of flooded and damaged areas until emergency crews finish inspections.",
                "Watch out for structural damage in buildings, loose power lines, and gas leaks.",
                "Drink only bottled water or boiled tap water until local supply safety is confirmed.",
                "Avoid coastal water bodies, as they may contain hazardous debris and strong currents."
            ]
        }
    },
    cyclone: {
        name: "Cyclone",
        theme: "cyclone",
        alertText: "ALERT: CATEGORY 4 STORM APEX APPROACHING - WINDS EXCEEDING 180 KM/H - BAROMETRIC SYSTEM DEPRESSING",
        sensorLabel1: "BARO PRESS",
        sensorLabel2: "MAX WIND SPEED",
        sensorVal1Suffix: " hPa",
        sensorVal2Suffix: " km/h",
        baseSens1Val: 1008,
        baseSens2Val: 45,
        mapCenter: { x: 500, y: 120 },
        tools: ["cyclone_barometric_tracker", "query_emergency_infrastructure", "calculate_optimum_evacuation_routes"],
        scenarios: [
            {
                id: "cy_active",
                title: "Hurricane Apex landfall",
                type: "Active Event",
                badgeClass: "drill-alert",
                desc: "Category 4 storm system threatening port infrastructure. Storm surge models show 3.2m sea elevation spikes.",
                prompt: "Hurricane Apex is making landfall in 6 hours. Query the cyclone tracker for pressure and wind vectors, assess storm surge risk at the docks, and evacuation residential structures in low coastal grid zones."
            },
            {
                id: "cy_prevent",
                title: "Storm-Resistant Building Standards",
                type: "Prevention & Preparedness",
                badgeClass: "drill-prevention",
                desc: "Audit shelter shutters, wind-resistant roof clips, and coastal breakwater barriers to minimize force impact damage.",
                prompt: "Generate an audit checklist for critical storm shelters. Outline window shutter standards, backup generator fuel requirements, and community wind-chill prevention rules."
            }
        ],
        awareness: {
            definition: "A cyclone (also known as a hurricane or typhoon depending on region) is a rapidly rotating storm system characterized by a low-pressure center, strong winds, and heavy rainfall.",
            causes: "Warm tropical ocean waters releasing heat as moisture condenses, forming a rotating low-pressure atmospheric engine.",
            statistics: "A fully developed hurricane releases heat energy at a rate equivalent to exploding a 10-megaton nuclear bomb every 20 minutes.",
            preparedness: [
                "Install storm shutters or fit plywood panels to all window frames.",
                "Clear yard debris, prune trees, and secure loose outdoor furniture.",
                "Purchase battery-powered radios, flashlights, and extra batteries.",
                "Verify household insurance policies cover wind and water damage."
            ],
            response: [
                "Stay indoors in a central room, away from windows and glass doors.",
                "Keep your emergency radio turned on for weather updates.",
                "If the eye of the storm passes, stay inside; winds will return from the opposite direction rapidly.",
                "Disconnect electrical appliances to prevent damage from power surges."
            ],
            recovery: [
                "Inspect homes for structural cracks, water leaks, and gas line breaks.",
                "Do not drive through debris-strewn roads or touch sagging utility wires.",
                "Use flashlights instead of candles to inspect dark areas, preventing fire hazards.",
                "Take photos of all property damage for insurance documentation."
            ]
        }
    },
    landslide: {
        name: "Landslide",
        theme: "landslide",
        alertText: "ALERT: SLOPE SATURATION THRESHOLD REACHED - SOIL SHEAR VALUE CRITICAL IN SECTOR S-8",
        sensorLabel1: "SOIL MOISTURE",
        sensorLabel2: "SLOPE ANGLE",
        sensorVal1Suffix: "%",
        sensorVal2Suffix: "°",
        baseSens1Val: 22,
        baseSens2Val: 38,
        mapCenter: { x: 250, y: 80 },
        tools: ["slope_stability_analyzer", "query_emergency_infrastructure", "calculate_optimum_evacuation_routes"],
        scenarios: [
            {
                id: "ls_active",
                title: "Sector S-8 Shear Failure",
                type: "Active Event",
                badgeClass: "drill-alert",
                desc: "Heavy rain has saturated the mountain slope overlooking the highway. Inclinometers show active movement.",
                prompt: "Slope sensors in Sector S-8 indicate imminent land failure. Call the slope stability analyzer, locate highway blockages, and plan routing to bypass the canyon road."
            },
            {
                id: "ls_prevent",
                title: "Terracing & Retaining Wall Design",
                type: "Prevention & Preparedness",
                badgeClass: "drill-prevention",
                desc: "Check soil drainage networks, plant deep-root vegetation, and install steel anchors on critical highway slopes.",
                prompt: "Draft a landslide prevention blueprint. Outline geo-grid installation specifications, hydroseeding plant selections, and community monitoring guidelines."
            }
        ],
        awareness: {
            definition: "A landslide is the movement of a mass of rock, debris, or earth down a slope under the direct influence of gravity.",
            causes: "Slope saturation by heavy rain, earthquakes, volcanic activity, or human construction disrupting soil stability.",
            statistics: "Landslides occur in every U.S. state and cause billions of dollars in damage and thousands of deaths globally each year.",
            preparedness: [
                "Avoid building on steep slopes, close to mountain edges, or in natural drainage valleys.",
                "Install flexible pipe fittings to avoid gas or water line breaks during ground shifts.",
                "Plant ground cover on slopes and build retaining walls to redirect minor debris flows.",
                "Watch for changes in the landscape, such as tilting trees, widening cracks, or sticking doors."
            ],
            response: [
                "Stay alert and awake during intense, prolonged storms. Listen for unusual sounds.",
                "If near a stream or channel, monitor sudden water flow changes or sediment discoloration.",
                "If landslide movement occurs near you, evacuate immediately if safe to do so.",
                "If trapped, curl into a tight ball and protect your head with your arms."
            ],
            recovery: [
                "Stay away from the slide area. There is a high risk of secondary slides.",
                "Check for injured or trapped persons near the slide path without entering it directly.",
                "Report broken utility lines to service companies and local authorities.",
                "Replant damaged ground as soon as possible to prevent soil erosion and future slides."
            ]
        }
    },
    volcano: {
        name: "Volcanic Eruption",
        theme: "volcano",
        alertText: "ALERT: SECTOR V-3 SEISMIC ANOMALY - SULFUR DIOXIDE EMISSIONS SPIKING - HAZARDOUS PLUME DETECTED",
        sensorLabel1: "SO2 PLUME DENSITY",
        sensorLabel2: "THERMAL EMISS",
        sensorVal1Suffix: " g/m²",
        sensorVal2Suffix: " °C",
        baseSens1Val: 0.05,
        baseSens2Val: 42,
        mapCenter: { x: 380, y: 110 },
        tools: ["volcanic_plume_spectrometer", "query_emergency_infrastructure", "calculate_optimum_evacuation_routes"],
        scenarios: [
            {
                id: "vo_active",
                title: "Mt. Caldera Ash Plume Run",
                type: "Active Event",
                badgeClass: "drill-alert",
                desc: "Mt. Caldera has entered an explosive phase. Ash plume has reached 8,000 meters. Toxic gas dispersing east.",
                prompt: "Mt. Caldera is erupting with high SO2 levels. Analyze the volcanic spectrometer data, map the ash fallout perimeter, check wind speed, and issue evacuation instructions to downwind towns."
            },
            {
                id: "vo_prevent",
                title: "Caldera Seismic Sensor Array Design",
                type: "Prevention & Preparedness",
                badgeClass: "drill-prevention",
                desc: "Establish gas sensor layouts and check community stockpiles of particulate respirators.",
                prompt: "Review sulfur monitoring positions. Recommend community ash-mask allocation distributions, evacuation route markers, and volcanic hazard maps."
            }
        ],
        awareness: {
            definition: "A volcanic eruption is the discharge of lava, tephra (ash, lapilli), and toxic gases from a volcanic vent or fissure.",
            causes: "Buoyancy of magma underground, pressure from dissolved gases inside the magma, or tectonic force cracks.",
            statistics: "Over 500 active volcanoes exist worldwide; about 50 erupt each year, releasing sulfur dioxide and aerosols that can affect global climates.",
            preparedness: [
                "Identify volcanic hazard zones (lava flows, mudflows/lahars, ash fallout sectors).",
                "Assemble an emergency kit including N95 dust masks and airtight eye goggles.",
                "Plan evacuation routes away from valleys and low-lying streams near the volcano.",
                "Keep engines off and keep vehicles garaged to avoid ash damage to mechanical parts."
            ],
            response: [
                "Evacuate immediately if instructed to do so by emergency authorities.",
                "If indoors, close all windows, doors, and fireplace dampers to prevent ash entry.",
                "Wear long-sleeved shirts, long pants, goggles, and an N95 mask if outdoors in ashfall.",
                "Avoid low-lying areas and river valleys, which can funnel heavy mudflows (lahars)."
            ],
            recovery: [
                "Keep your skin covered and continue wearing goggles and dust masks during clean-up.",
                "Clear heavy ash accumulation from roofs immediately to prevent collapse (ash is extremely heavy).",
                "Avoid driving in heavy ashfall; it clogs filters and causes severe engine damage.",
                "Ensure local tap water is cleared of toxic chemical contamination before consumption."
            ]
        }
    },
    drought: {
        name: "Drought",
        theme: "drought",
        alertText: "ALERT: REGIONAL SPI DEVIATION EXCEEDS CRITICAL - RESERVOIR LEVEL CAPACITIES BELOW 15%",
        sensorLabel1: "SPI STRESS INDEX",
        sensorLabel2: "RESERVOIR VOL",
        sensorVal1Suffix: "",
        sensorVal2Suffix: "%",
        baseSens1Val: -0.2,
        baseSens2Val: 48,
        mapCenter: { x: 150, y: 320 },
        tools: ["drought_spi_calculator", "query_emergency_infrastructure", "compile_disaster_action_guides"],
        scenarios: [
            {
                id: "dr_active",
                title: "Valley Basin Water Scarcity",
                type: "Active Event",
                badgeClass: "drill-alert",
                desc: "Severe agricultural drought. Water table depleted by 45%. Reservoirs critically low.",
                prompt: "The Central Valley has an SPI index below -2.0. Run the SPI calculator for Sector D, locate regional agricultural water reserves, and outline rationing allocations for municipalities."
            },
            {
                id: "dr_prevent",
                title: "Xeriscaping & Rain Harvesting Policy",
                type: "Prevention & Preparedness",
                badgeClass: "drill-prevention",
                desc: "Model long-term soil moisture recharge options and design water recycling rules.",
                prompt: "Design a long-term water conservation plan. Outline greywater recycling policies, rainwater harvesting laws, and drought-resistant crop rotations for rural districts."
            }
        ],
        awareness: {
            definition: "A drought is a prolonged period of abnormally low precipitation, leading to a severe water shortage affecting ecosystems, agriculture, and communities.",
            causes: "Persistent high-pressure weather systems blocking rain, shifting wind patterns, or excessive water consumption.",
            statistics: "Droughts are among the most expensive natural disasters, causing billions of dollars in agricultural losses and displacing millions of people worldwide.",
            preparedness: [
                "Install water-saving aerators on faucets and low-flow showerheads.",
                "Repair leaks in plumbing, faucets, and irrigation systems promptly.",
                "Plant native, drought-tolerant vegetation (xeriscaping) to minimize outdoor watering.",
                "Invest in rainwater harvesting barrels to store water for garden irrigation."
            ],
            response: [
                "Adhere strictly to local water restrictions and rationing orders.",
                "Avoid watering lawns or washing cars during peak daytime heat to prevent evaporation.",
                "Reuse household rinse water (greywater) for watering ornamental plants.",
                "Report water waste or major pipe leaks in public areas to municipal utilities."
            ],
            recovery: [
                "Continue conservation habits even after rainfall returns to replenish groundwater tables.",
                "Inspect soil structures for compaction and apply mulch to retain return moisture.",
                "Assess agricultural damage and adjust planting selections for future crop cycles.",
                "Support community projects focused on wastewater recycling and reservoir expansion."
            ]
        }
    },
    heatwave: {
        name: "Heatwave",
        theme: "heatwave",
        alertText: "ALERT: REGIONAL TEMPERATURE ANOMALY - APPARENT HEAT INDEX EXCEEDING 46°C - BULK GRID STRESSING",
        sensorLabel1: "AMBIENT TEMP",
        sensorLabel2: "RELATIVE HUMIDITY",
        sensorVal1Suffix: " °C",
        sensorVal2Suffix: "%",
        baseSens1Val: 28,
        baseSens2Val: 40,
        mapCenter: { x: 300, y: 380 },
        tools: ["heat_index_evaluator", "query_emergency_infrastructure", "compile_disaster_action_guides"],
        scenarios: [
            {
                id: "hw_active",
                title: "Metropolitan Grid Peak Heat",
                type: "Active Event",
                badgeClass: "drill-alert",
                desc: "Temperatures reaching 44°C with 60% humidity. Severe risk of power grid overload and heat exhaustion.",
                prompt: "A dangerous heatwave is hitting the metro area. Compute the apparent heat index, map public air-conditioned cooling centers, and compile protocols to prevent grid blackouts."
            },
            {
                id: "hw_prevent",
                title: "Urban Heat Island Mitigation",
                type: "Prevention & Preparedness",
                badgeClass: "drill-prevention",
                desc: "Audit green roof installations and reflective street surfaces to lower ambient town temperatures.",
                prompt: "Propose an urban heat island mitigation plan. Detail reflective roof paint goals, tree-canopy shade distributions, and neighborhood water hydration kiosks."
            }
        ],
        awareness: {
            definition: "A heatwave is a prolonged period of excessively hot weather, often accompanied by high humidity, exceeding regional historical averages.",
            causes: "Atmospheric high-pressure systems trapping hot air over an area, combined with concrete urban structures absorbing solar radiation.",
            statistics: "Extreme heat is the leading cause of weather-related deaths in many developed countries, outperforming hurricanes and tornadoes combined.",
            preparedness: [
                "Install reflective window films or heavy, insulated curtains to block sunlight.",
                "Ensure home air conditioning units are serviced and filters cleaned.",
                "Locate public cooling shelters, libraries, or community centers in your neighborhood.",
                "Develop an emergency checklist for vulnerable family members and neighbors."
            ],
            response: [
                "Stay indoors in air-conditioned environments as much as possible.",
                "Drink plenty of water even if you do not feel thirsty; avoid caffeine and alcohol.",
                "Never leave children, pets, or elderly persons in parked cars, even for a minute.",
                "Limit outdoor activities, especially strenuous exercise, to early morning or late evening."
            ],
            recovery: [
                "Monitor recovering heatstroke patients for lingering fatigue or disorientation.",
                "Check mechanical cooling units for wear and stress after extended run cycles.",
                "Gradually acclimate to normal outdoor activities as temperatures drop.",
                "Replenish community hydration supplies and review emergency grid responses."
            ]
        }
    },
    coldwave: {
        name: "Cold Wave",
        theme: "coldwave",
        alertText: "ALERT: POLAR VORTEX SPILL DETECTED - TEMPERATURE VALUES DEVIATING -30°C BELOW NORMAL",
        sensorLabel1: "AMBIENT TEMP",
        sensorLabel2: "WIND CHILL SPEED",
        sensorVal1Suffix: " °C",
        sensorVal2Suffix: " km/h",
        baseSens1Val: 5,
        baseSens2Val: 10,
        mapCenter: { x: 600, y: 70 },
        tools: ["wind_chill_calculator", "query_emergency_infrastructure", "compile_disaster_action_guides"],
        scenarios: [
            {
                id: "cw_active",
                title: "Glacial Freeze Sector 9",
                type: "Active Event",
                badgeClass: "drill-alert",
                desc: "A rapid polar vortex spill has dropped temperatures to -25°C. Water mains bursting, power grid failing.",
                prompt: "A cold wave is hitting Sector 9. Calculate the wind chill index, assess frostbite risk thresholds, identify heated emergency shelters, and issue pipe freeze-prevention guides."
            },
            {
                id: "cw_prevent",
                title: "Grid Winterization Standard Review",
                type: "Prevention & Preparedness",
                badgeClass: "drill-prevention",
                desc: "Check heating oil reserves, power line ice insulation, and community heating stations.",
                prompt: "Provide a winterization preparedness guide. Detail water pipe insulation methods, generator safety, and cold weather emergency shelter parameters."
            }
        ],
        awareness: {
            definition: "A cold wave is a rapid fall in temperature within a short period, leading to extreme sub-freezing weather that poses hazards to agriculture, infrastructure, and life.",
            causes: "Spillage of polar air masses (such as polar vortex disruptions) moving south, driven by high-velocity wind currents.",
            statistics: "Severe cold waves can freeze major waterways, burst thousands of water mains simultaneously, and double regional power grid demand within hours.",
            preparedness: [
                "Insulate water pipes with foam sleeves or electrical heat tape to prevent freezing.",
                "Service heating systems and clean chimneys before the winter season.",
                "Build an emergency kit including thick blankets, warm clothes, and hand warmers.",
                "Ensure vehicles have winter tires, fresh antifreeze, and emergency emergency kits."
            ],
            response: [
                "Stay indoors in heated rooms; wear multiple layers of loose-fitting, warm clothing.",
                "Let faucets drip slowly to keep water moving and prevent pipe freezes.",
                "Never use charcoal grills or gas camp stoves indoors; they release lethal carbon monoxide.",
                "If you must go outdoors, cover all exposed skin to protect against frostbite."
            ],
            recovery: [
                "Inspect plumbing lines carefully as weather warms; repair leaks immediately to prevent flooding.",
                "Replenish firewood, propane, or heating oil reserves for future events.",
                "Check on neighbors, especially the elderly, to ensure they have adequate heating.",
                "Evaluate livestock conditions and treat frostbite or cold-stress injuries in animals."
            ]
        }
    },
    avalanche: {
        name: "Avalanche",
        theme: "avalanche",
        alertText: "ALERT: DEEP SNOW SLAB SLIP INDICATION - HIGH ANGLE SLOPES CRITICAL IN SECTOR S-2",
        sensorLabel1: "SNOW DEPTH",
        sensorLabel2: "SLOPE INTERCEPT",
        sensorVal1Suffix: " cm",
        sensorVal2Suffix: "°",
        baseSens1Val: 80,
        baseSens2Val: 35,
        mapCenter: { x: 650, y: 150 },
        tools: ["snowpack_shear_tester", "query_emergency_infrastructure", "calculate_optimum_evacuation_routes"],
        scenarios: [
            {
                id: "av_active",
                title: "Sector S-2 Slab Release",
                type: "Active Event",
                badgeClass: "drill-alert",
                desc: "Fresh snow accumulation of 60cm on a weak crust layer. High risk of slab avalanche on tourist resort routes.",
                prompt: "A major slab release is threatened in Sector S-2. Call the snowpack shear tester, find road blockages near the ski resort, and direct ski patrol to deploy blasting triggers."
            },
            {
                id: "av_prevent",
                title: "Avalanche Barrier System Audit",
                type: "Prevention & Preparedness",
                badgeClass: "drill-prevention",
                desc: "Check steel snow fences, deflector dams, and early sonic detection radar positions.",
                prompt: "Create an avalanche prevention checklist. Detail steel snow fence positioning, explosive charge storage procedures, and warning sign layout."
            }
        ],
        awareness: {
            definition: "An avalanche is a rapid flow of snow down a sloping surface, often triggered by mechanical stress, wind, or sudden temperature changes.",
            causes: "Heavy snowfall overloading weak layers in the snowpack, rapid warming, or tremors triggering mechanical failure.",
            statistics: "Avalanches travel at speeds between 80 to 200 km/h and can reach their peak velocity within 5 seconds of release.",
            preparedness: [
                "Learn to read avalanche risk levels (low, moderate, considerable, high, extreme).",
                "Carry essential rescue gear in slide zones: beacon, collapsible probe, shovel.",
                "Avoid steep open slopes (30 to 45 degrees) during or immediately after heavy snowfall.",
                "Travel in groups; cross dangerous slopes one person at a time while others watch."
            ],
            response: [
                "If caught, try to escape to the side of the moving snow flow.",
                "Discard heavy gear (skis, snowboard, poles) to avoid being pulled under.",
                "Use a swimming motion to stay near the surface of the moving snow.",
                "As the snow stops, push your hand up to the surface and clear an air pocket in front of your face."
            ],
            recovery: [
                "Locate victims immediately using avalanche beacons and visual clues (e.g., ski poles).",
                "Dig victims out quickly; asphyxiation is the primary cause of death (85% survive if dug out in 15 mins).",
                "Keep recovered victims warm and treat for hypothermia and physical trauma.",
                "Do not enter secondary slide paths to search until avalanche experts clear the area."
            ]
        }
    },
    wildfire: {
        name: "Wildfire",
        theme: "wildfire",
        alertText: "ALERT: CROWN FIRE PROPAGATION - SENSORS INDICATE EXTREME VELOCITY SPREAD - NO-GO SEGMENTS ENACTED",
        sensorLabel1: "WIND DIRECTION",
        sensorLabel2: "FUEL DENSITY",
        sensorVal1Suffix: "° N",
        sensorVal2Suffix: " kg/m²",
        baseSens1Val: 220,
        baseSens2Val: 2.8,
        mapCenter: { x: 420, y: 280 },
        tools: ["wildfire_propagation_simulator", "query_emergency_infrastructure", "calculate_optimum_evacuation_routes"],
        scenarios: [
            {
                id: "wf_active",
                title: "Canyon Fire Crown Jump",
                type: "Active Event",
                badgeClass: "drill-alert",
                desc: "Extreme fire behavior. High wind speed pushing embers ahead of containment lines. Subdivisions threatened.",
                prompt: "The Canyon Fire is jumping containment lines. Run the wildfire propagation simulator with 35 km/h winds, locate blocked roads, and route evacuation vehicles out of the canyon subdivision."
            },
            {
                id: "wf_prevent",
                title: "Defensible Space Zoning Audit",
                type: "Prevention & Preparedness",
                badgeClass: "drill-prevention",
                desc: "Verify vegetation clearances, firebreaks, and homeowner ember-resistant vent systems.",
                prompt: "Create an urban-wildland interface prevention report. Detail Zone 1-3 defensible space guidelines, firebreak maintenance, and home construction materials checklist."
            }
        ],
        awareness: {
            definition: "A wildfire is an unplanned, unwanted, and uncontrolled fire burning in wildland vegetation, often in forests, grasslands, or shrublands.",
            causes: "Lightning strikes, sparks from power lines, unattended campfires, discarded cigarettes, or arson.",
            statistics: "Wildfires can reach temperatures over 800°C, producing convective column updrafts that generate their own weather, including pyrocumulus clouds and fire tornadoes.",
            preparedness: [
                "Establish a 100-foot (30m) defensible space around your home by clearing brush and trees.",
                "Clean gutters, eaves, and roofs of pine needles and dry leaves regularly.",
                "Install fine metal screens (1/8 inch mesh) over vents to block flying embers.",
                "Prepare a pre-evacuation checklist and park vehicles facing the street."
            ],
            response: [
                "Evacuate immediately if ordered. Do not wait for fire front arrival.",
                "Wear protective natural fabrics (cotton, wool), sturdy boots, and goggles if near smoke.",
                "Close all windows and doors to keep out embers, but leave them unlocked for firefighters.",
                "If trapped, stay inside your home; keep away from walls and cover vents with wet towels."
            ],
            recovery: [
                "Do not return to burned areas until officials declare it safe (smoldering stumps can reignite).",
                "Check roofs, attics, and crawlspaces for hidden sparks or hot spots.",
                "Use caution when handling ash; it can contain toxic chemicals and cause skin irritation.",
                "Inspect soil slopes for erosion risks, as burned soils lose water absorption capabilities."
            ]
        }
    }
};

// ==========================================
// 2. DATA CONSTANTS: AGENTIC TOOLS REGISTRY
// ==========================================
const TOOLS = [
    {
        name: "analyze_seismic_sensors",
        desc: "Queries real-time seismometer telemetry nodes around a grid epicenter.",
        params: {
            epicenter_coords: { type: "string", desc: "e.g., '37.7749, -122.4194' (latitude, longitude)", required: true },
            sensor_radius_km: { type: "number", desc: "Radius to query in km (default 50)", required: false }
        },
        run: (args) => {
            const coords = args.epicenter_coords || "35.6762, 139.6503";
            return {
                status: "SUCCESS",
                active_stations: 6,
                primary_tremor: {
                    magnitude: 6.8,
                    focal_depth_km: 12.4,
                    epicenter: coords,
                    peak_ground_acceleration_g: 0.72,
                    fault_slip_plane: "Strike-Slip (Transverse)"
                },
                shaking_intensity: "Violent (MMI IX)",
                aftershock_probability_24h: "94%"
            };
        }
    },
    {
        name: "predict_flood_inundation",
        desc: "Simulates basin runoff levels and generates water flow maps based on rain forecasts.",
        params: {
            basin_id: { type: "string", desc: "Identifier of the river basin, e.g., 'B-12'", required: true },
            forecasted_rainfall_mm: { type: "number", desc: "Expected rain volume in mm", required: true }
        },
        run: (args) => {
            const rain = args.forecasted_rainfall_mm || 120;
            return {
                status: "SUCCESS",
                basin_hydrograph: {
                    discharge_peak_m3s: 1850,
                    time_to_peak_hours: 4.5,
                    current_level_meters: 4.85,
                    flood_stage_meters: 3.5,
                    breach_point: "Sector B-12 Levee East"
                },
                inundation_risk: "Extreme",
                estimated_flooded_area_hectares: 340,
                affected_structures: 1420
            };
        }
    },
    {
        name: "tsunami_buoy_telemetry",
        desc: "Queries active DART deep-ocean pressure sensors for wave heights and speeds.",
        params: {
            buoy_id: { type: "string", desc: "DART Buoy Number, e.g., '21415'", required: true }
        },
        run: (args) => {
            return {
                status: "SUCCESS",
                dart_buoy: args.buoy_id || "21415",
                ocean_depth_meters: 4210,
                detected_harmonic_wave_amplitude: 4.56,
                wave_propagation_speed_kmh: 785,
                estimated_arrival_shoreline: "18 minutes",
                recommended_evacuation_contour_meters: 30
            };
        }
    },
    {
        name: "cyclone_barometric_tracker",
        desc: "Resolves hurricane central pressure, wind field radii, and storm surge grids.",
        params: {
            storm_id: { type: "string", desc: "Active storm catalog name, e.g. 'Apex'", required: true }
        },
        run: (args) => {
            return {
                status: "SUCCESS",
                storm_name: args.storm_id || "Apex",
                category: 4,
                central_pressure_hpa: 938,
                max_sustained_winds_kmh: 215,
                storm_surge_elevation_meters: 3.8,
                wind_field_radii_km: {
                    quadrant_ne: 180,
                    quadrant_se: 210,
                    quadrant_sw: 140,
                    quadrant_nw: 150
                },
                landfall_eta_hours: 5.2
            };
        }
    },
    {
        name: "slope_stability_analyzer",
        desc: "Queries inclinometers and soil moisture sensors to calculate landslide risk.",
        params: {
            slope_grid_id: { type: "string", desc: "Identifier of the mountain slope grid, e.g. 'S-8'", required: true }
        },
        run: (args) => {
            return {
                status: "SUCCESS",
                grid_id: args.slope_grid_id || "S-8",
                soil_saturation_pct: 87.5,
                inclinometer_movement_mm_day: 18.4,
                safety_factor: 0.88,
                landslide_probability: "CRITICAL (92%)",
                hazard_zone_area_m2: 45000,
                potential_highway_block_meters: 150
            };
        }
    },
    {
        name: "volcanic_plume_spectrometer",
        desc: "Measures sulfur dioxide (SO2) levels and plume heights from volcanic vents.",
        params: {
            volcano_name: { type: "string", desc: "Name of volcano, e.g. 'Caldera'", required: true }
        },
        run: (args) => {
            return {
                status: "SUCCESS",
                target_volcano: args.volcano_name || "Caldera",
                plume_height_asl_meters: 8200,
                so2_emission_rate_tons_day: 14500,
                thermal_anomaly_c: 890,
                lava_flow_rate_m3s: 4.5,
                ash_fallout_radius_km: 25,
                aviation_color_code: "RED"
            };
        }
    },
    {
        name: "drought_spi_calculator",
        desc: "Computes the Standardized Precipitation Index for agricultural drought severity.",
        params: {
            region_id: { type: "string", desc: "Agricultural division grid name", required: true },
            time_scale_months: { type: "number", desc: "SPI period, e.g. 6 or 12", required: true }
        },
        run: (args) => {
            return {
                status: "SUCCESS",
                region: args.region_id || "Valley Sector D",
                spi_index: -2.35,
                drought_severity_class: "Extreme Drought",
                soil_moisture_deficit_pct: 42.8,
                crop_yield_reduction_estimate: "35% - 50%",
                groundwater_depletion_meters: 6.4
            };
        }
    },
    {
        name: "heat_index_evaluator",
        desc: "Calculates the apparent heat index based on temperature and relative humidity.",
        params: {
            temp_celsius: { type: "number", desc: "Ambient air temperature", required: true },
            humidity_pct: { type: "number", desc: "Relative humidity percentage", required: true }
        },
        run: (args) => {
            const temp = args.temp_celsius || 44;
            const hum = args.humidity_pct || 60;
            // Apparent index approximation
            const apparent = Math.round(temp + (hum > 40 ? (hum - 40) * 0.2 : 0));
            return {
                status: "SUCCESS",
                inputs: { temp_c: temp, rel_humidity_pct: hum },
                apparent_heat_index_c: apparent,
                danger_category: apparent >= 45 ? "Extreme Danger" : apparent >= 39 ? "Danger" : "Extreme Caution",
                heat_stroke_risk: "Highly Probable with prolonged exposure",
                power_grid_stress_level: "Critical (Peak AC demand)"
            };
        }
    },
    {
        name: "wind_chill_calculator",
        desc: "Assesses apparent wind chill temperature and calculates skin frostbite thresholds.",
        params: {
            temp_celsius: { type: "number", desc: "Air temperature", required: true },
            wind_speed_kmh: { type: "number", desc: "Wind velocity", required: true }
        },
        run: (args) => {
            const temp = args.temp_celsius || -15;
            const wind = args.wind_speed_kmh || 35;
            // Wind chill formula
            const windChill = Math.round(-13.12 + (0.6215 * temp) - (11.37 * Math.pow(wind, 0.16)) + (0.3965 * temp * Math.pow(wind, 0.16)));
            return {
                status: "SUCCESS",
                wind_chill_index_c: windChill,
                frostbite_risk_level: windChill <= -30 ? "Severe Risk" : "Moderate Risk",
                time_to_frostbite_minutes: windChill <= -40 ? 10 : windChill <= -30 ? 30 : 60,
                heating_grid_load_pct: 96
            };
        }
    },
    {
        name: "snowpack_shear_tester",
        desc: "Simulates compression and shear stresses on accumulated mountain snow slopes.",
        params: {
            slope_angle_deg: { type: "number", desc: "Angle of mountain slope (default 38)", required: true }
        },
        run: (args) => {
            return {
                status: "SUCCESS",
                slope_angle: args.slope_angle_deg || 38,
                snowpack_crust_shear_strength_kpa: 1.2,
                applied_snowpack_weight_kpa: 2.1,
                stability_index: 0.57,
                avalanche_release_probability: "CRITICAL (88%)",
                weak_layer_depth_cm: 45,
                slab_failure_type: "Persistent Slab Release"
            };
        }
    },
    {
        name: "wildfire_propagation_simulator",
        desc: "Calculates flame front rate of spread and direction using fuel load and wind.",
        params: {
            fuel_type: { type: "string", desc: "e.g., 'Timber Litter', 'Brush', 'Grass'", required: true },
            wind_speed_kmh: { type: "number", desc: "Wind velocity", required: true },
            fuel_moisture_pct: { type: "number", desc: "Moisture content of foliage (default 5)", required: true }
        },
        run: (args) => {
            const wind = args.wind_speed_kmh || 35;
            const spread = Math.round(wind * 0.85 * 10) / 10;
            return {
                status: "SUCCESS",
                fire_front_rate_of_spread_meters_min: spread,
                flame_length_meters: Math.round(wind * 0.15 * 10) / 10 + 2,
                combustion_intensity_kw_m: 8500,
                embers_max_spotting_distance_km: Math.round(wind * 0.05 * 10) / 10,
                recommended_containment_method: "Direct aerial attack & heavy equipment firebreaks"
            };
        }
    },
    {
        name: "query_emergency_infrastructure",
        desc: "Queries coordinates for closest shelters, hospital beds, and emergency units.",
        params: {
            grid_coords: { type: "string", desc: "Latitude and Longitude, e.g. '35.6762, 139.6503'", required: true }
        },
        run: (args) => {
            return {
                status: "SUCCESS",
                infrastructure_health: {
                    hospitals: [
                        { name: "General Trauma Center", location: "Sector 1 (1.8km)", status: "OPERATIONAL", beds_available: 18 },
                        { name: "West Mercy Clinic", location: "Sector 9 (3.4km)", status: "OPERATIONAL", beds_available: 34 }
                    ],
                    evacuation_shelters: [
                        { name: "Municipal Dome Shelter", location: "Sector 2 (2.5km)", status: "ACTIVE", capacity_remaining: 350 },
                        { name: "North Park Assembly Hall", location: "Sector 5 (4.1km)", status: "ACTIVE", capacity_remaining: 600 }
                    ],
                    first_responder_units: {
                        fire_crews: 4,
                        hazmat_units: 1,
                        police_units: 8
                    }
                }
            };
        }
    },
    {
        name: "calculate_optimum_evacuation_routes",
        desc: "Routes citizens dynamically avoiding blocked segments and hazard zones.",
        params: {
            origin_grid: { type: "string", desc: "e.g., 'Sector 4 Residential Block'", required: true },
            destination_grid: { type: "string", desc: "e.g., 'Municipal Dome Shelter'", required: true }
        },
        run: (args) => {
            return {
                status: "SUCCESS",
                routing: {
                    recommended_path: "Route Alpha (Via Sector 1 Expressway)",
                    distance_km: 6.8,
                    estimated_travel_time_mins: 14,
                    hazard_proximity_meters: 450,
                    bottlenecks: "None detected",
                    blocked_segments: [
                        "Sector 4 Inner Bypass Road (Collapsed Debris)",
                        "Market St Segment C (Flooded)"
                    ]
                }
            };
        }
    },
    {
        name: "compile_disaster_action_guides",
        desc: "Retrieves action checklists for public awareness, prevention, and response stages.",
        params: {
            disaster_type: { type: "string", desc: "Name of the disaster e.g. 'earthquake'", required: true }
        },
        run: (args) => {
            const disName = (args.disaster_type || "earthquake").toLowerCase();
            const config = DISASTERS[disName] || DISASTERS.earthquake;
            return {
                status: "SUCCESS",
                disaster: config.name,
                guides: {
                    awareness: config.awareness.definition,
                    causes: config.awareness.causes,
                    prevention_actions: config.awareness.preparedness,
                    active_response_actions: config.awareness.response,
                    recovery_actions: config.awareness.recovery
                }
            };
        }
    }
];

// ==========================================
// 3. MAP CONTROLLER (SVG GEOMAP LAYER DRAWING)
// ==========================================
class MapVisualizer {
    constructor(svgElementId) {
        this.svg = document.getElementById(svgElementId);
        this.coastline = document.getElementById("map-coastline");
        this.roads = document.getElementById("map-roads");
        this.hazards = document.getElementById("map-hazards");
        this.routes = document.getElementById("map-routes");
        this.pins = document.getElementById("map-pins");
        this.grid = document.getElementById("map-grid");
        
        this.drawBackgroundGrid();
        this.drawMockTopography();
    }

    drawBackgroundGrid() {
        this.grid.innerHTML = "";
        // Draw grid lines
        for (let x = 40; x < 800; x += 40) {
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute("x1", x);
            line.setAttribute("y1", 0);
            line.setAttribute("x2", x);
            line.setAttribute("y2", 450);
            line.setAttribute("class", "map-grid-line");
            this.grid.appendChild(line);
        }
        for (let y = 40; y < 450; y += 40) {
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute("x1", 0);
            line.setAttribute("y1", y);
            line.setAttribute("x2", 800);
            line.setAttribute("y2", y);
            line.setAttribute("class", "map-grid-line");
            this.grid.appendChild(line);
        }
    }

    drawMockTopography() {
        // Draw some aesthetic coastline boundaries and cities
        this.coastline.innerHTML = "";
        const coast = document.createElementNS("http://www.w3.org/2000/svg", "path");
        coast.setAttribute("d", "M 0 100 Q 150 150 250 80 T 450 120 T 600 280 T 800 350 L 800 450 L 0 450 Z");
        coast.setAttribute("class", "coastline-path");
        this.coastline.appendChild(coast);

        // Draw standard road matrices
        this.roads.innerHTML = "";
        const road1 = document.createElementNS("http://www.w3.org/2000/svg", "path");
        road1.setAttribute("d", "M 100 0 L 100 450 M 400 0 L 400 450 M 700 0 L 700 450 M 0 200 L 800 200 M 0 350 L 800 350");
        road1.setAttribute("class", "road-path");
        this.roads.appendChild(road1);
    }

    clearTacticalLayers() {
        this.hazards.innerHTML = "";
        this.routes.innerHTML = "";
        this.pins.innerHTML = "";
    }

    renderActiveScenario(disasterType, coordinates) {
        this.clearTacticalLayers();
        const center = coordinates || DISASTERS[disasterType].mapCenter;

        // 1. Draw pulsing hazard boundary
        const hazard = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        hazard.setAttribute("cx", center.x);
        hazard.setAttribute("cy", center.y);
        hazard.setAttribute("r", disasterType === "drought" || disasterType === "heatwave" ? 140 : 60);
        hazard.setAttribute("class", "hazard-zone");
        this.hazards.appendChild(hazard);

        // 2. Add Epicenter Pin
        this.addMapPin(center.x, center.y, "danger", "EPICENTER / HIGH RISK ZONE");

        // 3. Add dynamic infrastructure shields & crosses based on region
        const shelCoords = { x: center.x - 120, y: center.y + 110 };
        const hospCoords = { x: center.x + 130, y: center.y - 80 };

        this.addMapPin(shelCoords.x, shelCoords.y, "success", "MUNICIPAL DOME SHELTER");
        this.addMapPin(hospCoords.x, hospCoords.y, "info", "GENERAL TRAUMA CENTER");

        // 4. Render Evacuation Routing paths avoiding hazard
        const route = document.createElementNS("http://www.w3.org/2000/svg", "path");
        // Route starts at epicenter perimeter, loops around hazard to the shelter
        const startX = center.x - 30;
        const startY = center.y + 40;
        const controlX = center.x - 130;
        const controlY = center.y + 30;
        route.setAttribute("d", `M ${startX} ${startY} Q ${controlX} ${controlY} ${shelCoords.x} ${shelCoords.y}`);
        route.setAttribute("class", "evacuation-route");
        this.routes.appendChild(route);

        // Add blocked road icons (Red crossout) near hazard
        this.addBlockedRoadMarker(center.x - 40, center.y - 10);
        this.addBlockedRoadMarker(center.x + 50, center.y + 30);
    }

    addMapPin(x, y, type, title) {
        const color = type === "success" ? "#10b981" : type === "info" ? "#3b82f6" : "#ef4444";
        const pin = document.createElementNS("http://www.w3.org/2000/svg", "g");
        pin.setAttribute("class", "map-pin");
        pin.setAttribute("cursor", "pointer");

        // Draw pin shield/marker
        const base = document.createElementNS("http://www.w3.org/2000/svg", "path");
        base.setAttribute("d", "M 0 0 C -6 -12 -12 -12 -12 -24 C -12 -32 -6 -38 0 -38 C 6 -38 12 -32 12 -24 C 12 -12 6 -12 0 0 Z");
        base.setAttribute("fill", color);
        base.setAttribute("transform", `translate(${x}, ${y}) scale(0.9)`);
        pin.appendChild(base);

        // Core dot
        const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        dot.setAttribute("cx", x);
        dot.setAttribute("cy", y - 22);
        dot.setAttribute("r", 4);
        dot.setAttribute("fill", "#000");
        pin.appendChild(dot);

        // Tooltip title support on hover
        const ttip = document.createElementNS("http://www.w3.org/2000/svg", "title");
        ttip.textContent = title;
        pin.appendChild(ttip);

        this.pins.appendChild(pin);
    }

    addBlockedRoadMarker(x, y) {
        const marker = document.createElementNS("http://www.w3.org/2000/svg", "g");
        
        const line1 = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line1.setAttribute("x1", x - 6);
        line1.setAttribute("y1", y - 6);
        line1.setAttribute("x2", x + 6);
        line1.setAttribute("y2", y + 6);
        line1.setAttribute("stroke", "#ef4444");
        line1.setAttribute("stroke-width", "2.5");
        marker.appendChild(line1);

        const line2 = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line2.setAttribute("x1", x + 6);
        line2.setAttribute("y1", y - 6);
        line2.setAttribute("x2", x - 6);
        line2.setAttribute("y2", y + 6);
        line2.setAttribute("stroke", "#ef4444");
        line2.setAttribute("stroke-width", "2.5");
        marker.appendChild(line2);

        const ttip = document.createElementNS("http://www.w3.org/2000/svg", "title");
        ttip.textContent = "ROAD SEGMENT BLOCKED";
        marker.appendChild(ttip);

        this.pins.appendChild(marker);
    }
}

// ==========================================
// 4. TELEMETRY CHART CONTROLLER (CANVAS RENDERING)
// ==========================================
class ChartRenderer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext("2d");
        this.history = Array(35).fill(0);
        this.disasterType = "earthquake";
        
        // Loop chart animation at 15 FPS
        setInterval(() => this.updateAndDraw(), 120);
    }

    setDisasterType(type) {
        this.disasterType = type;
        this.history = Array(35).fill(0);
    }

    updateAndDraw() {
        const w = this.canvas.width;
        const h = this.canvas.height;
        this.ctx.clearRect(0, 0, w, h);

        // 1. Shift and add new mock datapoint based on disaster context
        this.history.shift();
        let val = 0;
        
        switch (this.disasterType) {
            case "earthquake":
                // Normal small tremor or huge spikes
                val = Math.random() > 0.85 ? Math.random() * 40 + 20 : Math.random() * 4;
                break;
            case "flood":
                // Slow sinusoidal rising water table
                const time = Date.now() / 2000;
                val = Math.sin(time) * 15 + h/2;
                break;
            case "volcano":
                // Gradually building temperature rises
                val = Math.max(10, Math.sin(Date.now() / 5000) * 20 + 35 + Math.random()*5);
                break;
            case "cyclone":
                // Fluctuating wind speed patterns
                val = Math.max(15, 30 + Math.sin(Date.now() / 1500) * 12 + Math.random() * 6);
                break;
            case "wildfire":
                // Hot air thermal peaks / high-frequency sparks
                val = Math.random() > 0.7 ? Math.random() * 30 + 15 : Math.random() * 8 + 5;
                break;
            case "heatwave":
                // High line flat plateau
                val = 40 + Math.sin(Date.now() / 8000) * 4 + Math.random() * 1;
                break;
            case "coldwave":
                // Dropping ice index
                val = -10 + Math.cos(Date.now() / 6000) * 6 - Math.random() * 2;
                break;
            default:
                // General noise
                val = Math.random() * 10 + 5;
        }
        this.history.push(val);

        // 2. Draw aesthetic grid background
        this.ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
        this.ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 30) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, h);
            this.ctx.stroke();
        }
        for (let y = 0; y < h; y += 25) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(w, y);
            this.ctx.stroke();
        }

        // 3. Draw chart waveform line
        const themeColorStr = getComputedStyle(document.body).getPropertyValue('--theme-color').trim();
        this.ctx.strokeStyle = themeColorStr || "#f59e0b";
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        
        const step = w / (this.history.length - 1);
        
        for (let i = 0; i < this.history.length; i++) {
            let yVal = 0;
            // Map the history value directly to canvas pixel height
            if (this.disasterType === "earthquake") {
                yVal = h - (this.history[i] * 1.8) - 10;
            } else if (this.disasterType === "flood") {
                yVal = h - (this.history[i] * 1.2) - 10;
            } else if (this.disasterType === "coldwave") {
                yVal = h - ((this.history[i] + 30) * 1.5);
            } else {
                yVal = h - (this.history[i] * 1.6) - 15;
            }
            
            // Constrain within height bounds
            yVal = Math.max(5, Math.min(h - 5, yVal));

            if (i === 0) {
                this.ctx.moveTo(0, yVal);
            } else {
                this.ctx.lineTo(i * step, yVal);
            }
        }
        this.ctx.stroke();

        // 4. Draw glowing gradient underneath
        this.ctx.lineTo(w, h);
        this.ctx.lineTo(0, h);
        const gradient = this.ctx.createLinearGradient(0, 0, 0, h);
        const themeGlowStr = getComputedStyle(document.body).getPropertyValue('--theme-glow').trim();
        gradient.addColorStop(0, themeGlowStr || "rgba(245, 158, 11, 0.15)");
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        this.ctx.fillStyle = gradient;
        this.ctx.fill();
    }
}

// ==========================================
// 5. AGENT EXECUTION ENGINE (SIMULATION LOOP)
// ==========================================
class AgentSimulator {
    constructor(mapController, chartController) {
        this.map = mapController;
        this.chart = chartController;
        this.isProcessing = false;
        
        this.terminalHistory = document.getElementById("terminal-history");
        this.reasoningTimeline = document.getElementById("reasoning-timeline");
        this.finalReportContent = document.getElementById("report-content");
        this.reportTitle = document.getElementById("report-title");
        this.reportTime = document.getElementById("report-time");
        
        this.initDOM();
    }

    initDOM() {
        // Tab shifting handlers
        const tabs = document.querySelectorAll(".console-tab");
        tabs.forEach(tab => {
            tab.addEventListener("click", () => {
                tabs.forEach(t => t.classList.remove("active"));
                tab.classList.add("active");
                
                const target = tab.dataset.tab;
                document.querySelectorAll(".console-tab-content").forEach(content => {
                    content.classList.remove("active");
                });
                document.getElementById(`tab-${target}`).classList.add("active");
            });
        });
    }

    triggerSpeech(text) {
        const voiceEnabled = document.getElementById("cfg-voice").checked;
        if (!voiceEnabled || !window.speechSynthesis) return;
        
        // Stop any currently playing speech to avoid overlap
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.05;
        utterance.pitch = 0.95;
        window.speechSynthesis.speak(utterance);
    }

    async run(query, disasterType) {
        if (this.isProcessing) return;
        this.isProcessing = true;
        
        // Reset console panels
        this.reasoningTimeline.innerHTML = "";
        this.finalReportContent.innerHTML = "";
        
        // Switch user view back to active Terminal interface when execution starts
        document.querySelector('[data-tab="terminal"]').click();
        
        const timestamp = new Date().toLocaleTimeString();
        this.appendTerminalLine(timestamp, "[USER]", query, "user-query");

        const maxSteps = parseInt(document.getElementById("cfg-steps").value) || 6;
        const speedMultiplier = 1000; // time spacing weight

        this.appendTerminalLine(timestamp, "[AGENT]", "Initializing Agent Core reasoning steps. Compiling list of relevant API tools...", "agent-thinking");
        this.triggerSpeech(`Initializing emergency response protocols for ${DISASTERS[disasterType].name}`);

        // Define reasoning steps based on the disaster
        const agentSteps = this.generateReasoningSteps(disasterType, query);
        
        for (let i = 0; i < Math.min(agentSteps.length, maxSteps); i++) {
            await this.sleep(1.2 * speedMultiplier);
            const step = agentSteps[i];

            // Render on Terminal Console
            if (step.type === "thought") {
                this.appendTerminalLine(
                    new Date().toLocaleTimeString(),
                    `[THOUGHT]`,
                    step.text,
                    "agent-thinking"
                );
            } else if (step.type === "tool") {
                this.appendTerminalLine(
                    new Date().toLocaleTimeString(),
                    `[TOOL CALL]`,
                    `Invoking tool: \`${step.name}(${JSON.stringify(step.args)})\`...`,
                    "agent-tool-call"
                );
                
                // Animate tool map update if it's route-mapping or hazard assessment
                if (step.name === "calculate_optimum_evacuation_routes" || step.name === "predict_flood_inundation" || step.name === "tsunami_buoy_telemetry" || step.name === "analyze_seismic_sensors" || step.name === "slope_stability_analyzer" || step.name === "volcanic_plume_spectrometer" || step.name === "wildfire_propagation_simulator") {
                    this.map.renderActiveScenario(disasterType);
                }

                // If tool outputs numerical sensor telemetry, update the sensor badges
                this.injectSensorResults(step.name, step.observation);
            }

            // Append into Reasoning Timeline (Detailed Chain of Thought log tab)
            this.appendReasoningTimelineNode(i + 1, step);
        }

        // Complete final operations plan draft
        await this.sleep(1.5 * speedMultiplier);
        
        const finalOpsPlan = this.compileFinalOpsReport(disasterType, query);
        this.renderFinalOpsReport(disasterType, finalOpsPlan);
        
        // Auto navigate to the Operations Plan Tab to highlight findings
        document.querySelector('[data-tab="output-plan"]').click();
        
        this.appendTerminalLine(
            new Date().toLocaleTimeString(),
            "[SYSTEM]",
            "Evacuation routing maps updated. Emergency Operations Plan finalized & exported below.",
            "agent-final"
        );
        
        this.triggerSpeech(`Emergency response plan generated. Evacuation route mapped.`);
        this.isProcessing = false;
    }

    injectSensorResults(toolName, observation) {
        if (toolName === "analyze_seismic_sensors" && observation.primary_tremor) {
            document.getElementById("sens-1-val").textContent = observation.primary_tremor.magnitude + " M";
            document.getElementById("sens-2-val").textContent = observation.primary_tremor.focal_depth_km + " km";
        } else if (toolName === "predict_flood_inundation" && observation.basin_hydrograph) {
            document.getElementById("sens-1-val").textContent = observation.basin_hydrograph.current_level_meters + " m";
            document.getElementById("sens-2-val").textContent = observation.basin_hydrograph.discharge_peak_m3s + " m³/s";
        } else if (toolName === "tsunami_buoy_telemetry" && observation.dart_buoy) {
            document.getElementById("sens-1-val").textContent = observation.detected_harmonic_wave_amplitude + " m";
            document.getElementById("sens-2-val").textContent = observation.wave_propagation_speed_kmh + " km/h";
        } else if (toolName === "cyclone_barometric_tracker") {
            document.getElementById("sens-1-val").textContent = observation.central_pressure_hpa + " hPa";
            document.getElementById("sens-2-val").textContent = observation.max_sustained_winds_kmh + " km/h";
        } else if (toolName === "slope_stability_analyzer") {
            document.getElementById("sens-1-val").textContent = observation.soil_saturation_pct + " %";
            document.getElementById("sens-2-val").textContent = observation.landslide_probability;
        } else if (toolName === "volcanic_plume_spectrometer") {
            document.getElementById("sens-1-val").textContent = observation.so2_emission_rate_tons_day + " T/d";
            document.getElementById("sens-2-val").textContent = observation.thermal_anomaly_c + " °C";
        } else if (toolName === "wildfire_propagation_simulator") {
            document.getElementById("sens-1-val").textContent = observation.fire_front_rate_of_spread_meters_min + " m/m";
            document.getElementById("sens-2-val").textContent = observation.embers_max_spotting_distance_km + " km";
        }
    }

    generateReasoningSteps(disasterType, query) {
        const config = DISASTERS[disasterType];
        
        // Match appropriate tool execution outputs
        const tool1 = TOOLS.find(t => t.name === config.tools[0]);
        const tool2 = TOOLS.find(t => t.name === config.tools[1]);
        const tool3 = TOOLS.find(t => t.name === config.tools[2] || t.name === "compile_disaster_action_guides");

        const obs1 = tool1 ? tool1.run({ epicenter_coords: "GRID-ALPHA" }) : {};
        const obs2 = tool2 ? tool2.run({ grid_coords: "35.6, 139.6" }) : {};
        const obs3 = tool3 ? tool3.run({ origin_grid: "Sector Residential", destination_grid: "Shelter Point" }) : {};

        return [
            {
                type: "thought",
                badge: "thought",
                text: `Prompt received. Activating ${config.name} Command protocol. Initializing localized spatial coordinates, loading weather parameters, and checking sensor array channels.`
            },
            {
                type: "tool",
                badge: "tool",
                name: tool1.name,
                args: tool1.name === "analyze_seismic_sensors" ? { epicenter_coords: "37.7749, -122.4194", sensor_radius_km: 50 } : { target: "ACTIVE" },
                observation: obs1
            },
            {
                type: "thought",
                badge: "thought",
                text: `Telemetry analyzed. Risk level evaluated: CRITICAL. We need to query municipal response networks, identify nearest operational trauma facilities, and look up safe shelter coordinates.`
            },
            {
                type: "tool",
                badge: "tool",
                name: tool2.name,
                args: { radius_km: 10, check_capacity: true },
                observation: obs2
            },
            {
                type: "thought",
                badge: "thought",
                text: `Hospitals are showing available capacity, but inner roads are blocked. I must request the dynamic routing tool to map a clear path that bypasses hazard coordinates.`
            },
            {
                type: "tool",
                badge: "tool",
                name: tool3.name,
                args: { bypass_blocked: true },
                observation: obs3
            },
            {
                type: "thought",
                badge: "thought",
                text: `Routes successfully calculated. Now gathering public safety checklists, prevention steps, and historical context maps to construct the finalized Response Operations Report.`
            }
        ];
    }

    compileFinalOpsReport(disasterType, query) {
        const config = DISASTERS[disasterType];
        
        return {
            title: `TACTICAL AI OPS PLAN: ${config.name.toUpperCase()} INCIDENT`,
            summary: `This action response directive details immediate hazard mitigation steps, evacuation routes, and community preparedness rules to neutralize risks related to ${config.name} event.`,
            awareness: {
                causes: config.awareness.causes,
                definition: config.awareness.definition,
                stats: config.awareness.statistics
            },
            prevention: config.awareness.preparedness,
            response: config.awareness.response,
            recovery: config.awareness.recovery
        };
    }

    renderFinalOpsReport(disasterType, plan) {
        this.reportTitle.textContent = plan.title;
        this.reportTime.textContent = `COMPILED: ${new Date().toLocaleDateString()} @ ${new Date().toLocaleTimeString()} UTC // SECURITY: CONFIDENTIAL`;
        
        this.finalReportContent.innerHTML = `
            <div class="report-summary-alert">
                <h4>INCIDENT ASSESSMENT SUMMARY</h4>
                <p>${plan.summary}</p>
            </div>
            
            <div class="report-section">
                <h4 class="report-section-title">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" style="display:inline-block; vertical-align:middle; margin-right:4px;"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
                    1. Awareness & Historical Context
                </h4>
                <ul class="report-bullet-list">
                    <li><strong>Mechanism:</strong> ${plan.awareness.definition}</li>
                    <li><strong>Primary Triggers:</strong> ${plan.awareness.causes}</li>
                    <li><strong>Historical Precedence:</strong> ${plan.awareness.stats}</li>
                </ul>
            </div>
            
            <div class="report-section">
                <h4 class="report-section-title">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" style="display:inline-block; vertical-align:middle; margin-right:4px;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    2. Prevention & Preparedness Checklist
                </h4>
                <ul class="report-bullet-list">
                    ${plan.prevention.map(item => `<li>${item}</li>`).join("")}
                </ul>
            </div>
            
            <div class="report-section">
                <h4 class="report-section-title">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" style="display:inline-block; vertical-align:middle; margin-right:4px;"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                    3. Tactical Response Protocol (Active Phase)
                </h4>
                <ul class="report-bullet-list">
                    ${plan.response.map(item => `<li>${item}</li>`).join("")}
                </ul>
            </div>
            
            <div class="report-section">
                <h4 class="report-section-title">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" style="display:inline-block; vertical-align:middle; margin-right:4px;"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    4. Stabilization, Recovery & Infrastructure Contacts
                </h4>
                <ul class="report-bullet-list">
                    ${plan.recovery.map(item => `<li>${item}</li>`).join("")}
                    <li><strong>Emergency Dispatch Center:</strong> Dial 911 / VHF Channel 16</li>
                    <li><strong>Trauma Liaison Frequency:</strong> 156.800 MHz (UHF band)</li>
                </ul>
            </div>
        `;
    }

    appendTerminalLine(time, tag, text, cssClass) {
        const line = document.createElement("div");
        line.className = `terminal-line ${cssClass}`;
        
        const timeSpan = document.createElement("span");
        timeSpan.className = "terminal-timestamp";
        timeSpan.textContent = `[${time}] `;
        
        const tagSpan = document.createElement("span");
        tagSpan.className = "terminal-tag";
        tagSpan.textContent = `${tag} `;
        
        const contentSpan = document.createElement("span");
        contentSpan.innerHTML = text; // allow bolding / code tags in formatted logs
        
        line.appendChild(timeSpan);
        line.appendChild(tagSpan);
        line.appendChild(contentSpan);
        
        this.terminalHistory.appendChild(line);
        
        // Auto scroll to bottom
        this.terminalHistory.scrollTop = this.terminalHistory.scrollHeight;
    }

    appendReasoningTimelineNode(index, step) {
        const emptyState = this.reasoningTimeline.querySelector(".empty-state");
        if (emptyState) emptyState.remove();

        const stepDiv = document.createElement("div");
        stepDiv.className = "reasoning-step active";
        
        const num = document.createElement("div");
        num.className = "step-num";
        num.textContent = index;
        stepDiv.appendChild(num);

        const header = document.createElement("div");
        header.className = "step-header";
        
        const title = document.createElement("span");
        title.className = "step-title";
        
        const badge = document.createElement("span");
        
        if (step.type === "thought") {
            title.textContent = "AI Agent Reasoning";
            badge.className = "step-badge thought-badge";
            badge.textContent = "THOUGHT";
            
            header.appendChild(title);
            header.appendChild(badge);
            stepDiv.appendChild(header);

            const body = document.createElement("div");
            body.className = "step-body";
            body.textContent = step.text;
            stepDiv.appendChild(body);
        } else {
            title.textContent = `API Command Run`;
            badge.className = "step-badge tool-badge";
            badge.textContent = "TOOL RUN";
            
            header.appendChild(title);
            header.appendChild(badge);
            stepDiv.appendChild(header);

            const body = document.createElement("div");
            body.className = "step-body";
            body.innerHTML = `
                Executed: <code>${step.name}()</code>
                <pre>${JSON.stringify(step.observation, null, 2)}</pre>
            `;
            stepDiv.appendChild(body);
        }

        this.reasoningTimeline.appendChild(stepDiv);
        this.reasoningTimeline.scrollTop = this.reasoningTimeline.scrollHeight;
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// ==========================================
// 6. MAIN APPLICATION CONTROL HUB
// ==========================================
class ApplicationController {
    constructor() {
        this.activeDisaster = "earthquake";
        
        this.map = new MapVisualizer("tactical-svg-map");
        this.chart = new ChartRenderer("sensor-canvas");
        this.agent = new AgentSimulator(this.map, this.chart);
        
        this.initEvents();
        this.loadDisasterTheme("earthquake");
        this.renderToolRegistry();
    }

    initEvents() {
        // Disaster Selector Buttons
        const distBtns = document.querySelectorAll(".disaster-btn");
        distBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                distBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                
                const disaster = btn.dataset.disaster;
                this.loadDisasterTheme(disaster);
            });
        });

        // Form Submit
        const form = document.getElementById("terminal-form");
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const query = document.getElementById("terminal-query").value.trim();
            if (!query) return;
            
            this.agent.run(query, this.activeDisaster);
            document.getElementById("terminal-query").value = "";
        });

        // Settings Modal Handlers
        const setBtn = document.getElementById("settings-btn");
        const modal = document.getElementById("settings-modal");
        const closeBtns = document.querySelectorAll(".modal-close-btn, .cancel-btn");
        const saveSettings = document.getElementById("save-settings-btn");

        setBtn.addEventListener("click", () => modal.classList.add("open"));
        closeBtns.forEach(btn => btn.addEventListener("click", () => {
            document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("open"));
        }));
        
        saveSettings.addEventListener("click", () => {
            modal.classList.remove("open");
            const tempVal = document.getElementById("cfg-temp").value;
            // Print status line in console
            this.agent.appendTerminalLine(
                new Date().toLocaleTimeString(),
                "[CONFIG]",
                `LLM variables updated. Core Temperature set to ${tempVal}.`,
                "system-msg"
            );
        });

        // Range display updates
        document.getElementById("cfg-temp").addEventListener("input", (e) => {
            document.getElementById("temp-val-display").textContent = e.target.value;
        });

        // Clock time loop
        setInterval(() => {
            const timeStr = new Date().toISOString().slice(11, 19) + " UTC";
            document.getElementById("clock").textContent = timeStr;
        }, 1000);

        // Map mouse move coordinate updater
        document.getElementById("tactical-svg-map").addEventListener("mousemove", (e) => {
            const rect = e.target.getBoundingClientRect();
            // Project relative coordinates
            const x = Math.round(((e.clientX - rect.left) / rect.width) * 800);
            const y = Math.round(((e.clientY - rect.top) / rect.height) * 450);
            
            // Map to mock GPS coordinates
            const lat = (35.67 + (220 - y) * 0.005).toFixed(4);
            const lng = (139.65 + (x - 400) * 0.005).toFixed(4);
            
            document.getElementById("map-coords").textContent = `CURSOR: ${lat}° N, ${lng}° E (SECTOR GRID)`;
        });

        // Tool testing modal elements
        const toolRunBtn = document.getElementById("manual-tool-run-btn");
        toolRunBtn.addEventListener("click", () => {
            this.executeManualToolFromForm();
        });
    }

    loadDisasterTheme(disaster) {
        this.activeDisaster = disaster;
        document.body.setAttribute("data-theme", disaster);
        
        const config = DISASTERS[disaster];
        
        // Update header warning banner ticker
        document.getElementById("alert-ticker").textContent = config.alertText;

        // Change chart target config
        this.chart.setDisasterType(disaster);

        // Update sensor telemetry cards labels
        document.getElementById("sens-1-label").textContent = config.sensorLabel1;
        document.getElementById("sens-2-label").textContent = config.sensorLabel2;
        
        // Update sensor values to defaults
        document.getElementById("sens-1-val").textContent = config.baseSens1Val + config.sensorVal1Suffix;
        document.getElementById("sens-2-val").textContent = config.baseSens2Val + config.sensorVal2Suffix;

        // Redraw Map starting nodes
        this.map.clearTacticalLayers();
        this.map.addMapPin(config.mapCenter.x, config.mapCenter.y, "danger", `ACTIVE ${config.name.toUpperCase()} EPICENTER`);

        // Load Preset Drill scenarios on side list
        this.renderScenarioList(config.scenarios);
    }

    renderScenarioList(scenarios) {
        const list = document.getElementById("scenarios-list");
        list.innerHTML = "";

        scenarios.forEach(sc => {
            const card = document.createElement("button");
            card.className = "scenario-card";
            
            card.innerHTML = `
                <div class="scenario-card-header">
                    <span class="scenario-title">${sc.title}</span>
                    <span class="scenario-badge ${sc.badgeClass}">${sc.type}</span>
                </div>
                <div class="scenario-desc-text">${sc.desc}</div>
            `;

            card.addEventListener("click", () => {
                this.agent.run(sc.prompt, this.activeDisaster);
            });

            list.appendChild(card);
        });
    }

    renderToolRegistry() {
        const list = document.getElementById("tool-registry-list");
        list.innerHTML = "";

        TOOLS.forEach(tool => {
            const card = document.createElement("div");
            card.className = "tool-item-card";
            
            card.innerHTML = `
                <div class="tool-item-header">
                    <span class="tool-item-name">${tool.name}</span>
                    <button class="tool-test-trigger-btn">RUN TEST</button>
                </div>
                <div class="tool-item-desc">${tool.desc}</div>
            `;

            card.querySelector(".tool-test-trigger-btn").addEventListener("click", () => {
                this.openToolTestingModal(tool);
            });

            list.appendChild(card);
        });
    }

    openToolTestingModal(tool) {
        const modal = document.getElementById("tool-test-modal");
        modal.classList.add("open");

        document.getElementById("manual-tool-name").textContent = tool.name;
        document.getElementById("manual-tool-desc").textContent = tool.desc;
        
        // Reset JSON output
        document.getElementById("manual-tool-output").textContent = "Execute tool to view output log...";

        // Draw dynamic arguments inputs
        const container = document.getElementById("manual-tool-fields");
        container.innerHTML = "";

        Object.keys(tool.params).forEach(key => {
            const param = tool.params[key];
            const group = document.createElement("div");
            group.className = "form-group";
            
            group.innerHTML = `
                <label>${key} ${param.required ? '<span style="color:#ef4444">*</span>' : ''} (${param.type})</label>
                <input type="${param.type === 'number' ? 'number' : 'text'}" 
                       id="arg-${key}" 
                       placeholder="${param.desc}" 
                       class="tool-arg-input"
                       data-param="${key}"
                       required="${param.required}">
            `;
            container.appendChild(group);
        });
    }

    executeManualToolFromForm() {
        const name = document.getElementById("manual-tool-name").textContent;
        const tool = TOOLS.find(t => t.name === name);
        if (!tool) return;

        const args = {};
        const inputs = document.querySelectorAll(".tool-arg-input");
        let valid = true;

        inputs.forEach(input => {
            const paramName = input.dataset.param;
            let val = input.value;
            
            if (input.required && !val) {
                valid = false;
                input.style.borderColor = "#ef4444";
            } else {
                input.style.borderColor = "";
            }

            if (val) {
                if (tool.params[paramName].type === "number") {
                    val = parseFloat(val);
                }
                args[paramName] = val;
            }
        });

        if (!valid) return;

        // Trigger simulation run
        const output = tool.run(args);
        
        // Print output as formatted JSON
        document.getElementById("manual-tool-output").textContent = JSON.stringify(output, null, 2);
    }
}

// INITIALIZE SYSTEM AFTER DOM LOADS
window.addEventListener("DOMContentLoaded", () => {
    window.App = new ApplicationController();
});
