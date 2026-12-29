/* Every word, picture, clip and document on the website, in the order shown.
   Nothing in this file is hidden: whatever is listed here appears on the page.
   src, cover and poster name a picture in assets/img, without its ending.
   [[ ]] keeps a value on one line. The start of a caption is shown under its
   picture, or name where that reads better, and all of it once enlarged. */
window.PORTFOLIO = {
  person: {
    name: "Muhammad Ibrahim",
    portrait: "portrait-muhammad-ibrahim-blue",
    email: "mi2171@nyu.edu",
    phone: "+44 7533 978370",
    tel: "+447533978370",
    linkedin: "https://www.linkedin.com/in/ibrahim2411",
    linkedinLabel: "linkedin.com/in/ibrahim2411",
    base: "London, United Kingdom",
    cv: "cv.html"
  },
  awards: [
    {
      title: "Research Grant",
      text: "Awarded by Mubadala, with the Abu Dhabi Maritime Academy as partner."
    },
    {
      title: "Industry Recognition and Grant",
      text: "Awarded by Hyundai NGV for the quantum computing assessment."
    },
    {
      title: "Full Merit Scholarship",
      text: "Awarded by NYU Abu Dhabi."
    }
  ],
  /* The four shown as cards on the Projects page. */
  lead: ["project-04", "project-01", "project-02", "project-03"],
  /* Every project, newest first, as in the list of all projects. */
  projects: [
    {
      id: "project-04",
      title: "Search-and-Rescue UAV",
      full: "Fixed-Wing UAV for Search-and-Rescue Payload Deployment",
      field: "UAV design",
      line: "A 3D-printed airframe of about 1,800 g, with estimated flight time raised from 3 to 5 hours.",
      summary: "An assembled fixed-wing prototype with a detachable nose, intended to carry and release a smaller multirotor payload. Airframe, structure and materials owned on a two-person project.",
      cover: "projects-uav-drone-uav-full-profile-side",
      sections: [
        {
          label: "Brief",
          text: [
            "Develop a 3D-printed fixed-wing UAV with a detachable nose.",
            "Incorporate a release concept for a smaller multirotor daughter craft."
          ]
        },
        {
          label: "Contribution",
          text: [
            "Owned the airframe, structure and material selection on a [[two-person]] project.",
            "Built the powertrain as a [[six-part]] assembly.",
            "Electronics were handled by the collaborator."
          ]
        },
        {
          label: "Approach",
          text: [
            "Reduced mass through lightweight PLA and tuned infill.",
            "Revised the internal geometry and introduced carbon-fibre tubing in the chassis."
          ]
        },
        {
          label: "Outcome",
          text: [
            "The completed airframe has a mass of about [[1,800 g]].",
            "Estimated flight time was raised from [[3]] to [[5 hours]].",
            "The release mechanism is still to be confirmed in flight testing."
          ]
        }
      ],
      figures: [
        {
          src: "projects-uav-drone-uav-airframe-complete-display",
          alt: "White 3D-printed fixed-wing UAV fuselage with dual black engine mounts, viewed horizontally on a test stand in a lab setting.",
          caption: "The complete fixed-wing airframe assembly on a table stand, showing the integrated structure with dual motor-mounting bays and the lightweight PLA fuselage."
        },
        {
          src: "projects-uav-drone-uav-interior-electronics-overhead",
          alt: "Overhead view of an open fuselage showing two motor bays with wiring, internal electronics and control surfaces mounted inside a white 3D-printed airframe.",
          caption: "Overhead view of the fuselage interior: the detachable nose section, dual motor-mounting bays, servo control surfaces and the electronics-integration bay."
        },
        {
          src: "projects-uav-drone-uav-nose-section-detail",
          alt: "Detailed close-up of a grey 3D-printed nose cone showing a smooth exterior finish, internal ribbed structure and ventilation ports, with a paintbrush placed for scale.",
          caption: "Close-up of the nose section: the aerodynamic profile, ventilation louvres and internal structural ribbing that supports the payload-release mechanism."
        },
        {
          src: "projects-uav-drone-uav-components-layout",
          alt: "Disassembled UAV components laid out showing dark carbon-fibre tubes, white 3D-printed fuselage sections and blue internal bracing components.",
          caption: "Disassembled fuselage components on the workbench: carbon-fibre tubing, 3D-printed PLA sections at variable infill, and blue reinforcement blocks, showing the mass-reduction strategy piece by piece."
        },
        {
          src: "projects-uav-drone-uav-full-profile-side",
          alt: "Side view of a complete white fixed-wing UAV showing the full fuselage profile, wing attachment and aerodynamic shape.",
          caption: "Full aircraft profile, showing the tapered fuselage, the wing-root attachment and the overall proportions of the design."
        },
        {
          src: "projects-uav-drone-uav-bambu-lab-printing",
          alt: "Interior of a Bambu Lab 3D printer showing an active print chamber with a partially completed 3D-printed component and temperature monitoring.",
          caption: "The Bambu Lab 3D printer mid-print: the key manufacturing method behind the lightweight PLA fuselage."
        },
        {
          src: "projects-uav-drone-uav-nose-overhead-structure",
          alt: "Overhead view of a white nose cone showing internal structure with two large openings and brass mounting inserts, with yellow tape markings.",
          caption: "Overhead view of the nose cone: the payload-access openings and mounting structure designed to interface with the release mechanism."
        },
        {
          src: "projects-uav-drone-uav-wing-aerodynamic-profile",
          alt: "Detailed close-up of a white 3D-printed aerodynamic component showing a smooth surface profile and structural design.",
          caption: "Close-up of the wing section, showing the smooth aerodynamic surface finish achieved through the tuned 3D-print settings described in the project's method."
        },
        {
          src: "projects-uav-drone-uav-fuselage-internal-motors",
          alt: "Overhead view of the fuselage interior showing two black motor mounts with visible wiring harnesses and an internal electronics bay.",
          caption: "Assembled fuselage showing the dual motor mounts and electronics integration: the internal bay that houses flight-control electronics and the release-mechanism components."
        }
      ]
    },
    {
      id: "project-13",
      title: "LinkConnect Cable Management",
      full: "LinkConnect: A Modular Open-Source Cable Management System",
      field: "Mechanical design",
      line: "A modular, open-source system. Perforating the plate brings it from 95.5°C down to 59.5°C under a 100 W load.",
      summary: "A parametric cable-management system with discrete routing channels for each cable, validated by finite-element and thermal analysis and released open-source with both home-fabrication and industrial material variants.",
      cover: "projects-cable-management-linkconnect-vertical-mounting",
      sections: [
        {
          label: "Brief",
          text: [
            "Design a modular cable-management system routing each cable through its own discrete channel.",
            "Make the system buildable at home on a consumer 3D printer and scalable to industrial deployment."
          ]
        },
        {
          label: "Contribution",
          text: [
            "Solo project covering the complete [[seven-part]] parametric CAD assembly in SolidWorks.",
            "Performed the structural load analysis and thermal simulation in MATLAB and selected materials for two manufacturing routes.",
            "Managed the open-source release and community feedback on GrabCAD."
          ]
        },
        {
          label: "Approach",
          text: [
            "Built a parametric CAD assembly with load-dependent geometry.",
            "Ran an [[80-step]] finite-element load sweep in MATLAB modelling the contact between the ABS pin and the Aluminium 1060 rail ([[70 MPa]] yield) as a plane-strain problem.",
            "Assessed thermal performance by a lumped-capacitance model under a [[100 W]] load, comparing perforated and solid plate configurations."
          ]
        },
        {
          label: "Outcome",
          text: [
            "The ABS pin yields at a load factor of [[0.70]] with a reaction of [[1,598.3 N]], which rises to [[2,116.4 N]] at full load. Aluminium remains safe across the full range.",
            "Perforating the plate with [[493]] holes ([[6 mm]] diameter, [[15 mm]] depth) reduces steady-state temperature from [[95.5°C]] to [[59.5°C]] under a [[100 W]] load by increasing effective cooling surface [[129%]].",
            "Single-tile cost is [[AED 36]] at home scale or [[AED 17]] at mass-production scale."
          ]
        }
      ],
      figures: [
        {
          src: "projects-cable-management-linkconnect-assembled-system",
          alt: "Isometric view of an assembled cable-management system with multiple tiles, white mounting rails and three-hole clips positioned at various grid intersections.",
          caption: "The complete LinkConnect assembly: a six-by-two tile grid with clips positioned in a waffle-pattern grid and secured by perimeter rails. Each 300 × 180 × 25 mm tile is a building block for indefinite horizontal or vertical expansion."
        },
        {
          src: "projects-cable-management-linkconnect-workspace-integration",
          alt: "Three-dimensional render of the cable-management system installed as overhead cable management above a desk workspace, with a mounted monitor and visible cable paths through the system.",
          caption: "LinkConnect mounted overhead above a desk, showing practical deployment context: a perforated cover plate enables passive convective airflow across the cables and equipment it carries."
        },
        {
          src: "projects-cable-management-linkconnect-modular-expansion",
          alt: "Top-down view of multiple tiles joined together by corner backclips, showing the modular interlocking rail geometry that enables horizontal expansion.",
          caption: "Modular assembly showing scalability: corner backclips connect plates, and interlocking rail slots lock clips in position along tile edges, permitting expansion in any direction without fasteners or adhesive."
        },
        {
          src: "projects-cable-management-linkconnect-discrete-pathing-detail",
          alt: "Magnified view of the waffle-pattern grid showing a single clip with three cable holes and multiple surrounding grid positions with various populated and empty clip locations.",
          caption: "Discrete cable pathing in close-up: each three-hole clip (13 mm, 11 mm and 7 mm diameters) occupies an independent grid position, so individual cables can be added or removed without disturbing their neighbours."
        },
        {
          src: "projects-cable-management-linkconnect-vertical-mounting",
          alt: "Isometric rendering of the system arranged in a vertical mounting configuration with four tiles densely populated with three-hole clips carrying cables.",
          caption: "A four-tile assembly in a vertical wall-mount configuration, demonstrating scalability to high-density cable routing while the perforations continue to promote passive airflow."
        },
        {
          src: "projects-cable-management-linkconnect-fea-load-sweep",
          alt: "Line graph of maximum von Mises stress against load factor for ABS and 1060 aluminium, with dashed lines at their yield strengths of 44 MPa and 70 MPa.",
          caption: "An 80-step finite-element load sweep of the ABS pin and Aluminium 1060 rail (70 MPa yield): the ABS pin yields first, at a load factor of 0.70, confirming it as an intentional sacrificial component. The aluminium rail stays within safe limits across the full range."
        },
        {
          src: "projects-cable-management-linkconnect-thermal-heatmap",
          alt: "Two colour-mapped thermal results side by side: the perforated ABS plate on the left, on a scale from 30 to 120 degrees C, and the perforated aluminium plate on the right, on a scale from 25 to 70 degrees C.",
          caption: "Spatial temperature distribution under a 100 W steady-state load. Perforations reduce the ABS plate's steady-state temperature from 95.5°C to 59.5°C by increasing effective cooling surface by 129%. Aluminium's higher conductivity gives an even flatter profile."
        },
        {
          src: "projects-cable-management-linkconnect-grabcad-distribution",
          alt: "Screenshot of a GrabCAD project page showing the LinkConnect Cable Management Solutions title, a 3D viewer preview of the system, a downloadable file list and a community comments section.",
          caption: "LinkConnect released open-source on GrabCAD with the complete parametric assembly, STEP files and documentation. The first community comment, proposing a multi-level stacking extension, arrived within a week of release."
        }
      ],
      pdfs: [
        { label: "Final report", href: "assets/docs/cable-management/final-report.pdf" }
      ]
    },
    {
      id: "project-11",
      title: "SWRO Pretreatment Design",
      full: "Seawater Reverse Osmosis Pretreatment Design in the Arabian Gulf",
      field: "Water systems",
      line: "Pretreatment for a 24,000 m³/day desalination plant, at a unit cost of 0.52 to 0.78 USD/m³.",
      summary: "A conceptual pretreatment train for a 24,000 m³/day SWRO plant on the Sharjah coast, carried through a 30-year techno-economic lifecycle simulation with equipment-reliability and carbon-footprint modelling.",
      cover: "projects-swro-pretreatment-flow-diagram",
      sections: [
        {
          label: "Brief",
          text: [
            "Design a complete pretreatment train for a [[24,000 m³/day]] SWRO desalination plant.",
            "Feed is Arabian Gulf seawater at [[44,000 mg/L]] TDS and up to [[35°C]].",
            "Meet RO membrane feed-water specifications against [[five]] categories of fouling agent."
          ]
        },
        {
          label: "Contribution",
          text: [
            "Authored the complete [[34-page]] design report.",
            "Covered train configuration, mass-balance calculations, equipment specification and sizing, and chemical-consumption and cost projections.",
            "Produced a full [[30-year]] dynamic lifecycle simulation with reliability and environmental analysis.",
            "Wrote a companion [[9-page]] review paper on reverse osmosis membranes."
          ]
        },
        {
          label: "Approach",
          text: [
            "Modelled a multi-barrier sequence of screening, shock chlorination, coagulation and flocculation, dissolved air flotation, dual-media filtration, ultrafiltration, dechlorination, acid and antiscalant dosing, and cartridge filtration.",
            "Ran the model in MATLAB month by month over [[360 months]].",
            "Assessed equipment reliability by Weibull statistics across [[six]] asset classes, projecting energy cost and carbon intensity against UAE grid emission factors."
          ]
        },
        {
          label: "Outcome",
          text: [
            "Capital cost of [[50.6 to 77.0 million USD]] and annual operating cost of [[4.55 to 6.85 million USD]], giving a unit cost of [[0.52 to 0.78 USD/m³]] against a published benchmark of [[0.50 to 0.80 USD/m³]].",
            "Feed water reaches SDI below [[3]] with zero free chlorine residual.",
            "Cumulative [[30-year]] cost is approximately [[1.1 billion USD]] nominal, or [[450 million USD]] discounted at [[6%]], with carbon intensity rising from [[8.3]] to [[9.4 kg CO₂/m³]]."
          ]
        }
      ],
      figures: [
        {
          src: "projects-swro-pretreatment-flow-diagram",
          alt: "Process flow diagram with blocks and arrows. A box labelled Arabian Gulf connects to coarse and fine screens. Red ovals show chemical injection points for sodium hypochlorite, ferric chloride, polymer and sodium bisulphite. Blue process boxes run rapid mix, flocculation, DAF, dual-media filter, ultrafiltration, dechlorination, acid and antiscalant, and cartridge filtration in sequence, with dashed brown recycle and backwash arrows, ending at a box labelled To RO membranes.",
          caption: "The nine-stage pretreatment train from Arabian Gulf intake to the RO membranes: screening, shock chlorination, coagulation and flocculation, dissolved air flotation, dual-media filtration, ultrafiltration, dechlorination, acid and antiscalant dosing, and cartridge filtration, with chemical dosing and backwash recycle loops marked at each stage."
        },
        {
          src: "projects-swro-water-quality-progression",
          alt: "Three stacked bar charts tracking turbidity, total suspended solids and silt density index reduction across intake screening, shock chlorination, coagulation and flocculation, DAF, dual-media filtration, ultrafiltration, dechlorination and cartridge filtration stages, with red dashed lines marking design targets.",
          caption: "Three-stage water-quality progression through the pretreatment train: turbidity, total suspended solids and silt density index at each unit operation. Raw-water SDI of 15 to 20 is reduced to below 3 at the RO feed, within the membrane manufacturer's specification."
        },
        {
          src: "projects-swro-uf-membrane-fouling-trend",
          alt: "Time-series plot over 30 years with transmembrane pressure as a level line near the top, permeate SDI fluctuating well below a 3.0 limit line, and four vertical dashed lines at years 7, 14, 21 and 28 marking module replacements.",
          caption: "Predicted ultrafiltration transmembrane pressure and permeate SDI over 30 years. Scheduled UF module replacements at years 7, 14, 21 and 28 reset both traces. Permeate SDI stays below the manufacturer's limit of 3.0 throughout."
        },
        {
          src: "projects-swro-seasonal-water-quality-dynamics",
          alt: "Three stacked time-series plots over five years: temperature swinging from 18 to 35 degrees C, raw turbidity peaking near 17 NTU during storm spikes, and ferric chloride dose rising to about 12 mg per litre in summer from about 7 mg per litre in winter.",
          caption: "Seasonal variation in Arabian Gulf seawater conditions over the first five years, and the pretreatment train's adaptive response: the ferric chloride dose is adjusted between 6 and 15 mg per litre with temperature and turbidity, while ultrafiltration holds effluent turbidity below 0.1 NTU."
        },
        {
          src: "projects-swro-monthly-opex-components",
          alt: "Four stacked line charts over ten years: energy cost between about 1.1 and 2.0 million USD per month with seasonal swings, chemical cost between 33,000 and 41,000 USD, fixed cost stepping up from 150,000 to 187,000 USD, and failure and repair cost as erratic spikes of up to 86,000 USD.",
          caption: "Monthly operating expenditure by category over the first ten years. Energy dominates the operating budget, driven by higher pump duty in summer. Chemical, fixed and failure costs are comparatively small and stable."
        },
        {
          src: "projects-swro-cumulative-pretreatment-cost",
          alt: "Two curves on one plot: a solid nominal-cost curve rising from 64 million USD to about 1.1 billion USD by year 30, and a dashed curve discounted at 6 per cent per year reaching about 450 million USD.",
          caption: "Cumulative pretreatment system cost over the 30-year plant life. The nominal curve reaches roughly 1.1 billion USD by year 30. Discounted at a 6% real rate, the same cost stream is worth about 450 million USD in present terms."
        },
        {
          src: "projects-swro-equipment-reliability-weibull",
          alt: "Left panel: logarithmic plot of cumulative failure counts over 30 years for six equipment classes, ultrafiltration modules climbing highest. Right panel: Weibull survival curves showing the percentage of equipment still operating over time, dual-media filter vessels declining slowest and chemical pumps fastest.",
          caption: "Equipment reliability modelled by Weibull statistics for six asset classes. Ultrafiltration modules accumulate the most failure events because 640 of them are installed. Chemical pumps and ultrafiltration modules decline fastest, and the dual-media filter vessels last longest, with a median life of about 9 years."
        },
        {
          src: "projects-swro-energy-demand-and-price-trend",
          alt: "Dual-axis time series over 30 years: average energy consumption rising from about 15,000 to 24,000 MWh per month with strong seasonal swings, and electricity price rising from about 8 to 19 cents per kWh with 3 per cent annual escalation assumed.",
          caption: "Monthly energy consumption and electricity price over 30 years. Consumption rises with progressive pump wear and fouling. Combined with a modelled 3% annual price escalation, annual energy cost grows roughly threefold over the plant's life."
        },
        {
          src: "projects-swro-carbon-intensity-evolution",
          alt: "Line chart of 30 yearly data points rising from roughly 8.3 to 9.4 kilograms of CO₂ per cubic metre, with a dashed linear regression line and small dips at equipment-replacement years.",
          caption: "Carbon intensity of the pretreatment process over 30 years, rising from about 8.3 to 9.4 kg CO₂-equivalent per cubic metre despite an assumed decline in UAE grid emission factor, because energy demand from equipment wear and fouling grows faster than the grid decarbonises."
        },
        {
          src: "projects-swro-annual-opex-and-replacements-stacked",
          alt: "Stacked bar chart of 30 annual bars: energy as the largest component throughout, with purple spikes at years 7, 14, 21 and 28 from ultrafiltration membrane replacements and at years 10, 20 and 30 from dual-media filter media replacement.",
          caption: "Annual operating and capital-replacement cost over 30 years, rising from about 17 to 62 million USD a year with energy the largest part throughout. The spikes at years 7, 14, 21 and 28 are UF membrane replacements, and those at years 10, 20 and 30 are filter media."
        },
        {
          src: "projects-swro-membrane-separation-size-spectrum",
          alt: "Horizontal logarithmic particle-size scale from 0.0001 to over 100 microns, with stacked coloured boxes for reverse osmosis, nanofiltration, ultrafiltration, microfiltration and granular media filtration showing the size range each targets.",
          caption: "The multi-barrier logic behind the pretreatment train: each unit operation targets progressively finer particles, from granular media filtration at the coarse end down to reverse osmosis at 0.0001 micron, with ultrafiltration forming the absolute barrier before the RO stage."
        },
        {
          src: "projects-swro-global-water-stress-2030",
          alt: "World map showing projected water stress by 2030 on a colour scale from blue for low stress to red for extremely high stress, with large parts of the Middle East and North Africa shown in red.",
          caption: "Projected global water stress by 2030. Regions of extreme water vulnerability, including the Arabian Gulf, are where desalination infrastructure is expected to expand most, motivating this pretreatment design."
        },
        {
          src: "projects-swro-membrane-fouling-mechanisms",
          alt: "Four-panel schematic showing complete external pore blocking, internal pore blocking, internal pore blocking with multiple deposits, and cake-layer formation on a membrane surface.",
          caption: "The membrane fouling mechanisms the pretreatment train is designed against: pore blocking in its various forms and cake-layer formation, as covered in the companion review paper on reverse osmosis membranes."
        }
      ],
      pdfs: [
        { label: "Full technical report", href: "assets/docs/swro/swro-full-report.pdf" },
        { label: "Review paper: RO membrane technologies", href: "assets/docs/swro/ro-membrane-background-reading.pdf" }
      ]
    },
    {
      id: "project-01",
      title: "Advanced Anti-Roll Tank System",
      full: "Advanced Anti-Roll Tank System (ART3S)",
      field: "Marine simulation",
      line: "Real-world testing cut a vessel’s roll by 33% passively and 62% with active control.",
      org: "Mubadala Student Research Projects, NYU Abu Dhabi",
      summary: "A hydraulically controlled anti-roll tank for large vessels: port and starboard reservoirs whose water shifts out of phase with the ship's roll, evaluated as a passive U-tube tank and then with an actively actuated loop.",
      cover: "thumbs-projects-mubadala-ship-section-roll-still",
      sections: [
        {
          label: "Brief",
          text: [
            "Reduce the roll motion of large ships, the principal cause of passenger discomfort and cargo shifting.",
            "Deliver a water-tank system cheaper to maintain than bilge keels, fin stabilisers or ballast keels."
          ]
        },
        {
          label: "Contribution",
          text: [
            "Design lead of the [[eight-person]] team, with [[four]] supervisors, for [[11 months]].",
            "Secured the competitive Mubadala research grant that funded the project.",
            "Owned mechanical design and system integration of the tank structure, including SolidWorks models of [[200 to 800 m³]] tanks for ferry and car-carrier hulls.",
            "Modelled the tanks in Simulink. Control-law work was shared across the team.",
            "Led the team that delivered the tested prototype and presented it to members of Mubadala Investment Company and the Abu Dhabi Maritime Academy."
          ]
        },
        {
          label: "Approach",
          text: [
            "Modelled a passive U-tube tank and an actively controlled variant against an unstabilised baseline of [[±0.075 rad]] ([[±4.3°]]).",
            "Specified a Side-Power SMSPS90 hydraulic pump-motor as the actuator and a Dewesoft DS-GYRO3 IMU at up to [[1800 Hz]] for roll feedback.",
            "Conducted physical testing on an Eacam WL917 [[29 cm]] hull at the Abu Dhabi Maritime Academy and the NYU Abu Dhabi wave tank."
          ]
        },
        {
          label: "Outcome",
          text: [
            "In simulation the passive tank reduced roll amplitude from [[±0.075 rad]] to approximately [[±0.01 rad]], an [[85%]] reduction.",
            "Steady state was reached after approximately [[2,000 seconds]].",
            "Closing the loop with the hydraulic actuator reduced simulated roll below [[0.0016 rad]], exceeding a [[98%]] reduction.",
            "In real-world testing the prototype cut vessel roll by [[33%]] passively and [[62%]] with active control."
          ]
        }
      ],
      figures: [
        {
          src: "projects-mubadala-ship-roll-motion-diagram",
          alt: "Diagram of a ship annotated with its six degrees of freedom, with the roll axis highlighted.",
          caption: "Ship motion in six degrees of freedom. Roll, the side-to-side tilting, is the motion this project addresses, because it causes passenger discomfort and cargo shifting."
        },
        {
          src: "projects-mubadala-existing-stabilization-methods",
          alt: "Comparison of existing ship stabilisation methods, showing bilge keels, fin stabilisers and ballast keels.",
          caption: "Existing ship stabilisation methods, bilge keels, fin stabilisers and ballast keels, carry high maintenance costs and lose effectiveness in extreme conditions."
        },
        {
          src: "projects-mubadala-uncontrolled-roll-baseline",
          alt: "Time-history plot of unstabilised ship roll angle oscillating at about plus or minus 0.075 radians.",
          name: "Roll of a large container ship with no stabilisation",
          caption: "Unstabilised, a large container ship rolls at roughly ±0.075 radians (±4.3°) under typical wave conditions: the baseline this project reduces."
        },
        {
          src: "projects-mubadala-u-tube-tank-schematic",
          alt: "Schematic cross-section of a U-tube anti-roll tank, with port and starboard reservoirs joined by a lower duct.",
          caption: "The passive U-tube tank: port and starboard reservoirs whose liquid shifts out of phase with the ship’s roll to counteract it."
        },
        {
          src: "projects-mubadala-passive-short-term-response",
          alt: "Plot of ship roll and tank angle over the first seconds of the passive simulation, roll amplitude falling sharply as the tank moves out of phase.",
          caption: "The passive tank’s simulated transient response: roll amplitude drops to about ±0.01 radians, an 85% reduction, as the tank settles into counter-phase."
        },
        {
          src: "projects-mubadala-passive-long-term-settling",
          alt: "Long-duration plot of ship roll decaying towards steady state over several thousand seconds.",
          caption: "Long-term passive performance: roll decays and settles to steady state after roughly 2,000 seconds, with settling time tunable through tank damping."
        },
        {
          src: "projects-mubadala-system-architecture-flowchart",
          alt: "Flowchart of the active control loop from IMU sensing through the controller to the hydraulic actuator and the tank.",
          caption: "The active system’s control loop: an IMU senses roll, a controller computes the correction and a hydraulic actuator pumps water to create a counter-moment."
        },
        {
          src: "projects-mubadala-hydraulic-actuator-component",
          alt: "Product photograph and specification of the Side-Power SMSPS90 hydraulic pump-motor unit.",
          caption: "The Side-Power SMSPS90 hydraulic pump-motor selected as the actuator, chosen over pneumatic and electric alternatives for power density and marine reliability."
        },
        {
          src: "projects-mubadala-imu-sensor-component",
          alt: "Product photograph and specification of the Dewesoft DS-GYRO3 inertial measurement unit.",
          caption: "The Dewesoft DS-GYRO3 IMU, providing roll-angle and angular-velocity feedback at up to 1800 Hz for real-time actuator response."
        },
        {
          src: "projects-mubadala-active-control-results",
          alt: "Plot of ship roll under active control, the amplitude flattening to a near-zero trace.",
          name: "Roll under active hydraulic control",
          caption: "With active hydraulic control, simulated roll amplitude drops below 0.0016 radians, a greater than 98% reduction well beyond what the passive tank alone achieves."
        }
      ],
      clips: [
        {
          src: "assets/videos/mubadala/ship-tank-animation.mp4",
          poster: "video-posters-mubadala-ship-tank-animation",
          caption: "Ship roll (blue) against tank angle (red) over 3,000 seconds of simulation, showing the passive system settling after a single disturbance."
        },
        {
          src: "assets/videos/mubadala/mubadala-overview.mp4",
          poster: "video-posters-mubadala-mubadala-overview",
          caption: "The U-tube tank seen end-on, rolling with the ship and settling level."
        },
        {
          src: "assets/videos/mubadala/mubadala-assembly.mp4",
          poster: "video-posters-mubadala-mubadala-assembly",
          caption: "The U-tube tank installed in a container ship’s hull below the main deck, as the ship rolls and settles."
        },
        {
          src: "assets/videos/mubadala/solidworks-clip-1.mp4",
          poster: "video-posters-mubadala-solidworks-clip-1",
          caption: "A cutaway CAD view of the tank, with the plates inside the two legs moving in opposite directions."
        },
        {
          src: "assets/videos/mubadala/solidworks-clip-2.mp4",
          poster: "video-posters-mubadala-solidworks-clip-2",
          caption: "The same motion seen end-on, one plate rising as the other falls."
        }
      ]
    },
    {
      id: "project-02",
      title: "Savonius Turbine",
      full: "Traffic-Powered Savonius Wind Turbine",
      field: "Energy systems",
      line: "A turbine for passing traffic. Peak torque rose by 72% in CFD, and the 1:3 prototype self-started within 2 to 5 seconds at the roadside.",
      summary: "A vertical-axis turbine designed to harvest the vortices thrown off traffic moving in opposite directions either side of a central reservation. Optimised in ANSYS Fluent, then built and measured at 1:3 scale.",
      cover: "projects-savonius-prototype-final-test-rig",
      sections: [
        {
          label: "Brief",
          text: [
            "Design a vertical-axis turbine suited to the vortices shed by passing traffic.",
            "Target the flow generated by vehicles travelling in opposite directions either side of a central reservation."
          ]
        },
        {
          label: "Contribution",
          text: [
            "Selected the serrated Savonius from [[five]] concepts scored on power, noise, start-up torque and maintenance.",
            "Optimised the turbine geometry with the team.",
            "Fabricated a [[1:3]] scale carbon-fibre-reinforced FDM prototype."
          ]
        },
        {
          label: "Approach",
          text: [
            "Studied a [[45-degree]] helical twist, a [[124-degree]] blade arc and serrated leading edges in ANSYS Fluent within an [[8D]] domain.",
            "Bench-tested and road-tested the physical scale prototype as a separate exercise."
          ]
        },
        {
          label: "Outcome",
          text: [
            "In CFD the serrated leading edges and [[45-degree]] helical twist together gave [[72%]] higher peak torque and [[56%]] more power than the plain-blade baseline.",
            "In roadside testing the prototype self-started within [[2 to 5 seconds]], holding approximately [[2.67 V]] with spikes to [[10 V]] as vehicles passed. On the bench it peaked at [[5 to 7 V]].",
            "Full-scale output is projected at [[3 to 15 W]] at [[5 to 6 m/s]]."
          ]
        }
      ],
      figures: [
        {
          src: "projects-savonius-design-concept-comparison",
          alt: "Comparison table of five candidate turbine concepts, covering power, noise, start-up torque and maintenance among other points.",
          name: "Five turbine design concepts compared",
          caption: "Five turbine design concepts compared on power, noise, start-up torque and maintenance. The serrated Savonius was selected for its low-wind performance and self-starting capability."
        },
        {
          src: "projects-savonius-final-geometry-multiview",
          alt: "Multi-view CAD drawing of the final Savonius rotor showing its helical twist, serrated leading edge, blade arc and end plates with dimensions.",
          caption: "The optimised rotor geometry: end plates at 1.1× rotor diameter, a serrated leading edge, a 45° helical twist and a 124° blade arc, at 0.741 m diameter, 0.518 m stage height, with carbon-fibre blades."
        },
        {
          src: "projects-savonius-cfd-serration-mesh",
          alt: "ANSYS Fluent computational mesh around the turbine blade, with fine cells concentrated along the serrated leading edge.",
          caption: "The ANSYS Fluent mesh, refined around the serrated leading edge inside an 8D × 8D × 8D domain: the computational setup behind every CFD result that follows."
        },
        {
          src: "projects-savonius-cfd-moment-comparison",
          alt: "Line chart of moment against flow time for the serrated and non-serrated rotors, the serrated trace peaking substantially higher.",
          caption: "CFD torque over a 10-second simulation: the rotor with serrated leading edges and a 45-degree helical twist reaches a 72% higher peak torque than the plain-blade baseline."
        },
        {
          src: "projects-savonius-cfd-velocity-comparison",
          alt: "Line chart of rotor velocity against time for the serrated and non-serrated designs, the two traces almost overlapping.",
          caption: "Rotor velocity over time for both designs: near-identical curves confirm the added torque does not cost aerodynamic performance."
        },
        {
          src: "projects-savonius-prototype-second-iteration",
          alt: "Photograph of the second 3D-printed Savonius rotor prototype in dark carbon-filled filament, held during assembly.",
          caption: "The second-generation 3D-printed prototype in carbon-filament PLA, refined after CFD showed the first iteration’s blade walls were 25% too thick."
        },
        {
          src: "projects-savonius-prototype-final-test-rig",
          alt: "Photograph of the finished 1:3 scale Savonius turbine mounted on a test stand with its generator and electronics enclosure below the rotor.",
          name: "The final 1:3-scale prototype on its test stand",
          caption: "The final 1:3-scale prototype on its test stand with generator, electronics enclosure and vibration-damping mounts, ready for bench and field testing."
        },
        {
          src: "projects-savonius-bench-test-apparatus",
          alt: "Photograph of the bench test rig with a multimeter, anemometer and datalogger wired to the turbine prototype.",
          caption: "The bench-test setup: multimeter, anemometer and datalogger measuring electrical output against controlled airflow up to 5–6 m/s."
        },
        {
          src: "projects-savonius-bench-test-voltage-curves",
          alt: "Chart of nine overlaid voltage-against-time traces from bench testing, each rising sharply within a few seconds to a five to seven volt peak.",
          caption: "Nine overlaid bench-test runs: consistent start-up within 2–5 seconds and peak voltages of 5–7 V, confirming repeatable self-starting performance."
        },
        {
          src: "projects-savonius-road-test-results",
          alt: "Chart of roadside voltage against time, a low baseline interrupted by sharp spikes each time a vehicle passes.",
          caption: "Roadside field data: a baseline of about 2.7 V with spikes to 10 V as vehicles pass, confirming the turbine really does harvest traffic-induced vortices."
        }
      ]
    },
    {
      id: "project-03",
      title: "5th Corner Residential Building",
      field: "Civil design",
      line: "Column schedules and take-off automated from over 30 minutes to under one minute, across all 84 columns.",
      summary: "A four-storey reinforced-concrete residential building model and coordinated drawing package for a hot-arid Abu Dhabi context: architecture, structure, façade and schedules held in one Revit model.",
      cover: "projects-civil-exterior-corner-dusk-render",
      sections: [
        {
          label: "Brief",
          text: [
            "Produce a coordinated architectural and structural design package for a multifamily residential building.",
            "Total floor area of approximately [[928 m²]] across [[four storeys]]."
          ]
        },
        {
          label: "Contribution",
          text: [
            "Produced the AutoCAD and Revit models and coordinated the structural documentation.",
            "Automated the structural column schedule into Excel."
          ]
        },
        {
          label: "Approach",
          text: [
            "Sized every structural member by SAP2000 finite-element analysis to [[ACI 318]], with the column grid set to a factored axial load of [[793 kN]] per column.",
            "Extracted Revit parameters through Dynamo and ran Revit interference checks."
          ]
        },
        {
          label: "Outcome",
          text: [
            "Automated the schedule and quantity take-off for all [[84 columns]], reducing the process from over [[30 minutes]] by hand to under [[one minute]].",
            "Resolved [[15]] slab-to-beam conflicts to produce a clash-free BIM model.",
            "Comparing the façade options helped keep embodied carbon within the target, at [[273 kgCO₂e/m²]] against a range of [[300 to 600 kgCO₂e/m²]]."
          ]
        }
      ],
      figures: [
        {
          src: "projects-civil-site-context",
          alt: "Site view of the four-storey 5th Corner residential building set in landscaped grounds, with planting and paving around it.",
          caption: "5th Corner in its landscape setting: a four-storey residential building with a total floor area of 928 m², designed for the UAE’s hot arid climate, with green space, landscape integration and careful site placement."
        },
        {
          src: "projects-civil-architectural-floor-plan",
          alt: "Coloured architectural floor plan on a lettered and numbered grid, with bedrooms, reception, dining, kitchen, bathrooms, lobby and maid’s quarters labelled.",
          caption: "Architectural floor plan showing the functional layout across the grid (A–D, rows 1–5): master and guest bedrooms, reception, dining, kitchen, bathrooms, entrance lobby and maid’s quarters, reflecting coordinated programme planning and circulation."
        },
        {
          src: "projects-civil-structural-grid-plan",
          alt: "Structural plan drawing of columns at grid intersections with beams drawn between them, no architectural walls shown.",
          caption: "Structural plan showing the column–beam grid: columns at the grid intersections, beams spanning between them, coordinated with the architectural layout as the basis for load distribution across all four storeys."
        },
        {
          src: "projects-civil-sap2000-fe-mesh",
          alt: "SAP2000 finite-element shell mesh of a floor slab, with column and beam supports marked at the grid points.",
          caption: "SAP2000 shell-element mesh of the floor slab with its column and beam supports, used to calculate the design actions: 180 kN maximum column reaction, 63.3 kN·m beam moment and 31.5 kN·m/m slab moment on the main span."
        },
        {
          src: "projects-civil-dynamo-bim-automation",
          alt: "Dynamo visual-programming graph of connected nodes reading Revit column parameters and exporting them to an Excel file.",
          name: "Dynamo graph writing column data from Revit to Excel",
          caption: "Dynamo graph extracting structural column parameters straight from the Revit model and writing them to Excel, automating the schedule and removing manual copy-paste error from the take-off."
        },
        {
          src: "projects-civil-embodied-carbon-breakdown",
          alt: "Chart breaking embodied carbon down by construction type, with exterior masonry walls the largest share at 46 per cent.",
          caption: "Embodied carbon by construction type: 300 mm masonry exterior walls dominate at 46% (about 117 tCO₂e), concrete floors and slabs 24%, interior partitions 11%, for a total intensity of 273 kgCO₂e/m², under the 300–600 kgCO₂e/m² target range."
        },
        {
          src: "projects-civil-exterior-elevation-final",
          alt: "Exterior render of the finished residential building: light masonry façade, regular windows, balconies with metal railings and a flat parapet roof.",
          caption: "The completed exterior elevation: clean façade planes in light masonry, regular window openings, a flat roof with parapet, metal balcony railings and integrated landscaping, a design responsive to desert climate and regional context."
        },
        {
          src: "projects-civil-balcony-interior-detail",
          alt: "Render of a balcony with metal railings and a sliding glass door, looking out over planting on the site.",
          caption: "A balcony showing the transition from interior to landscape: concrete structure, metal railings, a sliding glass door and a view out to the planted site beyond."
        },
        {
          src: "projects-civil-isometric-site-view",
          alt: "Isometric render of the whole building on its landscaped site, seen from above at an angle.",
          caption: "Isometric view of the building on its landscape context, confirming the coherence of the architectural, structural and environmental design intent."
        },
        {
          src: "projects-civil-exterior-corner-dusk-render",
          alt: "Dusk exterior render of the building's street-facing corner, with a sweeping timber-slat canopy wrapping the upper balconies above a perforated brick-lattice podium, EV charging bays and cycle parking on the street below.",
          caption: "The street-facing corner at dusk: a sweeping timber-slat canopy wraps the upper balconies above a perforated brick-lattice podium, with EV charging bays, cycle parking and ground-floor seating integrated at street level."
        },
        {
          src: "projects-civil-aerial-waterfront-render",
          alt: "Aerial daytime render of the building on its waterfront site, showing the full perforated brick-lattice facade, rooftop terrace and landscaped grounds running down to the water's edge.",
          caption: "An aerial view of the building on its waterfront site, showing the perforated brick-lattice facade, rooftop terrace and the landscaped grounds running down to the water's edge."
        }
      ],
      pdfs: [
        { label: "Design report", href: "assets/docs/civil/civil-engineering-design-report.pdf" }
      ]
    },
    {
      id: "project-05",
      title: "TEC Refrigerator",
      full: "Compressor-Less Thermoelectric Refrigerator",
      field: "Thermal systems",
      line: "A fridge with no compressor. The cabin went from 27°C to a stable 10°C in 24 minutes.",
      summary: "A compact compressor-less refrigerator built around thermoelectric (Peltier) modules driven in parallel, with Arduino sensing and closed-loop PWM control.",
      cover: "projects-tec-circuit-implementation",
      sections: [
        {
          label: "Brief",
          text: [
            "Design and prototype a compact compressor-less refrigerator.",
            "Substitute thermoelectric cooling for a vapour-compression cycle."
          ]
        },
        {
          label: "Contribution",
          text: [
            "Worked on the cooling architecture in a team of [[seven]].",
            "Implemented Arduino-based sensing and closed-loop control."
          ]
        },
        {
          label: "Approach",
          text: [
            "Drove dual TEC modules in parallel from a [[12 V]] supply at approximately [[9.7 A]], drawing about [[116 W]].",
            "Used DS18B20 sensing with PWM-driven MOSFET switching and CPU-cooler heatsink and fan stacks on both faces.",
            "Provided an OLED and rotary-encoder interface for setpoint and duty-cycle adjustment.",
            "Held the setpoint within the [[±0.5°C]] accuracy of the sensor with closed-loop PID on Arduino."
          ]
        },
        {
          label: "Outcome",
          text: [
            "The cabin cooled from a [[27°C]] ambient start to a stable [[10°C]] in [[24 minutes]].",
            "Frost formed on the cold-side heatsink throughout the test."
          ]
        }
      ],
      figures: [
        {
          src: "projects-tec-system-schematic",
          alt: "Wiring schematic of the refrigerator control system, showing the Arduino, two thermoelectric modules, MOSFET drivers, temperature sensor, encoder and display.",
          caption: "The full system schematic: dual TEC modules in parallel, Arduino UNO control, DS18B20 temperature sensing, PWM-driven MOSFET switching and a rotary-encoder and OLED user interface."
        },
        {
          src: "projects-tec-circuit-implementation",
          alt: "Photograph of the assembled control circuit on a breadboard, with an Arduino, two MOSFET driver modules and a wiring harness.",
          caption: "The implemented circuit: Arduino, dual MOSFET modules, breadboard and the wiring harness that turns the schematic into a working control system."
        },
        {
          src: "projects-tec-electronics-enclosure",
          alt: "Photograph of the electronics enclosure fitted to the top of the refrigerator, with a CPU cooler fan and routed internal wiring.",
          caption: "The electronics enclosure mounted on top of the unit, with its own CPU-cooler fan for heat dissipation and organised internal wiring."
        },
        {
          src: "projects-tec-control-interface",
          alt: "Close-up of the small OLED display showing live temperature, setpoint and duty cycle, with the rotary encoder beside it.",
          caption: "The rotary encoder and OLED display working together: live temperature, setpoint and PWM duty cycle, all adjustable by hand."
        },
        {
          src: "projects-tec-power-supply",
          alt: "Photograph of the bench power supply feeding the unit, its display showing the supply voltage and current.",
          caption: "The 12 V bench power supply delivering the current needed to run both TEC modules, the fans and the control electronics."
        },
        {
          src: "projects-tec-tec-module-integration",
          alt: "Photograph of a square thermoelectric Peltier module with its leads wired into a MOSFET switching module.",
          caption: "A thermoelectric (Peltier) module during development, wired directly into its MOSFET switching stage: the solid-state core of the whole system."
        },
        {
          src: "projects-tec-ice-formation-proof",
          alt: "Photograph of frost and ice built up across the fins of the cold-side heatsink inside the unit.",
          caption: "Frost and ice forming on the cold-side heatsink during operation: direct physical proof the TEC stack is pulling the interior well below ambient."
        },
        {
          src: "projects-tec-thermal-scan-interior",
          alt: "Thermal camera image of the refrigerator interior, with a colour gradient from the cold heatsink out across the cabin.",
          caption: "A thermal-camera scan of the interior showing the cooling gradient across the cabin."
        },
        {
          src: "projects-tec-final-assembly",
          alt: "Photograph of the finished compressor-less refrigerator standing on its legs, with twin fan and heatsink stacks on top.",
          caption: "The completed unit: a vertically oriented cabinet, dual fan and heatsink assemblies on top, the rear electronics enclosure and structural legs for airflow clearance."
        }
      ]
    },
    {
      id: "project-12",
      title: "Modular Golf Putter",
      full: "Modular Golf Putter with Magnetic Weight System",
      field: "Product design",
      line: "Three design cycles led to a putter whose balance changes by swapping magnetic weights.",
      summary: "A golf putter with a modular, magnetically attached weight system and a refined centre-of-gravity placement, designed across three iterations to improve stroke control and allow customisation.",
      cover: "projects-golf-putter-design-3-prototype",
      sections: [
        {
          label: "Brief",
          text: [
            "Design and prototype a golf putter with modular weight distribution.",
            "Optimise centre-of-gravity placement, face stability and stroke consistency.",
            "Design the geometry to rules-conforming dimensions."
          ]
        },
        {
          label: "Contribution",
          text: [
            "Led the complete mechanical design across [[three]] iterative cycles.",
            "Carried out design-for-manufacture analysis, material selection, magnet-pocket geometry optimisation and tolerance stack-up analysis.",
            "Prototyped the head, weights and shaft by FDM printing and produced dimensioned drawings for all [[five]] components."
          ]
        },
        {
          label: "Approach",
          text: [
            "Modelled the assembly in SolidWorks with tolerance callouts, TRUE radius specifications and magnet-pocket geometry.",
            "Designed the modular weight system around [[22]] neodymium magnets ([[10 mm]] diameter, [[2 mm]] height).",
            "Selected aluminium 6061-T6 for the weights in place of the initially specified titanium, and Apollo [[36-inch]] steel for the shaft, drawn at [[800.10 mm]] long."
          ]
        },
        {
          label: "Outcome",
          text: [
            "Produced a functional prototype with a [[124.29 mm]] face length. The whole putter, including magnets and the [[70 g]] grip, has a mass of [[702.14 g]] in the central-weight configuration and [[695.63 g]] in the toe-weight configuration.",
            "At [[50-unit]] volume the parts total [[USD 312.86]], reaching [[USD 426.93]] per unit after a [[20%]] assembly fee and the [[USD 51.50]] grip.",
            "Built as a single piece the same assembly reaches [[USD 6,970.80]], approximately [[16 times]] the per-unit cost, largely because the [[USD 2,000]] mould charge has no production run to amortise across."
          ]
        }
      ],
      figures: [
        {
          src: "projects-golf-putter-putter-head-drawing",
          alt: "Detailed engineering drawing of the putter head from front, side and top views with dimensioned magnet-pocket locations, plumber-neck profile and sole details, alongside two shaded isometric renders.",
          caption: "Putter head detail drawing with full orthographic tolerancing: a 124.29 mm face length with TRUE radius callouts (R3.00, R7.51, R5.51, R7.94, R4.83), the plumber-neck profile and the integrated magnet-pocket geometry."
        },
        {
          src: "projects-golf-putter-bill-of-materials",
          alt: "Technical assembly drawing with isometric views of the putter head, shaft, two weight assemblies and magnets, plus a parts table listing quantities and part numbers.",
          caption: "Assembly drawing and parts list identifying the five major components: putter head, shaft (Apollo 36-inch steel, drawn at 800.10 mm long), central weight, toe weight and 22 neodymium magnets (10 mm diameter, 2 mm height)."
        },
        {
          src: "projects-golf-putter-central-weight-drawing",
          alt: "Technical drawing of the central weight showing a top view with magnet-pocket dimensions, a side profile view, and detailed magnet-pocket geometry with radius callouts.",
          caption: "Central weight assembly: an aluminium body 121.25 mm long with a symmetrical curved underside, magnet pockets on the mounting surface, and a 15.24 mm foot radius."
        },
        {
          src: "projects-golf-putter-toe-weight-drawing",
          alt: "Engineering drawing of the toe weight with multiple views including a top profile showing the curved shape, a side view with edge-radius callouts, and magnet-pocket detail.",
          caption: "Toe weight assembly: a curved aluminium design 121.25 mm long with radii of 3.73, 15.24, 24.27 and 120.03 mm, and magnet pockets positioned symmetrically for magnetic retention against the putter head."
        },
        {
          src: "projects-golf-putter-design-1-prototype",
          alt: "Photograph of a white 3D-printed golf putter head next to a coin for scale, showing a compact blade design and a circular toe-weight attachment stamped with the number 10.",
          caption: "First iteration prototype: a compact 3D-printed blade with a slim plumber neck and a screw-in circular toe weight, photographed next to a coin for scale."
        },
        {
          src: "projects-golf-putter-design-2-prototype",
          alt: "Photograph of a black 3D-printed putter head and shaft on a cardboard surface, with Bogey King engraved on the sole.",
          caption: "Second iteration, submitted at the midterm: an enlarged head (1.1x scale-up from Design 1) with a more robust plumber neck and a smooth sole, introducing a magnetic weight-attachment system in place of the screw-in toe weight."
        },
        {
          src: "projects-golf-putter-design-3-prototype",
          alt: "Photograph of a black putter head on a cardboard surface with two silver magnets visible on its underside, one towards the heel and one towards the toe.",
          caption: "Final putter head with the dual-magnet retention system: pockets on both the heel and toe sides hold the modular weight assemblies in reliable alignment during the stroke."
        },
        {
          src: "projects-golf-putter-weight-assemblies-with-magnets",
          alt: "Photograph of two curved 3D-printed weight pieces, one white and one red, each with circular magnet pockets and mounting holes visible on a cardboard surface.",
          caption: "The interchangeable weight assemblies: white and red 3D-printed pieces with embedded neodymium magnets, swapped in and out of the putter head to retune centre-of-gravity placement."
        },
        {
          src: "projects-golf-putter-final-prototype-head-white",
          alt: "Photograph of the completed white-and-black 3D-printed putter head, marked Bogey King, mounted on the black shaft, resting against a cardboard box next to a green cutting mat.",
          caption: "The completed prototype head with the white-and-black finish, its central magnet pockets and the plumber-neck-to-shaft joint visible from above."
        },
        {
          src: "projects-golf-putter-final-prototype-head-red",
          alt: "Photograph of a second completed putter head finished in red and black, marked Bogey King, resting on a cardboard box beside the white toe-weight component.",
          caption: "A second completed head finished in red and black, shown alongside the white toe-weight piece, illustrating the colour-coded weight-swap system."
        },
        {
          src: "projects-golf-putter-final-prototype-assembled-club",
          alt: "Photograph of the fully assembled putter held upright by its grip, shown at full length from grip to head in a workshop setting.",
          caption: "The fully assembled club, held at full length from grip to head, in the manufacturing workshop where it was built."
        }
      ],
      pdfs: [
        { label: "Full report", href: "assets/docs/golf-putter/final-report.pdf" },
        { label: "Putter head drawing", href: "assets/docs/golf-putter/putter-head.pdf" },
        { label: "Shaft drawing", href: "assets/docs/golf-putter/shaft.pdf" },
        { label: "Central weight drawing", href: "assets/docs/golf-putter/central-weight.pdf" },
        { label: "Toe weight drawing", href: "assets/docs/golf-putter/toe-weight.pdf" },
        { label: "Magnet specification", href: "assets/docs/golf-putter/magnet.pdf" },
        { label: "Bill of materials", href: "assets/docs/golf-putter/bill-of-materials.pdf" }
      ]
    },
    {
      id: "project-06",
      title: "Indoor Wireless Link Design",
      full: "Indoor Wireless Link Design with Helmholtz PDEs",
      field: "Numerical PDEs",
      line: "The best of four router positions covers about 40% of the desk area, roughly 13 times the worst corner.",
      summary: "A finite-element Helmholtz study of indoor transmitter placement, run at 2.4 GHz under reflective and partially absorbing wall conditions and scored on desk-area coverage.",
      cover: "projects-pde-best-transmitter-position",
      sections: [
        {
          label: "Brief",
          text: [
            "Identify a transmitter position that maximises simulated wireless coverage across a target desk area.",
            "Evaluate placement under differing wall-reflectivity assumptions."
          ]
        },
        {
          label: "Contribution",
          text: [
            "Developed the FEM setup and mesh analysis with the supporting numerical and analytical solution work.",
            "Ran the MATLAB simulations across transmitter positions and produced the model documentation."
          ]
        },
        {
          label: "Approach",
          text: [
            "Derived a scalar Helmholtz model from Maxwell's equations.",
            "Compared 2D source locations under reflective and partially absorbing boundaries."
          ]
        },
        {
          label: "Outcome",
          text: [
            "Across [[four]] simulated router locations the best placement achieved approximately [[40%]] desk coverage.",
            "That is approximately [[13 times]] the coverage of the worst corner only, which reached [[3.1%]]. The other two positions reached [[19.1%]] and [[14.6%]]."
          ]
        }
      ],
      figures: [
        {
          src: "projects-pde-room-geometry-setup",
          alt: "Plan of the five by four metre room showing a metal cabinet, the desk target region and four numbered candidate transmitter positions.",
          caption: "The 5 m × 4 m room domain, with a metal cabinet, the desk target region and four candidate transmitter positions marked."
        },
        {
          src: "projects-pde-ideal-free-space-reference",
          alt: "Normalised field map for the idealised free-space case, with a smooth radial field and no interference pattern.",
          caption: "Idealised free-space reference case: with no walls and no obstacles, a router in the middle of the desk reaches 67.5% coverage."
        },
        {
          src: "projects-pde-reflective-walls-field-maps",
          alt: "Grid of four normalised field maps, one per transmitter position, each showing pronounced standing-wave interference from fully reflective walls.",
          caption: "Field coverage at all four positions with fully reflective walls: strong standing-wave interference patterns, with every position clustering around 72–76% coverage."
        },
        {
          src: "projects-pde-reflective-walls-coverage-chart",
          alt: "Bar chart of desk coverage for the four transmitter positions under reflective walls, with all four bars at a similar height.",
          caption: "Desk coverage under fully reflective walls: all four positions perform almost identically at roughly 72–76%, since reflections redistribute energy regardless of placement."
        },
        {
          src: "projects-pde-absorbing-walls-field-maps",
          alt: "Grid of four normalised field maps under partially absorbing walls, smoother than the reflective case and visibly weaker away from the source.",
          caption: "Field coverage under partially absorbing, realistic walls: coverage now ranges from 3.1% to 39.8% depending on transmitter position."
        },
        {
          src: "projects-pde-absorbing-walls-coverage-chart",
          alt: "Bar chart of desk coverage for the four transmitter positions under absorbing walls, one bar far taller than the rest.",
          caption: "Desk coverage under absorbing walls: the central position (Pos 2) is the clear winner at 39.8%, against as little as 3.1% in a corner."
        },
        {
          src: "projects-pde-threshold-comparison-5pct",
          alt: "Grouped bar chart comparing absorbing and reflective wall coverage at each transmitter position, using a five per cent field threshold.",
          caption: "Coverage compared at a relaxed 5% field threshold: absorbing-wall coverage rises at every position and closes much of the gap to reflective walls, drawing level at Position 2."
        },
        {
          src: "projects-pde-threshold-comparison-10pct",
          alt: "Grouped bar chart comparing absorbing and reflective wall coverage at each transmitter position, using a ten per cent field threshold.",
          caption: "Coverage compared at the stricter 10% threshold: absorbing walls substantially underperform reflective walls at every position, with the central one coming closest."
        },
        {
          src: "projects-pde-best-transmitter-position",
          alt: "Normalised field map for the selected central transmitter position under partially absorbing boundaries, with the strongest field across the desk region.",
          caption: "The recommended placement, Position 2 at (2.5 m, 2.0 m), with its full field map: the best realistic coverage under absorbing-wall conditions."
        }
      ],
      pdfs: [
        { label: "Project report", href: "assets/docs/pde/pde-project-report.pdf" }
      ]
    },
    {
      id: "project-09",
      title: "PCA Study of Bike Rentals",
      full: "PCA Study of Bike Rentals and Temperature",
      field: "Data analysis",
      line: "Across 731 days, one component captures 81% of the variance in temperature and rental demand.",
      summary: "A principal-component analysis of 731 days of Capital Bikeshare data against daily temperature, including a comparison of covariance estimators.",
      cover: "projects-pca-pca-scores-plot",
      sections: [
        {
          label: "Brief",
          text: [
            "Examine the shared variation between temperature and daily bike-rental demand.",
            "Use a public [[731-day]] Capital Bikeshare dataset."
          ]
        },
        {
          label: "Contribution",
          text: [
            "Performed the principal-component analysis.",
            "Carried out the supporting treatment of covariance estimators and resampling evidence."
          ]
        },
        {
          label: "Approach",
          text: [
            "Cleaned and standardised the temperature and rental variables.",
            "Compared covariance and correlation views and evaluated PCA outputs against empirical CDF results."
          ]
        },
        {
          label: "Outcome",
          text: [
            "PC1 captured [[81%]] of the variance.",
            "The analysis identified a strong positive correlation between temperature and rental demand."
          ]
        }
      ],
      figures: [
        {
          src: "projects-pca-raw-distributions",
          alt: "Two histograms side by side, one of daily temperature and one of total daily bike rentals, in their original units.",
          name: "Raw distributions of daily temperature and bike rentals",
          caption: "Raw distributions of daily temperature, spanning 2.4 to 35.3 degrees Celsius across 731 days, and of total bike rentals (22–8,714 trips), before any transformation."
        },
        {
          src: "projects-pca-standardized-distributions",
          alt: "Two histograms of the same variables after standardisation, both centred on zero with similar spread.",
          caption: "Standardised z-score distributions after centring and scaling: both variables now symmetric around zero with comparable spread."
        },
        {
          src: "projects-pca-scatter-raw",
          alt: "Scatter plot of daily temperature against total bike rentals, sloping upward with wide scatter.",
          caption: "Raw temperature against total rentals across 731 days: a clear positive trend with substantial day-to-day scatter."
        },
        {
          src: "projects-pca-scatter-standardized",
          alt: "Scatter plot of the standardised variables, centred on the origin with an elongated diagonal cloud.",
          caption: "Standardised temperature against standardised rentals: the same positive trend, now centred at the origin with a dominant diagonal direction (PC1)."
        },
        {
          src: "projects-pca-eigenvalue-scree-plot",
          alt: "Plot of the two eigenvalues under both covariance estimators, the first far larger than the second.",
          caption: "Eigenvalues under the unbiased and biased covariance estimators: λ₁ = 1.6275 (81.37% of variance) and λ₂ = 0.3725 (18.63%), confirming Bessel’s correction scales eigenvalues uniformly without changing their directions."
        },
        {
          src: "projects-pca-pca-loading-vectors",
          alt: "Plot of the principal-component loading vectors for temperature and rentals on the first two components.",
          caption: "PC1 and PC2 loadings for temperature and rentals: equal loadings of 0.7071 on PC1 show both variables contribute equally to the dominant mode."
        },
        {
          src: "projects-pca-pca-scores-plot",
          alt: "Scatter plot of principal-component scores for 731 days, stretched out along the first component axis.",
          caption: "PCA scores for all 731 days: an elongated scatter along PC1 that cleanly separates warm, high-rental days from cold, low-rental days."
        },
        {
          src: "projects-pca-dimension-choice",
          alt: "Scree plot of explained variance by component, with a threshold line at eighty per cent crossed by the first component alone.",
          caption: "Scree plot showing PC1 explains 81.37% of the variance, comfortably past the 80% threshold and justifying a single principal component (k = 1)."
        },
        {
          src: "projects-pca-dimension-stability",
          alt: "Line plot of the variance explained by the first principal component against sample size, flattening out after roughly two hundred days.",
          caption: "Stability of PC1’s explained variance as the sample grows from 30 to 731 days: the roughly 81% split settles after about 200 days."
        },
        {
          src: "projects-pca-convergence-experiments",
          alt: "Panel of convergence plots for the sample mean, the covariance entries and the leading eigenvalue against increasing sample size.",
          name: "Convergence of the sample mean, covariance and eigenvalue",
          caption: "Convergence of the sample mean, covariance and leading eigenvalue towards their population values as the sample grows: the eigenvalue settles at 1.6275 after about 600 days."
        }
      ],
      pdfs: [
        { label: "Project report", href: "assets/docs/pca/data-analysis-project-report.pdf" }
      ]
    },
    {
      id: "project-08",
      title: "Advanced Motorised Wheelchair",
      field: "Mobility",
      line: "A seating platform that raises the accommodated user stature from 5 ft 9 to 6 ft 5.",
      summary: "A customisable seating-platform concept that widens the accommodated range of user statures on a motorised wheelchair.",
      cover: "video-posters-wheelchair-assembly-exploded-view",
      sections: [
        {
          label: "Brief",
          text: [
            "Improve the adjustability of a motorised-wheelchair seating platform.",
            "Accommodate a wider range of user statures."
          ]
        },
        {
          label: "Contribution",
          text: [
            "Conceived the adjustable seating concept.",
            "Prepared the finite-element analysis of the platform."
          ]
        },
        {
          label: "Approach",
          text: [
            "Widened the seat [[150 mm]] in each direction on a lockable sliding mechanism.",
            "Analysed the platform under a [[750 N]] ([[76.5 kg]] equivalent) applied load.",
            "Fixed the seat and pins for the backrest study, and the backrest and pin bases for the seat study."
          ]
        },
        {
          label: "Outcome",
          text: [
            "Raised the accommodated user-stature cap from [[5 ft 9]] to [[6 ft 5]].",
            "Backrest study returned a maximum stress of [[0.729 MPa]] and a maximum displacement of [[0.01787 mm]].",
            "Seat study returned a maximum stress of [[1.257 MPa]] and a maximum displacement of [[0.0009305 mm]], both well below the [[620.4 MPa]] yield strength of the Alloy Steel SS modelled."
          ]
        }
      ],
      figures: [
        {
          src: "projects-wheelchair-backrest-stress-and-displacement-results",
          alt: "Wireframe and colour-mapped finite-element model showing stress concentration at the base connection points, with a stress legend from 9.156e-05 to 7.291e+05 N per square metre and supporting data tables.",
          caption: "Von Mises stress across the backrest and support assembly under a 750 N applied load: a maximum stress of 0.729 MPa and a resulting maximum displacement of 0.01787 mm, both far below the material's yield point."
        },
        {
          src: "projects-wheelchair-backrest-displacement-fea",
          alt: "Colour-mapped 3D model of the backrest structure showing displacement magnitude from blue at no deformation to red at maximum deformation near the top.",
          caption: "Backrest displacement under the 750 N test load: maximum displacement of 0.01787 mm, concentrated at the top of the backrest structure."
        },
        {
          src: "projects-wheelchair-backrest-strain-fea",
          alt: "Colour-mapped backrest model showing equivalent strain magnitude from blue at minimum strain to red at maximum strain, with a legend ranging from 1.539e-10 to 2.019e-06.",
          caption: "Equivalent strain distribution on the backrest under the 750 N load, concentrated in the support regions and well within the elastic range of Alloy Steel SS."
        },
        {
          src: "projects-wheelchair-backrest-mesh-properties",
          alt: "Table showing mesh information for the backrest finite-element study, including mesh type, element sizes, quality metrics and aspect-ratio statistics.",
          caption: "The backrest finite-element mesh: a blended curvature-based solid mesh with 32,155 nodes and 17,660 elements, high quality throughout with 0% distorted elements."
        },
        {
          src: "projects-wheelchair-backrest-loads-and-fixtures",
          alt: "Table and 3D model images showing load-application points highlighted in blue and fixed-geometry constraint points on the backrest and linking structure.",
          caption: "Boundary conditions for the backrest study: gravity plus a 750 N normal force applied across 148 faces, reacted through fixed constraints on the seat and pins."
        },
        {
          src: "projects-wheelchair-backrest-applied-loads",
          alt: "3D model showing load-application areas highlighted in magenta for gravity and cyan for the normal force on the backrest faces.",
          caption: "Applied loads for the backrest analysis: gravity and a 750 N normal force distributed across the backrest's contact surface."
        },
        {
          src: "projects-wheelchair-seat-displacement-fea",
          alt: "Colour-mapped 3D model of the seat structure showing displacement magnitude from blue at fixed regions to red at maximum deformation near the seat edges.",
          caption: "Seat-study displacement under the 750 N load: a maximum displacement of 0.0009305 mm, concentrated at the seat-platform edges."
        },
        {
          src: "projects-wheelchair-seat-load-fixture",
          alt: "Table and 3D model with the two loaded faces, seat and backrest, highlighted in cyan, listing a 750 N normal force.",
          caption: "Applied load for the seat study: a 750 N normal force across two faces, the seat and the backrest."
        },
        {
          src: "projects-wheelchair-seat-fixtures-and-reactions",
          alt: "Table showing multiple fixture constraints on the seat-assembly model and the resulting reaction-force magnitudes at each constraint point.",
          caption: "Boundary conditions and reaction forces for the seat study: three fixed constraints distribute the 750 N load, with the largest reaction (594.8 N) at the backrest attachment."
        }
      ],
      clips: [
        {
          src: "assets/videos/wheelchair/seat-vertical-movement.mp4",
          poster: "video-posters-wheelchair-seat-vertical-movement",
          name: "Vertical adjustment of the seat platform",
          caption: "A SolidWorks motion study of the seat platform's vertical adjustment."
        },
        {
          src: "assets/videos/wheelchair/seat-horizontal-movement.mp4",
          poster: "video-posters-wheelchair-seat-horizontal-movement",
          name: "Horizontal sliding of the seat platform",
          caption: "A SolidWorks motion study showing the seat platform's horizontal sliding range, the mechanism behind the 150 mm lateral adjustment."
        },
        {
          src: "assets/videos/wheelchair/assembly-exploded-view.mp4",
          poster: "video-posters-wheelchair-assembly-exploded-view",
          name: "Exploded view of the backrest and support links",
          caption: "An exploded-view animation showing the spatial relationship of the backrest and support-link components."
        },
        {
          src: "assets/videos/wheelchair/assembly-collapse-motion.mp4",
          poster: "video-posters-wheelchair-assembly-collapse-motion",
          caption: "The exploded parts of the seating platform coming back together."
        }
      ],
      pdfs: [
        { label: "Backrest FEA report", href: "assets/docs/wheelchair/backrest-test.pdf" },
        { label: "Seat study FEA report", href: "assets/docs/wheelchair/seat-study.pdf" }
      ]
    },
    {
      id: "project-10",
      title: "Quantum Computing Feasibility Assessment",
      field: "Advanced computation",
      line: "The only work presented to a 25-member international Hyundai NGV panel in South Korea.",
      summary: "An independently produced feasibility assessment and technology roadmap for quantum computing in next-generation systems, prepared for Hyundai NGV in South Korea.",
      cover: "projects-quantum-ibm-quantum-roadmap",
      whole: true,
      sections: [
        {
          label: "Brief",
          text: [
            "Assess whether quantum computing could improve the efficiency of next-generation systems.",
            "Frame the assessment around multi-physics computation."
          ]
        },
        {
          label: "Contribution",
          text: [
            "Independently produced the assessment and technology roadmap, with a poster for the sponsor.",
            "Investigated implementation strategies and technical feasibility."
          ]
        },
        {
          label: "Approach",
          text: [
            "Synthesised quantum-computing and advanced-computation applications into feasibility and implementation conclusions for the sponsor.",
            "Structured the deliverable around fundamentals, applicable algorithms and a technology roadmap."
          ]
        },
        {
          label: "Outcome",
          text: [
            "The assessment was the only work presented to a [[25-member]] international Hyundai NGV panel in South Korea.",
            "The assessment earned Hyundai NGV industry recognition and a grant, which funded Urban Air Mobility research at the Energy and Propulsion Lab.",
            "The output was an assessment document rather than an experimental result."
          ]
        }
      ],
      figures: [
        {
          src: "projects-quantum-qubit-superposition-states",
          alt: "Diagram of qubit states with a nucleus and valence electron shown in three configurations: qubit equals 0, qubit equals 1, and qubit equals a superposition of both.",
          caption: "Qubit superposition states: ground state, excited state, and a superposition of both, the physical basis for a quantum computer's ability to explore multiple possibilities simultaneously."
        },
        {
          src: "projects-quantum-ibm-quantum-roadmap",
          alt: "Timeline chart showing IBM quantum-processor evolution from the 27-qubit Falcon to future scaling beyond 4,000 qubits, with parallel development tracks for models, algorithms, kernels and system architecture.",
          caption: "IBM's quantum-hardware roadmap from 2019 to 2026 and beyond, tracking qubit count from the 27-qubit Falcon processor through to systems planned to exceed 4,000 qubits."
        },
        {
          src: "projects-quantum-ibm-quantum-composer-interface",
          alt: "Screenshot of the IBM Quantum Composer software with coloured operation blocks on the left, a circuit-drawing area in the centre, a code window on the right, and probability and Bloch-sphere visualisations at the bottom.",
          name: "The IBM Quantum Composer interface",
          caption: "The IBM Quantum Composer interface used for the hands-on circuit-building portion of the briefing: a graphical circuit editor synchronised with generated code and live probability measurement."
        },
        {
          src: "projects-quantum-quantum-scaling-timeline",
          alt: "Text and chart showing the 2021 milestone of the 127-qubit Eagle processor arriving two years after the 27-qubit Falcon, and the 2022 milestone of the 433-qubit Osprey processor.",
          caption: "Quantum-hardware scaling milestones cited in the briefing: the 100-qubit barrier broken by the 127-qubit Eagle processor in 2021, and the 433-qubit Osprey delivered the following year."
        },
        {
          src: "projects-quantum-not-gate-quantum-operation",
          alt: "Diagram with a blue circle containing a black cross labelled NOT Gate, alongside text explaining that the gate flips the zero state to one and vice versa.",
          caption: "The quantum NOT gate: the fundamental single-qubit operation that flips a qubit's state, introduced as part of the hands-on circuit-building material."
        }
      ],
      pdfs: [
        { label: "Quantum Computing Fundamentals", href: "assets/docs/quantum/quantum-computing-fundamentals.pdf" },
        { label: "Building a Quantum Circuit", href: "assets/docs/quantum/building-a-quantum-circuit.pdf" },
        { label: "Current Quantum Advancements: IBM and Google", href: "assets/docs/quantum/current-quantum-advancements.pdf" }
      ]
    }
  ],
  experience: [
    {
      id: "experience-graduate-intern",
      title: "Data Analytics Intern",
      place: "New York, USA",
      org: "Center for Stability, Instability and Turbulence, NYU",
      summary: "Studied how a water surface deforms around a submerged aerofoil, running the lab's 2D water channel alone.",
      cover: "experience-graduate-intern-graduate-intern-01-foil-mount",
      sections: [
        {
          label: "What I did",
          story: [
            "When water flows over an aerofoil that sits just below the surface, the surface above it changes shape. I spent the internship measuring how that happens in the lab's 2D water channel. I planned the tests, ran them on my own and recorded the surface at different flow speeds and angles of attack.",
            "Testing every condition would have taken too long, so I used the data to build models in Python and MATLAB. They let us estimate the surface at angles we had not tested, which meant we could skip a lot of the extra runs. I also trained a machine-learning model that predicts the surface profile from the flow rate and the surface height, so there was less to work out by hand.",
            "At the end I presented the results to the lab's funding committees, and the study helped support the case for more funding."
          ]
        }
      ],
      photos: [
        { src: "assets/videos/experience/graduate-intern/graduate-intern-01.mp4", poster: "video-posters-experience-graduate-intern-graduate-intern-01" },
        { src: "assets/videos/experience/graduate-intern/graduate-intern-02.mp4", poster: "video-posters-experience-graduate-intern-graduate-intern-02" },
        "experience-graduate-intern-graduate-intern-01-foil-mount",
        "experience-graduate-intern-graduate-intern-02-tunnel-wide",
        { src: "assets/videos/experience/graduate-intern/graduate-intern-03.mp4", poster: "video-posters-experience-graduate-intern-graduate-intern-03" }
      ]
    },
    {
      id: "experience-workshop-technician",
      title: "Manufacturing and Prototyping Technician",
      place: "Abu Dhabi, UAE",
      org: "Advanced Manufacturing Workshop, NYU",
      summary: "Ran 3D printing and composite work for the workshop, and was the manufacturing contact for student capstone teams.",
      cover: "experience-workshop-technician-workshop-02-composite-part-demold",
      sections: [
        {
          label: "What I did",
          story: [
            "Most of my time went into 3D printing. At first, half of the prints were failing, so I looked into why. The longer prints were warping in the open air, and the settings did not always suit the filament. I built fabric enclosures around the printers and tuned the settings for each material, and failures became much less common. I also reinforced some parts with carbon fibre and fibreglass, which made them stronger than plain filament.",
            "I was the person three capstone teams came to when they needed parts made. I checked their prints with FEA and callipers before assembly, and rejected the ones that were not good enough.",
            "The rest of the job was helping students use the workshop safely. I taught them to use the laser cutter, belt saw, hand tools and 3D printers, and coached two of them until they could print on their own."
          ]
        }
      ],
      photos: [
        "experience-workshop-technician-workshop-02-composite-part-demold",
        "experience-workshop-technician-workshop-03-bambu-h2d-printing",
        "experience-workshop-technician-workshop-01-elegoo-printer-screen",
        "experience-workshop-technician-workshop-04-shop-interior",
        "experience-workshop-technician-workshop-05-shop-interior-2"
      ]
    },
    {
      id: "experience-research-assistant-site",
      title: "Research Assistant",
      place: "Abu Dhabi, UAE",
      org: "Center for Stability, Instability and Turbulence, NYU",
      summary: "Experimental fluid mechanics research on wake flows and fluid instabilities.",
      cover: "experience-site-research-site-03-optics-bench",
      sections: [
        {
          label: "What I did",
          story: [
            "With a research partner, I recreated the Rayleigh-Taylor and Richtmyer-Meshkov instabilities in the lab. Both describe how the boundary between two fluids of different density breaks up. In the first it happens under a steady acceleration such as gravity, and in the second after a sudden push. We recorded a large set of cases and I processed the data. That work went into a paper I co-authored, which is in peer review at the Journal of Fluid Mechanics.",
            "I also worked on the water channel, looking at the wake behind aerofoils and cylinders. I designed the models in SolidWorks, had them made in the machine shop and injected dye to see the vortices form downstream. I then calibrated the channel so it could be used for later experiments. The flow rate and the cylinder diameter had the biggest effect on how unstable the wake became.",
            "There were four of us in the team. I led the weekly data reviews where we agreed what to test next, and I taught a summer intern to run the channel."
          ]
        }
      ],
      photos: [
        "experience-site-research-site-02-water-tunnel-rig",
        "experience-site-research-site-01-research-team",
        "experience-site-research-site-03-optics-bench",
        "experience-site-research-site-04-thermal-camera-readout"
      ]
    },
    {
      id: "experience-research-assistant-propulsion",
      title: "Research Assistant",
      place: "Abu Dhabi, UAE",
      org: "Energy and Propulsion Lab, NYU",
      summary: "Airflow simulation and CFD meshing for vertical-farm towers, in a role funded by the Hyundai NGV grant.",
      cover: "experience-propulsion-aerofarms-duct-model-zones",
      sections: [
        {
          label: "What I did",
          story: [
            "This role was paid for by a grant from Hyundai NGV. Before it started, I worked on my own on an assessment of whether quantum computing could be useful for next-generation engineering systems, with a roadmap of how the technology might develop. It was shown to a Hyundai NGV panel in South Korea, and the grant that followed also funded the lab's research on Urban Air Mobility.",
            "In the lab I worked on the airflow in AeroFarms' vertical farming towers. The air was stagnating at the top of the growing racks, so I designed a fix and tested it in SolidWorks Flow Simulation, where more air reached the top. It was only ever tested in simulation.",
            "I also wrote a script in Gmsh to mesh the tower geometries for our OpenFOAM and Converge runs. Setting up a mesh by hand was slow, and the script brought it down to a few minutes."
          ]
        }
      ],
      photos: [
        "experience-propulsion-aerofarms-duct-model-zones",
        "experience-propulsion-aerofarms-annotated-perforated-duct",
        "experience-propulsion-uam-digital-twin-multiphysics",
        "experience-propulsion-hyundai-qc-project-infographics"
      ]
    }
  ],
  education: [
    {
      id: "education-nyuad",
      title: "New York University Abu Dhabi",
      org: "BSc General Engineering, mechanical and civil focus",
      cover: "education-nyuad-nyuad-02-falcons-field-sunset",
      sections: [
        {
          label: "Programme",
          text: [
            "General Engineering with a mechanical and civil focus, covering design, simulation, fabrication and technical communication."
          ]
        },
        {
          label: "Technical practice",
          text: [
            "SolidWorks (CSWA), AutoCAD, Revit, SAP2000, Dynamo, OpenFOAM, Converge CFD, ANSYS Fluent, Simulink, Python, MATLAB, Arduino and FDM prototyping."
          ]
        },
        {
          label: "Result",
          text: [
            "Major GPA 3.60 out of 4.00 (2:1)."
          ]
        }
      ],
      photos: [
        "education-nyuad-nyuad-01-commencement-2025",
        "education-nyuad-nyuad-02-falcons-field-sunset",
        "education-nyuad-nyuad-03-courtyard-night-event"
      ]
    },
    {
      id: "education-nyu-paris",
      title: "New York University Paris",
      org: "Study away term, Immigration and Theatre",
      cover: "education-nyu-paris-paris-02-img-7536",
      sections: [
        {
          label: "Focus",
          text: [
            "Analysed migration in French theatre casting and the economics of integration."
          ]
        },
        {
          label: "Result",
          text: [
            "Term GPA 3.70 out of 4.00 (1st Class Honours)."
          ]
        }
      ],
      photos: [
        "education-nyu-paris-paris-02-img-7536",
        "education-nyu-paris-paris-05-img-7620",
        "education-nyu-paris-paris-06-img-7649",
        "education-nyu-paris-paris-07-img-7655",
        "education-nyu-paris-paris-09-img-7909",
        "education-nyu-paris-paris-12-img-7915",
        "education-nyu-paris-paris-01-img-7494",
        "education-nyu-paris-paris-03-img-7598",
        "education-nyu-paris-paris-04-img-7599",
        "education-nyu-paris-paris-08-img-7662",
        "education-nyu-paris-paris-10-img-7910",
        "education-nyu-paris-paris-11-img-7912"
      ]
    },
    {
      id: "education-nyu-valletta",
      title: "NYU June Term, Valletta, Malta",
      org: "Study away term, Architecture and Climate Impact",
      cover: "education-nyu-valletta-valletta-01-img-3807",
      sections: [
        {
          label: "Focus",
          text: [
            "Examined how architectural decisions shape climate outcomes and what purpose-led design asks of a building."
          ]
        },
        {
          label: "Result",
          text: [
            "Term GPA 4.00 out of 4.00 (1st Class Honours)."
          ]
        }
      ],
      photos: [
        "education-nyu-valletta-valletta-05-img-3837",
        "education-nyu-valletta-valletta-06-img-3866",
        "education-nyu-valletta-valletta-07-img-3867",
        "education-nyu-valletta-valletta-16-img-4064",
        "education-nyu-valletta-valletta-17-img-4076",
        "education-nyu-valletta-valletta-14-img-4057",
        { src: "assets/videos/education/nyu-valletta/valletta-01.mp4", poster: "video-posters-education-nyu-valletta-valletta-01" },
        "education-nyu-valletta-valletta-01-img-3807",
        "education-nyu-valletta-valletta-02-img-3814",
        "education-nyu-valletta-valletta-03-img-3828",
        "education-nyu-valletta-valletta-04-img-3834",
        "education-nyu-valletta-valletta-08-img-3884",
        "education-nyu-valletta-valletta-09-img-3890",
        "education-nyu-valletta-valletta-10-img-3906",
        "education-nyu-valletta-valletta-11-img-3929",
        "education-nyu-valletta-valletta-12-img-4032",
        "education-nyu-valletta-valletta-13-img-4042",
        "education-nyu-valletta-valletta-15-img-4059"
      ]
    }
  ],
  activities: [
    {
      id: "activity-marshal",
      title: "Chief Track Marshal",
      org: "Emirates Motorsports Organization, Yas Marina Circuit and Dubai Autodrome",
      summary: "Trackside safety operations at motorsport events.",
      cover: "activities-marshal-marshal-04-img-3106",
      sections: [
        {
          label: "Context",
          text: [
            "Led trackside safety across 15 events, monitoring hazards and regulations and working with race control on incident response and live communications."
          ]
        }
      ],
      photos: [
        "activities-marshal-marshal-02-img-3099",
        "activities-marshal-marshal-03-img-3105",
        "activities-marshal-marshal-04-img-3106",
        "activities-marshal-marshal-06-img-3145",
        "activities-marshal-marshal-07-img-3164",
        { src: "assets/videos/activities/marshal/marshal-01.mp4", poster: "video-posters-activities-marshal-marshal-01" },
        { src: "assets/videos/activities/marshal/marshal-02.mp4", poster: "video-posters-activities-marshal-marshal-02" },
        { src: "assets/videos/activities/marshal/marshal-03.mp4", poster: "video-posters-activities-marshal-marshal-03" },
        { src: "assets/videos/activities/marshal/marshal-04.mp4", poster: "video-posters-activities-marshal-marshal-04" },
        { src: "assets/videos/activities/marshal/marshal-05.mp4", poster: "video-posters-activities-marshal-marshal-05" },
        { src: "assets/videos/activities/marshal/marshal-06.mp4", poster: "video-posters-activities-marshal-marshal-06" },
        { src: "assets/videos/activities/marshal/marshal-07.mp4", poster: "video-posters-activities-marshal-marshal-07" },
        { src: "assets/videos/activities/marshal/marshal-08.mp4", poster: "video-posters-activities-marshal-marshal-08" },
        { src: "assets/videos/activities/marshal/marshal-09.mp4", poster: "video-posters-activities-marshal-marshal-09" },
        { src: "assets/videos/activities/marshal/marshal-10.mp4", poster: "video-posters-activities-marshal-marshal-10" },
        { src: "assets/videos/activities/marshal/marshal-11.mp4", poster: "video-posters-activities-marshal-marshal-11" },
        { src: "assets/videos/activities/marshal/marshal-12.mp4", poster: "video-posters-activities-marshal-marshal-12" },
        { src: "assets/videos/activities/marshal/marshal-13.mp4", poster: "video-posters-activities-marshal-marshal-13" },
        "activities-marshal-marshal-01-img-3095",
        "activities-marshal-marshal-05-img-3107",
        "activities-marshal-marshal-09-img-3166"
      ]
    },
    {
      id: "activity-habitat",
      title: "Habitat for Humanity Nepal",
      org: "Engineer Volunteer and Field Researcher, Dhulikhel",
      summary: "A single-storey family home built by hand, foundation to roof.",
      cover: "activities-nepal-nepal-04-img-0658",
      sections: [
        {
          label: "Context",
          text: [
            "Worked the full build with the team, and checked dimensions and layouts against the civil drawings before each stage. Also interviewed local residents on the drivers of poverty and how families are selected, and presented the findings to university leadership."
          ]
        }
      ],
      photos: [
        "activities-nepal-nepal-04-img-0658",
        "activities-nepal-nepal-08-img-0657",
        "activities-nepal-nepal-02-img-0639",
        "activities-nepal-nepal-03-img-0654",
        "activities-nepal-nepal-01-img-0546",
        { src: "assets/videos/activities/nepal/nepal-01.mp4", poster: "video-posters-activities-nepal-nepal-01" },
        "activities-nepal-nepal-07-img-0773"
      ]
    },
    {
      id: "activity-cricket",
      title: "Team Videographer",
      org: "NYU Abu Dhabi Cricket Team",
      summary: "Match photography and video across a full season.",
      cover: "activities-cricket-cricket-05-img-0498",
      sections: [
        {
          label: "Context",
          text: [
            "Delivered edited highlight reels and a set of stills to the team each week."
          ]
        }
      ],
      photos: [
        "activities-cricket-cricket-07-img-7980",
        "activities-cricket-cricket-01-img-0380",
        "activities-cricket-cricket-06-img-7944",
        "activities-cricket-cricket-10-img-8336",
        "activities-cricket-cricket-14-img-8502",
        "activities-cricket-cricket-18-img-8872",
        "activities-cricket-cricket-19-img-9525",
        "activities-cricket-cricket-20-img-9772",
        "activities-cricket-cricket-05-img-0498",
        "activities-cricket-cricket-17-img-8681",
        "activities-cricket-cricket-02-img-0385",
        "activities-cricket-cricket-08-img-8236",
        "activities-cricket-cricket-11-img-8338",
        "activities-cricket-cricket-13-img-8357",
        "activities-cricket-cricket-15-img-8613",
        "activities-cricket-cricket-16-img-8645",
        "activities-cricket-cricket-23-img-9839",
        { src: "assets/videos/activities/cricket/cricket-01-practice.mp4", poster: "video-posters-activities-cricket-cricket-01-practice" },
        { src: "assets/videos/activities/cricket/cricket-02-match.mp4", poster: "video-posters-activities-cricket-cricket-02-match" },
        { src: "assets/videos/activities/cricket/cricket-03-highlights.mp4", poster: "video-posters-activities-cricket-cricket-03-highlights" },
        "activities-cricket-cricket-03-img-0390",
        "activities-cricket-cricket-09-img-8312",
        "activities-cricket-cricket-04-img-0396",
        "activities-cricket-cricket-12-img-8342",
        "activities-cricket-cricket-21-img-9774",
        "activities-cricket-cricket-22-img-9786"
      ]
    },
    {
      id: "activity-jiujitsu",
      title: "Varsity Jiu-Jitsu",
      org: "NYU Abu Dhabi Athletics",
      summary: "Selected for the varsity squad for two seasons.",
      cover: "activities-jiujitsu-jiujitsu-01-e0086526-05b7-4190-abfe-bfb72100a482",
      sections: [
        {
          label: "Context",
          text: [
            "Trained and competed with the squad alongside full-time study."
          ]
        }
      ],
      photos: [
        "activities-jiujitsu-jiujitsu-01-e0086526-05b7-4190-abfe-bfb72100a482",
        "activities-jiujitsu-jiujitsu-03-img-0743",
        "activities-jiujitsu-jiujitsu-02-img-0737",
        "activities-jiujitsu-jiujitsu-04-img-2595",
        "activities-jiujitsu-jiujitsu-05-screenshot-2026-09-05-040350"
      ]
    },
    {
      id: "activity-sport",
      title: "Recreational Sport",
      org: "Padel, golf, tennis, cricket, kayaking, volleyball, badminton, football, cycling and wall climbing",
      summary: "Regularly active across individual and team sports.",
      cover: "activities-sport-sport-10-img-2911",
      photos: [
        "activities-sport-sport-03-img-1618",
        "activities-sport-sport-06-img-2527",
        "activities-sport-sport-09-img-2910",
        "activities-sport-sport-10-img-2911",
        "activities-sport-sport-12-img-3048",
        "activities-sport-sport-13-img-3051",
        "activities-sport-sport-16-img-9985",
        "activities-sport-sport-17-3d99fe67-232c-4584-8278-697a01a7071b",
        "activities-sport-sport-18-img-0384",
        "activities-sport-sport-20-driving-range-dusk",
        "activities-sport-sport-21-night-ride-trailhead",
        "activities-sport-sport-22-five-a-side-floodlit",
        "activities-sport-sport-23-fairway-lake-skyline",
        "activities-sport-sport-24-waste-bunker-approach",
        { src: "assets/videos/activities/sport/sport-01.mp4", poster: "video-posters-activities-sport-sport-01" },
        { src: "assets/videos/activities/sport/sport-02.mp4", poster: "video-posters-activities-sport-sport-02" },
        { src: "assets/videos/activities/sport/sport-03.mp4", poster: "video-posters-activities-sport-sport-03" },
        { src: "assets/videos/activities/sport/sport-04.mp4", poster: "video-posters-activities-sport-sport-04" },
        { src: "assets/videos/activities/sport/sport-05.mp4", poster: "video-posters-activities-sport-sport-05" },
        { src: "assets/videos/activities/sport/sport-06.mp4", poster: "video-posters-activities-sport-sport-06" },
        "activities-sport-sport-02-img-0094",
        "activities-sport-sport-04-img-2141",
        "activities-sport-sport-07-img-2574",
        "activities-sport-sport-19-cycling-burj-khalifa",
        "activities-sport-sport-14-img-9798"
      ]
    }
  ]
};
