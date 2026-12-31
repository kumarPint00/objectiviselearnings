// Original educational scenarios; stable lesson IDs.
const extraLab = {
  "key": "objectiveArtsCulture.v1",
  "models": [
    {
      "id": 1,
      "group": "Art & design",
      "title": "Greek sculpture, proportion and the golden ratio",
      "meaning": "Classical Greek sculptors explored idealized proportions, balance and contrapposto. The golden ratio (approximately 1.618) is one possible compositional relationship, not a law that all Greek art obeys. Compare ratios with actual observed proportions rather than imposing a pattern retrospectively.",
      "scenario": "You are composing a figurative sketch.",
      "correct": "Test weight distribution, scale and several proportions against the pose.",
      "incorrect": "Force every measurement to equal the golden ratio.",
      "why": "A balanced pose and measured comparison help distinguish visual intention from a numerical coincidence.",
      "limits": "Historical attribution of exact golden ratios is often disputed; no ratio guarantees beauty.",
      "exercise": "Sketch the same figure with three different head-to-body proportions; annotate which reads naturally and why.",
      "steps": [
        "Observe pose",
        "Measure relationships",
        "Compare alternatives",
        "Revise"
      ],
      "prompt": "Guide me through this educational exercise on Greek sculpture, proportion and the golden ratio. Sketch the same figure with three different head-to-body proportions; annotate which reads naturally and why. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "A rigid formula can erase expressive variation."
    },
    {
      "id": 2,
      "group": "Art & design",
      "title": "Minimalist athletic and industrial design",
      "meaning": "Minimalist product design removes features that do not serve the user's task. Athletic equipment adds constraints such as comfort, grip, repairability and movement; simplicity is not merely a visual style.",
      "scenario": "A training bag looks sleek but takes three actions to open.",
      "correct": "Prototype a simple closure and test access with sweaty hands.",
      "incorrect": "Remove functional pockets just to achieve a clean silhouette.",
      "why": "Task testing balances visual economy with practical utility.",
      "limits": "Minimal appearance may hide complexity or exclude users with different access needs.",
      "exercise": "Audit a product and sketch two alternatives; time three common tasks on each.",
      "steps": [
        "Identify task",
        "Remove friction",
        "Test prototype",
        "Refine"
      ],
      "prompt": "Guide me through this educational exercise on Minimalist athletic and industrial design. Audit a product and sketch two alternatives; time three common tasks on each. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "A beautiful object becomes frustrating to use."
    },
    {
      "id": 3,
      "group": "Art & design",
      "title": "Sartorial fit and athletic tailoring",
      "meaning": "Fit concerns how fabric sits and moves on a body, including shoulder placement, ease, drape and range of motion. Tailoring adjusts the garment to its intended purpose rather than forcing a body into a style ideal.",
      "scenario": "A formal jacket looks sharp standing still but restricts reaching.",
      "correct": "Check movement and ease before choosing alterations.",
      "incorrect": "Choose the tightest silhouette regardless of movement.",
      "why": "Comfort and movement are functional evidence of fit.",
      "limits": "Fit conventions differ by culture, garment and preference; body size is not a value judgment.",
      "exercise": "Try three garments and compare seated comfort, reaching and visual drape.",
      "steps": [
        "Check purpose",
        "Observe drape",
        "Test movement",
        "Adjust"
      ],
      "prompt": "Guide me through this educational exercise on Sartorial fit and athletic tailoring. Try three garments and compare seated comfort, reaching and visual drape. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "A restrictive garment becomes impractical."
    },
    {
      "id": 4,
      "group": "Art & design",
      "title": "Chiaroscuro and directional lighting",
      "meaning": "Chiaroscuro uses contrast between light and dark to give forms depth and guide attention. A light's direction, size and distance change shadow shape, edge softness and the visible texture of a subject.",
      "scenario": "A portrait feels flat under even room lighting.",
      "correct": "Move one light sideways and compare shadow detail.",
      "incorrect": "Increase overall brightness without changing direction.",
      "why": "Directional contrast separates planes and reveals form.",
      "limits": "High contrast can obscure important details; avoid equating darkness with quality.",
      "exercise": "Photograph an object with frontal, side and diffused light; compare shadow transitions.",
      "steps": [
        "Position light",
        "Observe shadow",
        "Adjust contrast",
        "Compare"
      ],
      "prompt": "Guide me through this educational exercise on Chiaroscuro and directional lighting. Photograph an object with frontal, side and diffused light; compare shadow transitions. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "More brightness can flatten shape and clip highlights."
    },
    {
      "id": 5,
      "group": "Art & design",
      "title": "Typography, grids and presentation aesthetics",
      "meaning": "Typography communicates hierarchy through size, weight, spacing and alignment. Grids organize relationships between elements and preserve predictable reading order. Design for legibility first; visual consistency supports understanding.",
      "scenario": "A presentation has six competing headline sizes.",
      "correct": "Define a clear hierarchy and align related information on a grid.",
      "incorrect": "Add more fonts and decorative effects.",
      "why": "Consistent hierarchy helps readers find the main idea and compare evidence.",
      "limits": "Rigid grids can impede content when space or languages vary.",
      "exercise": "Redesign a one-page slide using one grid, two type sizes and meaningful spacing.",
      "steps": [
        "Identify hierarchy",
        "Place on grid",
        "Check legibility",
        "Refine"
      ],
      "prompt": "Guide me through this educational exercise on Typography, grids and presentation aesthetics. Redesign a one-page slide using one grid, two type sizes and meaningful spacing. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Competing styles hide the key message."
    },
    {
      "id": 6,
      "group": "Art & design",
      "title": "Wabi-sabi and earned patina",
      "meaning": "Wabi-sabi is a Japanese aesthetic tradition associated with transience, imperfection and simplicity. Patina records material aging and use; intentional preservation values history without ignoring maintenance or safety.",
      "scenario": "An old wooden chair has surface marks but remains structurally sound.",
      "correct": "Preserve meaningful wear and repair structural issues.",
      "incorrect": "Treat every form of degradation as desirable.",
      "why": "Separating character from damage retains history without sacrificing function.",
      "limits": "Do not romanticize unsafe deterioration or reduce a complex tradition to a decorating trend.",
      "exercise": "Compare a worn object with a new one and classify marks as useful history, cosmetic wear or repair needs.",
      "steps": [
        "Observe age",
        "Assess function",
        "Preserve character",
        "Repair"
      ],
      "prompt": "Guide me through this educational exercise on Wabi-sabi and earned patina. Compare a worn object with a new one and classify marks as useful history, cosmetic wear or repair needs. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Neglect may be mistaken for aesthetic authenticity."
    },
    {
      "id": 7,
      "group": "Art & design",
      "title": "Acoustics, tempo and soundscapes",
      "meaning": "Acoustics concerns how sound travels, reflects and is absorbed. Tempo describes rhythmic speed; a soundscape includes the combined sounds of a place. Together they affect clarity, mood and attention, depending on context and listener.",
      "scenario": "A meeting room sounds harsh and tiring.",
      "correct": "Compare reverberation with soft surfaces and lower background noise.",
      "incorrect": "Add louder background sound to mask all problems.",
      "why": "Reducing competing reflections can improve speech clarity.",
      "limits": "Perception varies; protect hearing and avoid claiming one tempo creates a universal mood.",
      "exercise": "Compare spoken clarity in two rooms and sketch a sound-source map.",
      "steps": [
        "Identify sources",
        "Observe reflections",
        "Change environment",
        "Compare"
      ],
      "prompt": "Guide me through this educational exercise on Acoustics, tempo and soundscapes. Compare spoken clarity in two rooms and sketch a sound-source map. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Added sound increases distraction."
    },
    {
      "id": 8,
      "group": "Art & design",
      "title": "Curation versus hoarding",
      "meaning": "Curation selects, organizes and contextualizes material according to a purpose. Accumulation alone does not create a useful collection. A thoughtful collection has inclusion criteria and a way to retrieve what matters.",
      "scenario": "Your reference folder has thousands of saved images but no usable structure.",
      "correct": "Select a small theme-based collection and annotate why each reference matters.",
      "incorrect": "Keep downloading without reviewing or organizing.",
      "why": "Purposeful selection improves retrieval and creative comparison.",
      "limits": "This is about collection design, not a diagnosis of hoarding disorder.",
      "exercise": "Choose ten references for a project, group them by purpose and archive distractions.",
      "steps": [
        "Set purpose",
        "Select",
        "Organize",
        "Review"
      ],
      "prompt": "Guide me through this educational exercise on Curation versus hoarding. Choose ten references for a project, group them by purpose and archive distractions. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "A growing archive becomes harder to use."
    },
    {
      "id": 9,
      "group": "Art & design",
      "title": "Third places and walkable or run-friendly urban design",
      "meaning": "Third places are informal gathering settings beyond home and work, such as cafés, parks and libraries. Connected sidewalks, crossings, shade and public amenities affect access to walking, running and social contact.",
      "scenario": "A neighborhood park is close but separated by unsafe crossings.",
      "correct": "Map barrier-free routes and places to pause, meet or rest.",
      "incorrect": "Measure access using straight-line distance alone.",
      "why": "Route quality and social infrastructure matter alongside distance.",
      "limits": "Safety, accessibility and local needs differ; avoid treating one street design as universal.",
      "exercise": "Map a real route to a gathering place; identify three barriers and potential improvements.",
      "steps": [
        "Map destinations",
        "Trace routes",
        "Spot barriers",
        "Prioritize"
      ],
      "prompt": "Guide me through this educational exercise on Third places and walkable or run-friendly urban design. Map a real route to a gathering place; identify three barriers and potential improvements. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "A nearby amenity can remain inaccessible."
    },
    {
      "id": 10,
      "group": "Art & design",
      "title": "Cinematography and movement storytelling",
      "meaning": "Cinematography combines framing, lighting, camera position and movement to direct attention. Movement can reveal geography, shift perspective or express a character's changing relationship to a scene.",
      "scenario": "A short video follows someone entering a busy market.",
      "correct": "Choose a motivated camera movement that reveals the environment or goal.",
      "incorrect": "Move the camera constantly with no narrative purpose.",
      "why": "Intentional movement clarifies spatial relationships and narrative emphasis.",
      "limits": "Movement may distract or cause discomfort; static frames can tell powerful stories.",
      "exercise": "Storyboard four shots of an everyday action and explain the purpose of each movement.",
      "steps": [
        "Choose viewpoint",
        "Frame subject",
        "Reveal change",
        "Review sequence"
      ],
      "prompt": "Guide me through this educational exercise on Cinematography and movement storytelling. Storyboard four shots of an everyday action and explain the purpose of each movement. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Random motion weakens the story."
    },
    {
      "id": 11,
      "group": "World & culture",
      "title": "Slow and long-term travel",
      "meaning": "Slow travel favors deeper engagement with fewer destinations, allowing time for ordinary routines, language and local relationships. Long stays require budget, visa and accommodation planning and respect for residents.",
      "scenario": "You have time for six rushed stops or two longer stays.",
      "correct": "Compare costs and learning goals, including legal stay limits.",
      "incorrect": "Assume every longer trip is cheaper or more authentic.",
      "why": "Fewer transfers can create time for observation and relationships.",
      "limits": "Access depends on work, money, visa rules and local impacts.",
      "exercise": "Design two itineraries with the same budget and compare transit time and local activities.",
      "steps": [
        "Identify goals",
        "Compare stays",
        "Check constraints",
        "Choose pace"
      ],
      "prompt": "Guide me through this educational exercise on Slow and long-term travel. Design two itineraries with the same budget and compare transit time and local activities. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Unplanned stays can increase cost and disrupt residents."
    },
    {
      "id": 12,
      "group": "World & culture",
      "title": "Culture shock and reverse culture shock",
      "meaning": "Culture shock describes adjustment difficulties when familiar expectations no longer fit a new environment. Reverse culture shock can occur on returning home after adapting elsewhere; stages are not universal or linear.",
      "scenario": "You return home and familiar routines unexpectedly frustrate you.",
      "correct": "Notice changed expectations and reconnect gradually.",
      "incorrect": "Assume your old culture has become objectively inferior.",
      "why": "Reflection helps distinguish personal adaptation from broad judgments.",
      "limits": "Responses vary; persistent distress may require professional support.",
      "exercise": "Record three expectations before and after an imagined relocation; identify one adjustment strategy per difference.",
      "steps": [
        "Encounter difference",
        "Notice reaction",
        "Interpret context",
        "Adapt"
      ],
      "prompt": "Guide me through this educational exercise on Culture shock and reverse culture shock. Record three expectations before and after an imagined relocation; identify one adjustment strategy per difference. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Judging entire cultures may intensify isolation."
    },
    {
      "id": 13,
      "group": "World & culture",
      "title": "Monochronic and polychronic time",
      "meaning": "These cultural models describe tendencies toward sequential scheduling versus flexible overlapping activities. They are useful for discussing expectations, not for labeling individuals or nationalities.",
      "scenario": "A cross-cultural project has different assumptions about meeting start times.",
      "correct": "Agree explicitly on deadlines, attendance and flexibility.",
      "incorrect": "Stereotype colleagues based on their nationality.",
      "why": "Shared expectations prevent avoidable confusion.",
      "limits": "People adapt across workplaces and contexts; the categories are not fixed personality types.",
      "exercise": "Write a meeting agreement balancing a fixed delivery deadline and flexible discussion.",
      "steps": [
        "Notice expectation",
        "Ask preference",
        "Agree norms",
        "Review"
      ],
      "prompt": "Guide me through this educational exercise on Monochronic and polychronic time. Write a meeting agreement balancing a fixed delivery deadline and flexible discussion. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Unspoken assumptions create conflict."
    },
    {
      "id": 14,
      "group": "World & culture",
      "title": "Tipping, bargaining and hospitality",
      "meaning": "Payments and hospitality carry different social meanings across settings. Tipping may be expected, optional or inappropriate; bargaining can be common in some markets and unwelcome in fixed-price shops.",
      "scenario": "You arrive at an unfamiliar restaurant and market.",
      "correct": "Check local norms, prices and whether service charges are included.",
      "incorrect": "Assume your home customs apply everywhere.",
      "why": "Asking respectfully avoids confusion and unfair pressure.",
      "limits": "Norms change by venue and region; do not rely on sweeping cultural rules.",
      "exercise": "Compare stated policies of three venues and plan a respectful response to uncertainty.",
      "steps": [
        "Observe setting",
        "Ask politely",
        "Follow policy",
        "Reflect"
      ],
      "prompt": "Guide me through this educational exercise on Tipping, bargaining and hospitality. Compare stated policies of three venues and plan a respectful response to uncertainty. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "A familiar gesture may be misunderstood."
    },
    {
      "id": 15,
      "group": "World & culture",
      "title": "Street food and hawker culture",
      "meaning": "Street food markets provide affordable meals, neighborhood livelihoods and cultural exchange. Hawker centers can combine communal seating and regulated vendors, though arrangements differ by city.",
      "scenario": "You want to understand a city's food culture.",
      "correct": "Observe vendor specialization, preparation, customers and local food-safety guidance.",
      "incorrect": "Treat every market as interchangeable or inherently unsafe.",
      "why": "Context reveals economic and cultural meaning beyond novelty.",
      "limits": "Food safety varies; follow local public-health guidance and personal needs.",
      "exercise": "Map a market's vendors, ingredients and exchanges and note two community functions.",
      "steps": [
        "Observe market",
        "Trace ingredients",
        "Notice exchange",
        "Compare"
      ],
      "prompt": "Guide me through this educational exercise on Street food and hawker culture. Map a market's vendors, ingredients and exchanges and note two community functions. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Stereotypes obscure local livelihoods."
    },
    {
      "id": 16,
      "group": "World & culture",
      "title": "Table manners across cultures",
      "meaning": "Table manners are context-sensitive conventions governing sharing, utensils, timing and gestures. They signal regard for others but vary by household, occasion and culture.",
      "scenario": "You are invited to a meal with unfamiliar customs.",
      "correct": "Observe the host and ask when uncertain.",
      "incorrect": "Criticize unfamiliar customs using your own etiquette rules.",
      "why": "Respectful curiosity helps participation without stereotyping.",
      "limits": "No single etiquette guide covers all families or situations.",
      "exercise": "Write a polite question for three unfamiliar dining situations; compare possible responses.",
      "steps": [
        "Observe host",
        "Ask respectfully",
        "Participate",
        "Reflect"
      ],
      "prompt": "Guide me through this educational exercise on Table manners across cultures. Write a polite question for three unfamiliar dining situations; compare possible responses. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Assumptions may offend a host."
    },
    {
      "id": 17,
      "group": "World & culture",
      "title": "Untranslatable words",
      "meaning": "Some expressions have no single equivalent in another language because their meanings include contextual, emotional or cultural associations. They can still be translated through explanation and examples.",
      "scenario": "A language learner encounters a word with several context-specific meanings.",
      "correct": "Compare context and paraphrase it in several sentences.",
      "incorrect": "Declare the concept impossible for outsiders to understand.",
      "why": "Examples convey nuance better than a supposedly exact one-word match.",
      "limits": "Claims of untranslatability can exaggerate cultural uniqueness.",
      "exercise": "Find a word in two languages and compare three situations where translations differ.",
      "steps": [
        "Read context",
        "Identify nuance",
        "Paraphrase",
        "Compare"
      ],
      "prompt": "Guide me through this educational exercise on Untranslatable words. Find a word in two languages and compare three situations where translations differ. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "A rigid gloss can erase nuance."
    },
    {
      "id": 18,
      "group": "World & culture",
      "title": "Martial arts histories: Silat, Muay Thai and boxing",
      "meaning": "Silat covers diverse traditions in Southeast Asia; Muay Thai developed in Thailand and modern boxing evolved into regulated sport through changing rules. Their histories connect local culture, ritual, discipline and competition.",
      "scenario": "A documentary describes all combat sports as one universal tradition.",
      "correct": "Compare each tradition's cultural setting and sporting institutions.",
      "incorrect": "Assume similarly named techniques imply identical histories.",
      "why": "Historical comparison highlights how communities shape practices and rules.",
      "limits": "Traditions are diverse and dates may be disputed; study under qualified supervision rather than copying risky techniques.",
      "exercise": "Create a timeline of three traditions emphasizing institutions and cultural meanings, not combat instructions.",
      "steps": [
        "Locate tradition",
        "Trace institutions",
        "Compare rules",
        "Reflect"
      ],
      "prompt": "Guide me through this educational exercise on Martial arts histories: Silat, Muay Thai and boxing. Create a timeline of three traditions emphasizing institutions and cultural meanings, not combat instructions. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Simplification erases distinct heritage."
    },
    {
      "id": 19,
      "group": "World & culture",
      "title": "Iten, Kenya and distance running",
      "meaning": "Iten is known internationally as a distance-running training hub. Altitude, training groups, coaching, economic incentives and community role models interact; no single cause explains Kenyan running success.",
      "scenario": "A coach claims altitude alone produces elite runners.",
      "correct": "Compare environmental, social and individual factors.",
      "incorrect": "Copy one elite athlete's training volume without context.",
      "why": "A systems explanation avoids a simplistic causal story.",
      "limits": "Ethnicity or location does not determine individual ability; elite routines are not universal prescriptions.",
      "exercise": "Draw a causal map of five potential contributors and mark which evidence would test each.",
      "steps": [
        "Observe community",
        "Map factors",
        "Test evidence",
        "Avoid overclaim"
      ],
      "prompt": "Guide me through this educational exercise on Iten, Kenya and distance running. Draw a causal map of five potential contributors and mark which evidence would test each. Ask one question at a time and distinguish evidence from assumptions. Do not make medical or financial recommendations.",
      "risk": "Copying elite routines may ignore recovery and individual needs.",
      "source": "https://worldathletics.org/news/plaque/iten-home-of-champions"
    }
  ],
  "links": [
    {
      "term": "Greek sculpture, proportion and the golden ratio",
      "title": "Greek sculpture, proportion and the golden ratio",
      "url": "#lesson-1"
    },
    {
      "term": "Minimalist athletic and industrial design",
      "title": "Minimalist athletic and industrial design",
      "url": "#lesson-2"
    },
    {
      "term": "Sartorial fit and athletic tailoring",
      "title": "Sartorial fit and athletic tailoring",
      "url": "#lesson-3"
    },
    {
      "term": "Chiaroscuro and directional lighting",
      "title": "Chiaroscuro and directional lighting",
      "url": "#lesson-4"
    },
    {
      "term": "Typography, grids and presentation aesthetics",
      "title": "Typography, grids and presentation aesthetics",
      "url": "#lesson-5"
    },
    {
      "term": "Wabi-sabi and earned patina",
      "title": "Wabi-sabi and earned patina",
      "url": "#lesson-6"
    },
    {
      "term": "Acoustics, tempo and soundscapes",
      "title": "Acoustics, tempo and soundscapes",
      "url": "#lesson-7"
    },
    {
      "term": "Curation versus hoarding",
      "title": "Curation versus hoarding",
      "url": "#lesson-8"
    },
    {
      "term": "Third places and walkable or run-friendly urban design",
      "title": "Third places and walkable or run-friendly urban design",
      "url": "#lesson-9"
    },
    {
      "term": "Cinematography and movement storytelling",
      "title": "Cinematography and movement storytelling",
      "url": "#lesson-10"
    },
    {
      "term": "Slow and long-term travel",
      "title": "Slow and long-term travel",
      "url": "#lesson-11"
    },
    {
      "term": "Culture shock and reverse culture shock",
      "title": "Culture shock and reverse culture shock",
      "url": "#lesson-12"
    },
    {
      "term": "Monochronic and polychronic time",
      "title": "Monochronic and polychronic time",
      "url": "#lesson-13"
    },
    {
      "term": "Tipping, bargaining and hospitality",
      "title": "Tipping, bargaining and hospitality",
      "url": "#lesson-14"
    },
    {
      "term": "Street food and hawker culture",
      "title": "Street food and hawker culture",
      "url": "#lesson-15"
    },
    {
      "term": "Table manners across cultures",
      "title": "Table manners across cultures",
      "url": "#lesson-16"
    },
    {
      "term": "Untranslatable words",
      "title": "Untranslatable words",
      "url": "#lesson-17"
    },
    {
      "term": "Martial arts histories: Silat, Muay Thai and boxing",
      "title": "Martial arts histories: Silat, Muay Thai and boxing",
      "url": "#lesson-18"
    },
    {
      "term": "Iten, Kenya and distance running",
      "title": "Iten, Kenya and distance running",
      "url": "#lesson-19"
    },
    {
      "term": "Performance and exercise physiology",
      "title": "Performance and exercise physiology",
      "url": "https://vital-plum.vercel.app/learn/performance/index.html"
    },
    {
      "term": "Communication skills",
      "title": "Communication skills",
      "url": "https://career-resilience-lab.vercel.app/courses/communication/index.html"
    }
  ]
};
const canonicalLessons = {};
if(typeof module!=='undefined')module.exports=extraLab;
