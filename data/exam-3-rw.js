(function () {
// Practice Test 3 — Reading & Writing Modules (Band 7 Max-Difficulty Form B)
// 2 Modules • 54 Original Questions (27 Module 1, 27 Module 2)
// Calibrated strictly to official Digital SAT Band-7 mechanics and specifications

window.EXAM_PARTS = window.EXAM_PARTS || {};

const RW_DIRECTIONS = `The questions in this section address a number of important reading and writing skills. Each question includes one or more passages, which may include a table or graph. Read each passage and question carefully, and then choose the best answer to the question based on the passage(s). All questions in this section are multiple-choice with four answer choices. Each question has a single best answer.`;

const rwM1 = {
  id: 'rw-m1',
  section: 'Reading and Writing',
  sectionNumber: 1,
  moduleNumber: 1,
  tier: 'Band 7 Max • Module 1',
  title: 'Section 1, Module 1: Reading and Writing',
  shortTitle: 'R&W Module 1',
  durationSeconds: 32 * 60,
  totalQuestions: 27,
  scoredQuestions: 27,
  pretestQuestions: [],
  directions: RW_DIRECTIONS,
  questions: [
    {
      number: 1,
      domain: 'Craft and Structure',
      skill: 'Words in Context',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Before 1815, exposed tallow candles inside deep British coal mines routinely ignited invisible pockets of methane gas, forcing collieries to seal rich underground seams altogether. By enclosing the open flame inside a fine copper wire-gauze cylinder that dissipated heat faster than surrounding methane could reach ignition temperature, chemist Humphry Davy's safety lamp finally ______ miners a reliable light source in hazardous shafts.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'curtailed' },
        { label: 'B', html: 'deferred' },
        { label: 'C', html: 'afforded' },
        { label: 'D', html: 'presumed' }
      ],
      key: 'C',
      explanation: `Hardening move: secondary meaning of standard academic vocabulary ("afforded" = provided or furnished, rather than having enough money to buy) resolved across a problem-to-solution contrast between explosive open candles and wire-gauze containment. Distractors: A ("curtailed" = reduced) reverses polarity; B ("deferred" = postponed) fails to match supplying an immediate practical tool; D ("presumed") misattributes assumption to an inanimate lamp.`
    },
    {
      number: 2,
      domain: 'Craft and Structure',
      skill: 'Words in Context',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Unlike lowland waterfowl that refuel frequently along coastal marshes, bar-headed geese migrate directly over Himalayan ridges exceeding 7,000 meters, where thin, freezing air leaves little oxygen for sustained flapping. Tracking collars indicate that birds glide selectively along upward slope drafts rather than climbing steeply through headwinds, allowing them to ______ dwindling fat reserves across the crossing.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'husband' },
        { label: 'B', html: 'squander' },
        { label: 'C', html: 'replenish' },
        { label: 'D', html: 'deplete' }
      ],
      key: 'A',
      explanation: `Hardening move: secondary meaning ("husband" = conserve or manage frugally) paired with an opening contrast ("Unlike lowland waterfowl that refuel frequently"). Because the geese cannot feed high above 7,000 meters, riding slope drafts conserves existing fat stores. Distractors: B ("squander") and D ("deplete") reverse the energy-saving logic; C ("replenish") ignores the opening contrast indicating no refueling occurs mid-crossing.`
    },
    {
      number: 3,
      domain: 'Craft and Structure',
      skill: 'Words in Context',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `To casual visitors, the calm limestone terraces and velvet turf of Kyoto's moss gardens appear effortlessly timeless. To botanists examining centuries-old monastery ledgers, however, subtle shifts in bryophyte species composition ______ decades of deliberate pruning, drainage trenching, and charcoal mulching that gardeners concealed behind winding paths.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'preclude' },
        { label: 'B', html: 'disguise' },
        { label: 'C', html: 'forestall' },
        { label: 'D', html: 'betray' }
      ],
      key: 'D',
      explanation: `Hardening move: secondary meaning ("betray" = unintentionally disclose or reveal despite concealment) anchored by an appearance-versus-reality contrast ("appear effortlessly timeless... however... concealed"). Botanical species shifts expose the hidden maintenance. Distractors: A ("preclude" = make impossible) and C ("forestall" = prevent in advance) distort the timeline; B ("disguise") reverses polarity by claiming the clues hide what they actually uncover.`
    },
    {
      number: 4,
      domain: 'Craft and Structure',
      skill: 'Words in Context',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `After silver mines at Potosí flooded global bullion markets in the sixteenth century, Habsburg royal treasurers braced for rampant domestic inflation across Spain's inland provinces. Surprisingly, municipal grain ledgers from Castile show that retail wheat costs advanced at a remarkably ______ pace for nearly three decades, damped by fixed guild contracts and sluggish rural coinage circulation.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'volatile' },
        { label: 'B', html: 'measured' },
        { label: 'C', html: 'headlong' },
        { label: 'D', html: 'haphazard' }
      ],
      key: 'B',
      explanation: `Hardening move: secondary adjective meaning ("measured" = restrained, moderate, and deliberate) contrasted across "Surprisingly" against "rampant domestic inflation" and reinforced by "damped by fixed guild contracts." Distractors: A ("volatile") and D ("haphazard") describe erratic swings unsupported by fixed contracts; C ("headlong") reverses polarity by implying reckless speed.`
    },
    {
      number: 5,
      domain: 'Craft and Structure',
      skill: 'Text Structure and Purpose',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Landscape architects designing civic parks traditionally pour concrete walkways along geometric grids before opening a site to pedestrians. <span class="underlined-claim">Within weeks of opening, however, commuters frequently carve muddy shortcuts across lawns—known as "desire paths"—where rigid angles ignore actual walking trajectories between transit stops and street corners.</span> Rather than fencing off trampled turf, planners at several Scandinavian campuses now delay paving new quads for an entire academic year, letting foot traffic trace optimal routes in winter snow before laying permanent stone.`,
      stem: `Which choice best describes the function of the underlined sentence in the text as a whole?`,
      choices: [
        { label: 'A', html: 'It identifies a practical mismatch between conventional walkway planning and pedestrian behavior that the campus strategy described later is designed to resolve.' },
        { label: 'B', html: 'It demonstrates that commuters generally prefer walking across muddy grass rather than using paved stone walkways in civic parks.' },
        { label: 'C', html: 'It argues that installing protective fencing around newly seeded park lawns costs more than delaying concrete construction until winter.' },
        { label: 'D', html: 'It illustrates how severe Scandinavian winter weather prevents landscape architects from pouring concrete along geometric grids.' }
      ],
      key: 'A',
      explanation: `Hardening move: problem-diagnosis pivot connecting standard practice to an innovative workaround. The underlined sentence uses "however" to expose why geometric grids fail real commuters, motivating the delayed-paving approach detailed in the final sentence. Distractors: B misattributes preference for mud instead of direct routes; C invents a cost comparison; D misreads winter snow as a construction barrier rather than a route-recording tool.`
    },
    {
      number: 6,
      domain: 'Craft and Structure',
      skill: 'Text Structure and Purpose',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      poem: [
        'Here drills once split the blue-veined hillside slate,',
        'Each chiseled shelf stepped downward toward the core;',
        'Now rainwater collects behind the gate,',
        'And swallows skim a mirror with no shore.',
        'What yielded roof-tiles for a hundred towns',
        'Now holds inverted clouds and birch-tree crowns.'
      ],
      stem: `Which choice best states the main purpose of the text?`,
      choices: [
        { label: 'A', html: 'To warn that rising rainwater inside abandoned quarries threatens nearby birch forests and swallow habitats' },
        { label: 'B', html: 'To explain the stonecutting techniques workers used to shape blue-veined slate into residential roof-tiles' },
        { label: 'C', html: 'To argue that towns should halt hillside quarrying so natural rainwater basins can form across the landscape' },
        { label: 'D', html: 'To contrast a site\'s former use in stone extraction with its quiet transformation into a natural reflective basin' }
      ],
      key: 'D',
      explanation: `Hardening move: temporal structural turn ("once... Now") juxtaposing industrial extraction ("drills once split... yielded roof-tiles") with tranquil ecological reflection ("rainwater collects... swallows skim a mirror... holds inverted clouds"). Distractors: A reverses peaceful imagery into ecological threat; B focuses narrowly on quarrying mechanics absent from the poem; C invents an environmental policy plea.`
    },
    {
      number: 7,
      domain: 'Craft and Structure',
      skill: 'Cross-Text Connections',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      texts: [
        {
          label: 'Text 1',
          body: `Hydrologists studying western North American watersheds note that dense willow thickets lining creek banks evaporate substantial groundwater through summer foliage. Because beaver dams impound slow-moving ponds that expand riverside willow stands, critics of stream restoration contend that <span class="underlined-claim">reintroducing beavers to arid canyons accelerates net water loss and leaves downstream corridors more vulnerable to late-summer wildfire</span>.`
        },
        {
          label: 'Text 2',
          body: `Aerial thermal surveys following five major California and Idaho wildfires challenge the assumption that beaver-impounded wetlands dry out surrounding valleys. Although ponded reaches indeed support dense transpiring willows, saturated alluvial aquifers beneath beaver complexes remain hydrated through August drought; during severe fires, vegetation within thirty meters of active beaver dams stayed three times greener than adjacent undammed stream banks, acting as wet refuges for amphibians and songbirds.`
        }
      ],
      stem: `Based on the texts, how would the author of Text 2 most likely respond to the underlined claim in Text 1?`,
      choices: [
        { label: 'A', html: 'By arguing that hydrologists in Text 1 failed to recognize that dense willow stands evaporate groundwater during summer' },
        { label: 'B', html: 'By asserting that reintroducing beavers prevents major wildfires from igniting anywhere within arid western watersheds' },
        { label: 'C', html: 'By acknowledging that beaver ponds sustain transpiring willows while citing post-fire surveys showing that beaver-saturated soil actually preserves green, fire-resistant corridors' },
        { label: 'D', html: 'By contending that beaver dams drain surrounding alluvial aquifers so that willow thickets cannot survive into late summer' }
      ],
      key: 'C',
      explanation: `Hardening move: cross-text concession paired with empirical counterevidence plus an accurate-detail trap in Choice A. Text 2 explicitly concedes willow transpiration ("Although ponded reaches indeed support dense transpiring willows") while proving via post-fire surveys that saturated aquifers keep dam-adjacent strips green and fire-resistant. Distractors: A cites willow evaporation, which Text 1 already states; B overstates local wet refuges as watershed-wide fire prevention; D reverses Text 2's aquifer-hydration finding.`
    },
    {
      number: 8,
      domain: 'Information and Ideas',
      skill: 'Central Ideas and Details',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Written sagas long led historians to attribute the fourteenth-century abandonment of medieval Norse settlements in Greenland solely to a cooling climate ruining coastal pastures. Yet ancient DNA and lead-isotope signatures recovered from carved European chessmen, reliquaries, and crucifixes show that Greenland hunters supplied nearly all western European walrus ivory between 1100 and 1350. As African elephant ivory re-entered Mediterranean workshops via restored Levant trade routes after 1300, demand for Arctic walrus tusks plummeted—undercutting the export commodity that had financed Greenlanders' vital imports of timber and iron tools.`,
      stem: `Which choice best states the main idea of the text?`,
      choices: [
        { label: 'A', html: 'Isotopic and genetic analyses reveal that Norse hunters abandoned coastal pastures after 1300 because western European workshops preferred timber and iron tools over carved ivory.' },
        { label: 'B', html: 'Biomolecular evidence from European artifacts indicates that declining demand for Arctic walrus ivory, alongside climatic cooling, eroded the trade economy sustaining medieval Greenland settlements.' },
        { label: 'C', html: 'Norse sagas accurately documented that restored Levant trade routes prevented Greenlanders from importing African elephant ivory into North Atlantic ports.' },
        { label: 'D', html: 'Ancient DNA studies prove that fourteenth-century cooling had no measurable impact on livestock pastures across medieval Norse Greenland.' }
      ],
      key: 'B',
      explanation: `Hardening move: multi-factor historical synthesis balancing existing climate accounts ("solely to a cooling climate") with new archaeological trade data showing how Mediterranean elephant ivory undercut Greenland's export base. Distractors: A confuses Greenland's vital <em>imports</em> (timber and iron) with European preferences; C reverses trade direction; D exaggerates "solely" into "no measurable impact."`
    },
    {
      number: 9,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Textual',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Northern glass frogs (<em>Hyalinobatrachium fleischmanni</em>) sleep perched atop translucent green leaves by day, yet their bodies blend almost seamlessly into foliage despite carrying bright crimson red blood cells. Biologists proposed that sleeping frogs achieve near-invisibility not by breaking down hemoglobin daily, but by actively sequestering nearly 90 percent of circulating red blood cells inside their reflective, crystal-lined livers—clearing skin capillaries of light-absorbing pigment until the frogs awaken at dusk.`,
      stem: `Which finding from a photoacoustic imaging study of resting and active glass frogs would most directly support the biologists' proposal?`,
      choices: [
        { label: 'A', html: 'When glass frogs enter daytime sleep, total hemoglobin mass measured across the entire frog drops by nearly 90 percent before regenerating after sunset.' },
        { label: 'B', html: 'Adult glass frogs exhibit slight liver enlargement for several hours immediately following large nocturnal insect meals.' },
        { label: 'C', html: 'Sleeping glass frogs consistently choose thicker, darker leaves on overcast mornings than on bright sunny afternoons.' },
        { label: 'D', html: 'As glass frogs transition from nocturnal hopping to daytime sleep, total body hemoglobin remains constant while blood opacity drops sharply in skin capillaries and rises inside the liver.' }
      ],
      key: 'D',
      explanation: `Hardening move: rival-mechanism discrimination. To confirm reversible sequestration over daily hemoglobin destruction, imaging must show constant whole-body hemoglobin alongside opposing shifts out of capillaries and into the liver—exactly what Choice D supplies. Distractors: A supports the rejected breakdown-and-resynthesis rival; B reflects digestion rather than sleep camouflage; C describes behavioral site selection.`
    },
    {
      number: 10,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Textual',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Modern Portland cement piers routinely crack and crumble within decades of seawater exposure, whereas unreinforced Roman harbor breakwaters built two millennia ago remain intact. Materials scientists recently challenged the assumption that tiny white lime clasts inside Roman mortar were merely signs of sloppy mixing; instead, they hypothesized that builders deliberately used reactive quicklime ("hot mixing") so that water seeping into future fractures would recrystallize calcium carbonate and seal cracks autonomously.`,
      stem: `Which experimental result would most directly support the materials scientists' hypothesis?`,
      choices: [
        { label: 'A', html: 'Mortar blocks cast with hot-mixed quicklime completely sealed artificially induced 0.5-millimeter fractures within weeks of seawater immersion, whereas cold-mixed control blocks lacking reactive lime clasts remained cracked.' },
        { label: 'B', html: 'Core samples drilled from surviving Roman harbor breakwaters consistently contain volcanic ash quarried near Mount Vesuvius alongside crushed limestone aggregate.' },
        { label: 'C', html: 'Hot-mixed mortar formulations cured faster in dry laboratory ovens than cold-mixed lime mortars prepared at room temperature.' },
        { label: 'D', html: 'Unreinforced Roman seawalls constructed in sheltered Mediterranean coves show less surface abrasion than piers exposed to North Atlantic storms.' }
      ],
      key: 'A',
      explanation: `Hardening move: controlled experimental isolation testing the self-healing mechanism. Choice A directly isolates hot-mixed quicklime clasts against cold-mixed controls and verifies autonomous fracture sealing upon seawater entry. Distractors: B cites volcanic ash (a known Roman ingredient unrelated to testing quicklime crack sealing); C measures dry curing speed rather than water-triggered self-repair; D introduces an environmental-exposure confound.`
    },
    {
      number: 11,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Quantitative',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Municipal policy analysts hypothesized that eliminating daily overdue fines causes patrons to keep borrowed books longer primarily in higher-income neighborhoods—where modest penalties previously exerted little financial deterrence—whereas patrons in lower-income neighborhoods return books at roughly the same pace before and after fine abolition. Researchers tracked return intervals across 42 city library branches.`,
      table: {
        title: 'Median Days Past Due Date Before Book Return Across 42 City Branches',
        headers: ['Branch Neighborhood Income Tier', 'Prior to Fine Abolition', 'One Year After Fine Abolition'],
        rows: [
          ['Higher-Income Branches', '6.4', '6.8'],
          ['Middle-Income Branches', '7.1', '7.5'],
          ['Lower-Income Branches', '8.2', '13.6']
        ]
      },
      stem: `Which choice best describes data from the table that weaken the analysts' hypothesis?`,
      choices: [
        { label: 'A', html: 'At middle-income branches, the median return delay increased slightly from 7.1 days prior to fine abolition to 7.5 days one year afterward.' },
        { label: 'B', html: 'Before overdue fines were eliminated, lower-income branches already recorded a longer median return delay (8.2 days) than higher-income branches (6.4 days).' },
        { label: 'C', html: 'After fine abolition, median overdue duration rose by only 0.4 days at higher-income branches (from 6.4 to 6.8 days) but jumped by 5.4 days at lower-income branches (from 8.2 to 13.6 days).' },
        { label: 'D', html: 'One year after fine abolition, higher-income branches maintained a shorter median return delay (6.8 days) than middle-income branches (7.5 days).' }
      ],
      key: 'C',
      explanation: `Hardening move: comparative before-and-after contrast spanning both target groups. Choices A, B, and D state true numbers from the table yet fail to test the analysts' differential-change claim: A isolates only middle-income branches; B cites pre-policy baseline alone without measuring the effect of fine abolition; D compares post-policy levels between higher- and middle-income tiers without pre-policy change or lower-income data. Only Choice C measures the post-abolition shift in both higher-income (+0.4 days) and lower-income (+5.4 days) branches, reversing both predictions.`
    },
    {
      number: 12,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Quantitative',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Naval engineers hypothesized that micro-ribbed silicone hull films deter barnacle attachment almost as effectively as toxic copper-oxide paint when cargo vessels cruise at 18 knots, yet fail to prevent heavy fouling when vessels sit idle at dock (0 knots), where water shear cannot sweep away settling larvae.`,
      table: {
        title: 'Mean Barnacle Density (individuals per m²) After 90 Days by Hull Coating and Speed',
        headers: ['Hull Coating', 'Idle at Dock (0 knots)', 'Cruising Speed (18 knots)'],
        rows: [
          ['Copper-Oxide Paint', '14', '9'],
          ['Micro-Ribbed Silicone', '118', '11'],
          ['Smooth Uncoated Epoxy', '245', '132']
        ]
      },
      stem: `Which choice most effectively uses data from the table to support both aspects of the engineers' hypothesis?`,
      choices: [
        { label: 'A', html: 'At 0 knots, micro-ribbed silicone accumulated fewer than half as many barnacles as smooth uncoated epoxy did (118 vs. 245 per m²), demonstrating measurable fouling reduction at dock.' },
        { label: 'B', html: 'At 18 knots, micro-ribbed silicone kept barnacle density nearly as low as copper-oxide paint did (11 vs. 9 per m²), whereas at 0 knots its barnacle density rose more than eightfold above copper paint (118 vs. 14 per m²).' },
        { label: 'C', html: 'Smooth uncoated epoxy experienced a sharp drop in barnacle density between 0 knots and 18 knots, falling from 245 to 132 individuals per m².' },
        { label: 'D', html: 'Copper-oxide paint maintained low barnacle densities across both operating regimes, averaging 14 individuals per m² at dock and 9 per m² at 18 knots.' }
      ],
      key: 'B',
      explanation: `Hardening move: dual-condition comparative evidence pairing two target coatings across two speeds. Only Choice B compares micro-ribbed silicone against copper-oxide paint at 18 knots (11 vs. 9, supporting cruising parity) AND at 0 knots (118 vs. 14, >8× higher, confirming idle-dock failure). Distractors: A omits copper paint and 18 knots; C examines the wrong coating row (uncoated epoxy); D reports copper paint alone.`
    },
    {
      number: 13,
      domain: 'Information and Ideas',
      skill: 'Inferences',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Along the frigid Altiplano plateau bordering Lake Titicaca at 3,800 meters, pre-Columbian farmers dug wide canals to heap soil into elevated planting beds known as <em>camellones</em>. Modern agronomists initially assumed <em>camellones</em> served solely to lift potato roots above seasonal summer floodwaters. Yet while the raised soil beds indeed prevent waterlogging during wet months, thermal sensors installed in reconstructed plots show that water-filled canals absorb solar radiation all afternoon and release heat into adjacent beds through freezing nights—raising root-zone temperatures by up to 3°C during sudden autumn frosts—whereas flat plots lacking canals suffered severe crop kill. Consequently, farmers building <em>camellones</em> gained ______`,
      stem: `Which choice most logically completes the text?`,
      choices: [
        { label: 'A', html: 'greater protection against sudden autumn frosts than against summer floodwaters on high-altitude Altiplano plots.' },
        { label: 'B', html: 'higher potato yields exclusively from canal heat retention rather than from elevating roots above floodwaters.' },
        { label: 'C', html: 'complete immunity from freezing autumn temperatures whenever daytime sunshine warmed Lake Titicaca.' },
        { label: 'D', html: 'microclimate frost mitigation from canal heat retention in addition to floodwater drainage for their crops.' }
      ],
      key: 'D',
      explanation: `Hardening move: dual-function synthesis resolving an over-narrow initial assumption ("solely to lift potato roots above seasonal summer floodwaters"). Because the passage confirms BOTH wet-season drainage protection AND up to 3°C nighttime frost warming from solar-heated canals, Choice D follows strictly without overclaiming. Distractors: A invents an unsupported relative ranking; B introduces exclusivity ("exclusively") that contradicts confirmed waterlogging protection; C exaggerates 3°C warming into "complete immunity."`
    },
    {
      number: 14,
      domain: 'Information and Ideas',
      skill: 'Inferences',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `In captive colonies of common vampire bats, individuals typically groom roostmates reciprocally every evening. When researchers injected a subset of bats with a harmless bacterial protein that induces temporary lethargy without altering scent or making bats contagious, the injected bats rested motionless and stopped initiating grooming, and overall mutual grooming involving them dropped sharply. However, proximity loggers revealed that healthy bats still perched shoulder-to-shoulder beside lethargic roostmates during daylight rest and did not retreat when injected bats approached feeding dishes. These observations indicate that reduced grooming during illness likely stems from ______`,
      stem: `Which choice most logically completes the text?`,
      choices: [
        { label: 'A', html: 'reduced social initiation by lethargic bats themselves rather than active avoidance by healthy roostmates.' },
        { label: 'B', html: 'healthy roostmates detecting contagious pathogens through scent cues and retreating from feeding dishes.' },
        { label: 'C', html: 'vampire bats abandoning all reciprocal grooming across the entire colony whenever even one member turns lethargic.' },
        { label: 'D', html: 'healthy roostmates preventing motionless individuals from perching shoulder-to-shoulder on daylight roosts.' }
      ],
      key: 'A',
      explanation: `Hardening move: behavioral asymmetry inference distinguishing passive withdrawal from active ostracism. Healthy bats neither fled feeding dishes nor avoided shoulder-to-shoulder contact, whereas lethargic bats ceased initiating grooming—pointing directly to reduced initiation by sick individuals rather than avoidance by healthy peers. Distractors: B contradicts "without altering scent" and "did not retreat"; C exaggerates scope across the entire colony; D reverses the proximity-logger finding.`
    },
    {
      number: 15,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Subsea alternating-current transmission cables lose substantial electrical energy to cable capacitance over distances exceeding eighty ______ engineers increasingly install high-voltage direct-current interconnectors to route offshore wind power efficiently to coastal grids.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'kilometers, consequently,' },
        { label: 'B', html: 'kilometers consequently,' },
        { label: 'C', html: 'kilometers; consequently,' },
        { label: 'D', html: 'kilometers; because' }
      ],
      key: 'C',
      explanation: `Hardening move: conjunctive-adverb boundary paired with a semicolon-fragment trap. Two complete independent clauses ("Subsea... cables lose... eighty kilometers" and "engineers increasingly install...") must be joined by a semicolon before the conjunctive adverb "consequently," (C). Distractors: A creates a comma splice; B creates a fused run-on; D uses subordinating "because" after a semicolon, turning the second clause into a fragment.`
    },
    {
      number: 16,
      domain: 'Standard English Conventions',
      skill: 'Form, Structure, and Sense',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Carved from fine-grained pink sandstone during the late tenth century, ______ remains remarkably intact within Banteay Srei's jungle precinct despite more than a millennium of torrential seasonal monsoons and encroaching tree roots.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'art historians have long admired how the Khmer temple complex' },
        { label: 'B', html: 'the ornate Khmer temple complex' },
        { label: 'C', html: 'the Khmer temple complex\'s architectural reputation' },
        { label: 'D', html: 'the exquisite craftsmanship of the Khmer temple complex' }
      ],
      key: 'B',
      explanation: `Hardening move: possessive dangling-modifier trap. The opening participial phrase ("Carved from fine-grained pink sandstone...") must directly precede the physical structure that was carved and "remains remarkably intact"—"the ornate Khmer temple complex" (B). Distractors: A puts "art historians" in the subject slot; C ("reputation") and D ("craftsmanship") attach abstract head nouns that cannot physically be carved from sandstone.`
    },
    {
      number: 17,
      domain: 'Standard English Conventions',
      skill: 'Form, Structure, and Sense',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Working solo across six continents during the late nineteenth century without photographic color film, botanical painter Marianne North, whose 832 oil studies still hang wall-to-wall at Kew Gardens, ______ rare tropical blooms inside their native ecosystems rather than isolating clipped specimens against blank parchment.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'depicted' },
        { label: 'B', html: 'depicting' },
        { label: 'C', html: 'having depicted' },
        { label: 'D', html: 'to depict' }
      ],
      key: 'A',
      explanation: `Hardening move: missing main-clause finite verb disguised by an embedded relative-clause verb ("still hang" inside ", whose 832 oil studies still hang...,"). Because the main subject "botanical painter Marianne North" has not yet received a predicate verb, only the finite past-tense verb "depicted" (A) completes the sentence. Choices B, C, and D supply nonfinite verb forms that produce a sentence fragment.`
    },
    {
      number: 18,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Living in pitch-black limestone aquifers beneath Slovenia and Croatia, the olm—a blind, translucent cave salamander that survives up to a decade without ______ on electroreceptors along its snout to detect faint muscle currents from drifting crustaceans.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'food, relies' },
        { label: 'B', html: 'food relies' },
        { label: 'C', html: 'food; relies' },
        { label: 'D', html: 'food—relies' }
      ],
      key: 'D',
      explanation: `Hardening move: paired em-dash appositive boundary before a delayed main verb. Because the nonessential definition of "the olm" opens with an em-dash ("the olm—a blind..."), it must close with a matching em-dash immediately after "food" ("food—relies", D) before continuing to the main predicate "relies." Distractors: A mismatches an opening em-dash with a comma; B leaves the appositive unclosed; C inserts an illegal semicolon between subject and verb.`
    },
    {
      number: 19,
      domain: 'Standard English Conventions',
      skill: 'Form, Structure, and Sense',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `The fragile brown wax cylinders stored inside the folklore archive's climate-controlled vault—each etched during a single field visit with a brass recording horn before portable tape existed—______ regional ballad cadences now lost to modern notation.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'preserves' },
        { label: 'B', html: 'preserve' },
        { label: 'C', html: 'has preserved' },
        { label: 'D', html: 'was preserving' }
      ],
      key: 'B',
      explanation: `Hardening move: long-distance plural subject-verb agreement across singular distractors ("archive's", "vault", "each", "visit", "horn", "tape"). The true grammatical subject is plural "cylinders," requiring the plural verb "preserve" (B). Distractors: A ("preserves"), C ("has preserved"), and D ("was preserving") all take singular verbs triggered by nearby singular nouns.`
    },
    {
      number: 20,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Microbiologist Gail Vance's study of <em>Pseudomonas syringae</em>, a widespread leaf-dwelling bacterium capable of catalyzing atmospheric ice ______ that crops can trigger local precipitation even in mild summer air.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'formation demonstrates' },
        { label: 'B', html: 'formation; demonstrates' },
        { label: 'C', html: 'formation, demonstrates' },
        { label: 'D', html: 'formation. Demonstrates' }
      ],
      key: 'C',
      explanation: `Hardening move: closing comma of a mid-sentence nonessential appositive positioned right before the main verb. The appositive defining "<em>Pseudomonas syringae</em>" opens with a comma and must close with a comma after "formation" ("formation, demonstrates", C) so the main subject "study" joins cleanly to its predicate "demonstrates." Distractors: A omits the required closing comma; B and D sever subject from verb with a semicolon or period.`
    },
    {
      number: 21,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `To project harbor beacons twenty miles offshore without massive solid glass, French physicist Augustin-Jean Fresnel assembled three optical ______ a central bull's-eye lens, which focuses direct rays; concentric dioptric rings, which bend oblique light; and outer reflective prisms, which redirect steep upper rays.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'elements:' },
        { label: 'B', html: 'elements;' },
        { label: 'C', html: 'elements,' },
        { label: 'D', html: 'elements' }
      ],
      key: 'A',
      explanation: `Hardening move: colon introducing a three-part semicolon-delimited series. An independent clause ("French physicist... assembled three optical elements") requires a colon (A) to introduce the complex series whose items carry internal commas and are therefore separated by semicolons. Distractors: B misuses a semicolon before a list; C and D violate standard list-introduction punctuation.`
    },
    {
      number: 22,
      domain: 'Expression of Ideas',
      skill: 'Transitions',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Most desert reptiles must bask in open sunlight for hours each morning before their muscles reach peak sprinting speed, leaving them sluggish against early predators. ______ the nocturnal Namib web-footed gecko hunts actively across cool, wind-swept dunes at temperatures near 12°C, powering rapid bursts through cold-adapted muscle fibers.`,
      stem: `Which choice completes the text with the most logical transition?`,
      choices: [
        { label: 'A', html: 'Therefore,' },
        { label: 'B', html: 'Specifically,' },
        { label: 'C', html: 'Similarly,' },
        { label: 'D', html: 'By contrast,' }
      ],
      key: 'D',
      explanation: `Hardening move: inter-species behavioral contrast. Sentence 1 describes reptiles requiring prolonged sun-basking to reach sprinting speed, whereas sentence 2 introduces a gecko species that sprints rapidly across cold nocturnal dunes—requiring "By contrast," (D). Distractors: A falsely frames cold-adapted hunting as an effect of heat-dependent basking; B falsely frames an opposing exception as elaboration; C falsely signals similarity.`
    },
    {
      number: 23,
      domain: 'Expression of Ideas',
      skill: 'Transitions',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Before the 1850s, converting brittle pig iron into malleable structural steel required days of labor-intensive hearth refining to burn away excess carbon. ______ steel remained far too expensive for long-span railway bridges or oceangoing hulls until Henry Bessemer blew compressed air straight through molten iron to oxidize impurities in under twenty minutes.`,
      stem: `Which choice completes the text with the most logical transition?`,
      choices: [
        { label: 'A', html: 'Granted,' },
        { label: 'B', html: 'Instead,' },
        { label: 'C', html: 'Consequently,' },
        { label: 'D', html: 'However,' }
      ],
      key: 'C',
      explanation: `Hardening move: historical cause-and-effect tracking economic scarcity directly back to production difficulty. Because pre-1850s refining required days of intensive labor, steel stayed prohibitively costly until Bessemer's process—"Consequently," (C). Distractors: A signals concession; B signals replacement; D falsely signals contrast between slow refining and high steel prices.`
    },
    {
      number: 24,
      domain: 'Expression of Ideas',
      skill: 'Transitions',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Archivists traditionally maintain museum vaults at a rigid 50 percent relative humidity year-round to keep medieval parchment manuscripts from cracking in winter dryness or warping in summer damp. ______ conservation surveys across northern European libraries found that tightly sealed mechanical climate systems still suffer sudden equipment failures during power outages, exposing fragile vellum to far sharper humidity shocks than gently ventilated stone basements produce.`,
      stem: `Which choice completes the text with the most logical transition?`,
      choices: [
        { label: 'A', html: 'Consequently,' },
        { label: 'B', html: 'Even so,' },
        { label: 'C', html: 'Likewise,' },
        { label: 'D', html: 'For instance,' }
      ],
      key: 'B',
      explanation: `Hardening move: operational concession/limitation contrasting intended precision against real-world failure. Even though strict 50% humidity targets aim to shield parchment, mechanical outages expose collections to sharper shocks—requiring "Even so," (B). Distractors: A falsely presents outages and basement comparisons as consequences of 50% targets; C signals similarity; D misframes a failure mode as an example of stable climate preservation.`
    },
    {
      number: 25,
      domain: 'Expression of Ideas',
      skill: 'Rhetorical Synthesis',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      notesIntro: 'While researching a topic, a student has taken the following notes:',
      notes: [
        'Located in Peru\'s arid Supe Valley, the ancient urban complex of Caral-Supe flourished roughly 5,000 years ago.',
        'Archaeologists once assumed that monumental stone pyramids and sunken plazas could arise only in societies dependent on intensive cereal farming.',
        'Excavations at Caral-Supe uncovered six large terraced pyramids, residential quarters, and ceremonial amphitheaters dating to 3000–1800 BCE.',
        'Botanical remains show residents cultivated squash, beans, and cotton for fishing nets, while obtaining most dietary protein from coastal anchovies and sardines rather than maize or other staple grains.',
        'Lead excavator Ruth Shady concluded that maritime fishing surpluses—not grain agriculture—underwrote Caral-Supe\'s monumental construction.'
      ],
      stem: `The student wants to challenge the traditional view that monumental stone architecture appeared only after intensive grain agriculture, using evidence from Caral-Supe. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        { label: 'A', html: 'Located in Peru\'s Supe Valley, the 5,000-year-old site of Caral-Supe contains six large terraced pyramids, residential quarters, and ceremonial amphitheaters built between 3000 and 1800 BCE.' },
        { label: 'B', html: 'Lead excavator Ruth Shady documented that residents of Caral-Supe grew cotton for fishing nets alongside squash and beans in Peru\'s arid Supe Valley.' },
        { label: 'C', html: 'Archaeologists excavated Caral-Supe to verify that intensive maize cultivation supported Peru\'s earliest terraced stone pyramids and sunken plazas 5,000 years ago.' },
        { label: 'D', html: 'Excavations at 5,000-year-old Caral-Supe challenge the view that monumental architecture required grain farming, showing that builders erected six terraced pyramids and ceremonial amphitheaters on a maritime economy anchored by coastal fish rather than staple grains.' }
      ],
      key: 'D',
      explanation: `Hardening move: multi-requirement argumentative synthesis pairing the contested archaeological assumption, the monumental structures at Caral-Supe, and the non-grain maritime food evidence. Distractors: A omits both the traditional assumption and the maritime diet; B omits monumental architecture and the challenge to grain-first theory; C reverses the finding by attributing pyramids to maize.`
    },
    {
      number: 26,
      domain: 'Expression of Ideas',
      skill: 'Rhetorical Synthesis',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      notesIntro: 'While researching a topic, a student has taken the following notes:',
      notes: [
        'La Gomera is a rugged volcanic island in Spain\'s Canary Islands archipelago, sliced by deep ravines that once isolated farming villages.',
        'For centuries, islanders have communicated across valleys up to three kilometers wide using Silbo Gomero, a whistled register of Spanish.',
        'Rather than inventing an arbitrary code of signals, whistlers map Spanish vowels onto distinct pitch frequencies and consonants onto sharp pitch rises, drops, or interruptions.',
        'By converting phonetic contrasts into piercing whistles above 1,000 hertz, Silbo Gomero carries clear speech over howling trade winds.',
        'Functional MRI scans show experienced whistlers process Silbo Gomero in the brain\'s left-hemisphere language areas rather than solely as musical tones.'
      ],
      stem: `The student wants to explain how Silbo Gomero preserves spoken Spanish meaning across steep mountain terrain for an audience unfamiliar with the Canary Islands. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        { label: 'A', html: 'On La Gomera—a ravine-sliced volcanic island in Spain\'s Canary Islands—residents communicate across three-kilometer valleys using Silbo Gomero, mapping Spanish vowels and consonants onto piercing pitch frequencies and contours that carry speech clearly over wind.' },
        { label: 'B', html: 'Functional MRI scans indicate that experienced practitioners of Silbo Gomero process its whistles in left-hemisphere brain regions associated with spoken language rather than solely as music.' },
        { label: 'C', html: 'Residents of Spain\'s Canary Islands have long used Silbo Gomero, an ancient signaling system whose piercing whistles travel up to three kilometers across steep ravines.' },
        { label: 'D', html: 'Because trade winds drowned out spoken Spanish on La Gomera, villagers replaced Spanish grammar with an arbitrary musical code transmitted above 1,000 hertz.' }
      ],
      key: 'A',
      explanation: `Hardening move: dual constraint combining geographic orientation for an unfamiliar audience ("a ravine-sliced volcanic island in Spain's Canary Islands") with the phonetic pitch-mapping mechanism. Distractors: B spotlights neuroimaging without explaining terrain transmission or Canary Islands context; C omits how Spanish phonetics map onto whistles; D falsely describes Silbo Gomero as an arbitrary non-Spanish code.`
    },
    {
      number: 27,
      domain: 'Expression of Ideas',
      skill: 'Rhetorical Synthesis',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      notesIntro: 'While researching a topic, a student has taken the following notes:',
      notes: [
        'Until the 1920s, astronomers widely assumed that stars contained the same proportions of heavy elements—such as iron and silicon—as Earth\'s crust.',
        'In her 1925 Harvard doctoral thesis, astrophysicist Cecilia Payne-Gaposchkin applied Meghnad Saha\'s thermal ionization equations to stellar absorption spectra.',
        'Her calculations revealed that stars are composed overwhelmingly of hydrogen and helium, making heavy elements mere trace impurities.',
        'Prominent astronomer Henry Norris Russell initially doubted the result and persuaded Payne-Gaposchkin to label her hydrogen abundance "almost certainly not real" in print.',
        'Four years later, Russell\'s own independent spectral measurements confirmed her hydrogen-dominated model, which became a cornerstone of modern astrophysics.'
      ],
      stem: `The student wants to contrast the initial skepticism toward Cecilia Payne-Gaposchkin's 1925 finding with its later confirmation, while specifying the evidence she used. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        { label: 'A', html: 'Until the 1920s, astronomers assumed stars matched Earth\'s rocky composition, until Cecilia Payne-Gaposchkin analyzed stellar absorption spectra with thermal ionization equations in her 1925 Harvard thesis.' },
        { label: 'B', html: 'Although Henry Norris Russell initially rejected Cecilia Payne-Gaposchkin\'s 1925 thesis, his independent measurements four years later confirmed her model of hydrogen-dominated stars.' },
        { label: 'C', html: 'Although Henry Norris Russell initially doubted Cecilia Payne-Gaposchkin\'s 1925 finding—derived by applying thermal ionization equations to stellar absorption spectra—his own measurements four years later confirmed her conclusion that stars consist overwhelmingly of hydrogen and helium.' },
        { label: 'D', html: 'Persuaded by Henry Norris Russell in 1925, Cecilia Payne-Gaposchkin abandoned thermal ionization equations after labeling her own hydrogen measurements unreal in print.' }
      ],
      key: 'C',
      explanation: `Hardening move: multi-requirement synthesis demanding BOTH the contrast (initial skepticism vs. later confirmation) AND the specific analytical evidence (thermal ionization equations applied to stellar absorption spectra). Distractors: A omits skepticism and 1929 confirmation; B omits Payne-Gaposchkin's spectral-ionization evidence; D falsely asserts she abandoned ionization equations.`
    }
  ]
};

const rwM2 = {
  id: 'rw-m2',
  section: 'Reading and Writing',
  sectionNumber: 1,
  moduleNumber: 2,
  tier: 'Band 7 Max • Module 2',
  title: 'Section 1, Module 2: Reading and Writing',
  shortTitle: 'R&W Module 2 (Upper)',
  durationSeconds: 32 * 60,
  totalQuestions: 27,
  scoredQuestions: 25,
  pretestQuestions: [3, 12],
  directions: RW_DIRECTIONS,
  questions: [
    {
      number: 1,
      domain: 'Craft and Structure',
      skill: 'Words in Context',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Before London physician Nathaniel Bagshaw Ward sealed fern spores inside glass terrariums in 1829, virtually every shipment of live tropical seedlings perished during months-long ocean voyages from salt spray and erratic cabin temperatures. Because a tight glass enclosure condensed internal moisture back into soil while blocking briny air, the Wardian case could ______ the cellular desiccation that had doomed earlier botanical expeditions.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'precipitate' },
        { label: 'B', html: 'arrest' },
        { label: 'C', html: 'catalog' },
        { label: 'D', html: 'disperse' }
      ],
      key: 'B',
      explanation: `Hardening move: secondary meaning of standard vocabulary ("arrest" = halt or check a physical process, not detain legally) resolved across a problem-to-solution causal contrast. Sealing moisture inside the glass halted the drying that killed prior shipments. Distractors: A ("precipitate" = trigger prematurely) reverses polarity; C ("catalog") is an archival action; D ("disperse" = scatter) clashes with preventing internal dehydration.`
    },
    {
      number: 2,
      domain: 'Craft and Structure',
      skill: 'Words in Context',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `When Charles Wheatstone demonstrated his mirror stereoscope to London physicists in 1838, critics initially refused to ______ the claim that two flat, slightly offset sketches could fuse in the brain into a single solid sculpture. Only after peering through the twin eyepieces themselves—experiencing sudden, unmistakable depth—did skeptical observers concede that binocular disparity alone constructs three-dimensional space.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'publicize' },
        { label: 'B', html: 'dispute' },
        { label: 'C', html: 'simulate' },
        { label: 'D', html: 'credit' }
      ],
      key: 'D',
      explanation: `Hardening move: secondary verb meaning ("credit" = believe or accept as credible, rather than assign praise or record a financial balance) anchored by a split clue ("refused to ______ the claim" and "Only after peering... did skeptical observers concede"). Distractors: A ("publicize") shifts to media promotion; B ("dispute") reverses polarity because critics initially disputed the claim; C ("simulate") makes no sense applied to an intellectual claim.`
    },
    {
      number: 3,
      domain: 'Craft and Structure',
      skill: 'Words in Context',
      difficulty: 'Hard',
      type: 'mc',
      pretest: true,
      passage: `Kangaroo rats thrive across parched Mojave sand flats for years without ever taking a sip of liquid water, surviving solely on moisture unlocked chemically while digesting dry mesquite seeds. Yet sustaining that metabolic independence ______ a steep physiological toll: the rodents must recirculate cooled air through elongated nasal passages on every exhale and sleep sealed inside humid burrows to curb respiratory water loss.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'exacts' },
        { label: 'B', html: 'waives' },
        { label: 'C', html: 'mitigates' },
        { label: 'D', html: 'offsets' }
      ],
      key: 'A',
      explanation: `Hardening move: secondary verb usage ("exacts" = demands or imposes a heavy cost) linked across a "Yet... toll:" contrast following apparent self-sufficiency. Distractors: B ("waives"), C ("mitigates"), and D ("offsets") all reverse polarity by claiming metabolic independence removes or softens the physiological cost.`
    },
    {
      number: 4,
      domain: 'Craft and Structure',
      skill: 'Words in Context',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Before Anni Albers joined the Bauhaus weaving workshop in 1922, many modernist architects dismissed woven textiles as purely decorative upholstery suited only for domestic parlors, viewing loom craft as too ______ to solve structural acoustic or light-control problems. Albers overturned that assumption by interweaving cellophane, horsehair, and chenille into sound-absorbing wall panels engineered directly for auditorium interiors.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'intricate' },
        { label: 'B', html: 'volatile' },
        { label: 'C', html: 'pedestrian' },
        { label: 'D', html: 'monumental' }
      ],
      key: 'C',
      explanation: `Hardening move: secondary adjective meaning ("pedestrian" = commonplace or lacking ambition, rather than on foot) inferred from architects' dismissive contrast between "purely decorative upholstery" and "structural acoustic or light-control problems." Distractors: A ("intricate") describes complexity rather than dismissive triviality; B ("volatile") implies instability; D ("monumental") reverses the disparaging tone.`
    },
    {
      number: 5,
      domain: 'Craft and Structure',
      skill: 'Text Structure and Purpose',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Consumers consistently value mundane objects—such as plain cardboard storage boxes or flat-pack bookshelves—far more highly when they assemble those items themselves than when purchasing identical pre-built versions. <span class="underlined-claim">Noticeably, this valuation premium vanishes completely if builders are instructed halfway through to disassemble their work, or if a missing screw prevents them from completing the final step.</span> Psychologists conclude that pride of effort drives inflated attachment only when labor culminates in a finished, functional product.`,
      stem: `Which choice best describes the function of the underlined sentence in the text as a whole?`,
      choices: [
        { label: 'A', html: 'It explains why pre-built bookshelves remain structurally sturdier than flat-pack versions assembled by consumers.' },
        { label: 'B', html: 'It specifies experimental boundary conditions that help isolate successful completion, rather than mere physical effort, as the source of the valuation effect.' },
        { label: 'C', html: 'It argues that incomplete consumer kits frustrate buyers primarily because replacement hardware is difficult to obtain.' },
        { label: 'D', html: 'It refutes the claim that consumers ever attach greater value to items they assemble themselves than to factory-built goods.' }
      ],
      key: 'B',
      explanation: `Hardening move: experimental boundary-condition isolation separating two confounded causes (effort vs. finished creation). Disassembly and incomplete steps both involve effort without a finished product and eliminate the premium—preparing the psychological conclusion in sentence 3. Distractors: A invents structural sturdiness; C misreads a test manipulation as retail frustration; D overstates boundary limits as a full refutation of the baseline phenomenon.`
    },
    {
      number: 6,
      domain: 'Craft and Structure',
      skill: 'Text Structure and Purpose',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Naturalists in seventeenth-century Europe traditionally depicted insects as isolated, pinned specimens floating against blank paper, severed from the plants that nourished them. In her 1705 Suriname folio <em>Metamorphosis Insectorum Surinamensium</em>, however, artist-entomologist Maria Sibylla Merian arranged caterpillars, pupae, and winged moths directly onto the leaves, stems, and blossoms they consumed—even etching chewed foliage and parasitoid wasps alongside each host species. By refusing to separate organism from food web, Merian visually transformed entomology from static cabinet taxonomy into ecological life-history observation.`,
      stem: `Which choice best states the main purpose of the text?`,
      choices: [
        { label: 'A', html: 'To explain how Maria Sibylla Merian\'s visual framing of insects within their plant environments pioneered an ecological perspective in natural history' },
        { label: 'B', html: 'To demonstrate that seventeenth-century European cabinets preserved pinned insect specimens less effectively than Suriname collections did' },
        { label: 'C', html: 'To compare the botanical accuracy of Merian\'s Suriname plant drawings with that of European landscape painters' },
        { label: 'D', html: 'To trace how parasitoid wasps damaged commercial foliage across Suriname during Merian\'s 1705 expedition' }
      ],
      key: 'A',
      explanation: `Hardening move: methodological contrast framing an artistic convention as an epistemic shift ("from static cabinet taxonomy into ecological life-history observation"). Distractors: B invents specimen-preservation problems; C invents an irrelevant comparison with landscape painters; D exaggerates a minor illustrative detail (parasitoid wasps) into the text's central topic.`
    },
    {
      number: 7,
      domain: 'Craft and Structure',
      skill: 'Cross-Text Connections',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      texts: [
        {
          label: 'Text 1',
          body: `Echolocating bats track flying insects by emitting rapid ultrasonic pulses and timing the echoes bouncing off prey wings. Under the passive acoustic camouflage model, certain nocturnal moths evade capture without alerting predators simply by sporting thick, sound-absorbing thoracic scales and wing fringes that dampen returning echoes below a bat's detection threshold.`
        },
        {
          label: 'Text 2',
          body: `Using high-speed infrared video and ultrasonic microphones, bioacousticians studied wild bats hunting earless moon moths (<em>Actias luna</em>) whose elongated hindwing tails spin continuously in flight. Bats failed to capture intact tailed moths on 66 percent of strikes—instead lunging repeatedly at fluttering tail tips well behind the body—whereas moths whose tails were trimmed were captured on 73 percent of attacks, even though thoracic scale thickness remained unchanged.`
        }
      ],
      stem: `Based on the texts, how does the finding in Text 2 relate to the passive acoustic camouflage model described in Text 1?`,
      choices: [
        { label: 'A', html: 'It confirms Text 1\'s model by demonstrating that trimming moon moth tails exposes bare thoracic skin that reflects louder ultrasonic echoes.' },
        { label: 'B', html: 'It disproves Text 1\'s premise that echolocating bats rely on reflected ultrasonic echoes to pursue moths in darkness.' },
        { label: 'C', html: 'It proves that sound-absorbing wing fringes prevent bats from detecting intact moon moths prior to launching an attack.' },
        { label: 'D', html: 'It identifies a mechanical sensory-decoy defense—deflecting bat strikes toward expendable spinning wing tails—that shields moon moths independently of the echo-dampening camouflage emphasized in Text 1.' }
      ],
      key: 'D',
      explanation: `Hardening move: cross-text mechanism differentiation holding Text 1's variable constant ("even though thoracic scale thickness remained unchanged"). Moon moths do not hide from detection—bats actively lunge at them, misled toward spinning hindwing tails rather than the vital body. Distractors: A contradicts unchanged thoracic scales; B contradicts bats tracking echoes toward the fluttering tails; C contradicts the 66 percent failed strike attempts.`
    },
    {
      number: 8,
      domain: 'Information and Ideas',
      skill: 'Central Ideas and Details',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Most animal skeletons harden around calcium minerals, which wear rapidly when scraping algae off wave-battered coastal rocks. Yet the gumboot chiton (<em>Cryptochiton stelleri</em>) grows razor-sharp feeding teeth coated in magnetite—an iron oxide far harder than stainless steel—synthesized directly at ambient ocean temperatures rather than in industrial furnaces. Materials chemists recently discovered that the chiton first deposits a pliable scaffold of protein chitin fibers containing trace iron; specialized cells then deliver oxygen and align nanometer-scale crystals so microcracks deflect harmlessly instead of shattering the tooth tip.`,
      stem: `Which choice best states the main idea of the text?`,
      choices: [
        { label: 'A', html: 'Gumboot chitons absorb dissolved stainless-steel particles from coastal rocks to harden their calcium-based feeding teeth.' },
        { label: 'B', html: 'Materials chemists have already replicated chiton magnetite teeth at furnace temperatures to replace conventional calcium alloys.' },
        { label: 'C', html: 'Gumboot chitons construct unusually durable magnetite teeth at seawater temperatures by guiding crystal alignment along a flexible protein fiber scaffold that resists fracture.' },
        { label: 'D', html: 'Calcium skeletons deflect microscopic cracks more effectively than nanometer-scale iron oxide crystals aligned along chitin fibers do.' }
      ],
      key: 'C',
      explanation: `Hardening move: multi-step biomineralization synthesis combining ambient-temperature synthesis, hardness advantage over calcium, and crack-deflecting crystal architecture. Distractors: A fabricates steel absorption; B reverses ambient temperature and invents industrial replication; D reverses the wear-resistance comparison.`
    },
    {
      number: 9,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Textual',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `On Indo-Pacific coral reefs, tiny cleaner wrasses (<em>Labroides dimidiatus</em>) remove parasites from larger reef fish at shared "cleaning stations," though cleaners occasionally prefer to nip nutritious client mucus instead. Marine ethologists proposed that cleaners actively restrain this mucus-biting impulse whenever bystander fish are watching—investing in cooperative grooming to attract future clients rather than merely reacting to retaliation from the fish currently being cleaned.`,
      stem: `Which experimental finding would most directly support the ethologists' proposal?`,
      choices: [
        { label: 'A', html: 'Predatory groupers darted away rapidly whenever cleaner wrasses nipped their gill covers, whereas herbivorous parrotfish remained stationary.' },
        { label: 'B', html: 'In aquarium trials with identical client species, cleaner wrasses bit client mucus markedly less often when a clear glass partition revealed watching bystander fish than when an opaque barrier hid the bystanders.' },
        { label: 'C', html: 'Cleaner wrasses spent more total minutes inspecting large reef sharks than inspecting smaller damselfish carrying equal parasite densities.' },
        { label: 'D', html: 'Bystander reef fish visited cleaning stations more frequently at dawn than at midday regardless of cleaner behavior.' }
      ],
      key: 'B',
      explanation: `Hardening move: rival-explanation isolation holding client identity/retaliation constant while manipulating bystander visibility alone (clear vs. opaque partition). Only Choice B isolates audience monitoring as the driver of cooperative restraint. Distractors: A tests client retaliation rather than audience observation; C confounds body size with time; D tracks time-of-day visitation unrelated to cleaner mucus-biting.`
    },
    {
      number: 10,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Textual',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `During waking hours, vertebrate neurons continuously shed soluble metabolic byproducts such as beta-amyloid into surrounding brain fluid, yet clearance surges dramatically only during deep non-REM sleep. Neurobiologists hypothesized that sleep accelerates waste removal not primarily because neurons slow byproduct generation at night, but because sleeping glial cells shrink in volume—widening fluid-filled interstitial channels so cerebrospinal fluid can flush through brain tissue more freely.`,
      stem: `Which finding from live two-photon brain imaging in mice would most directly support the neurobiologists' hypothesis?`,
      choices: [
        { label: 'A', html: 'Awake mice exercised on running wheels released higher quantities of cortical beta-amyloid than mice resting quietly inside darkened cages.' },
        { label: 'B', html: 'Mice deprived of non-REM sleep for twenty-four hours showed impaired spatial maze learning and elevated stress hormones the next morning.' },
        { label: 'C', html: 'Arterial vessel diameter across the mouse cerebral cortex remained nearly unchanged between waking rest and deep non-REM sleep.' },
        { label: 'D', html: 'Fluorescent tracers injected into cerebrospinal fluid traveled 60 percent farther through brain tissue in sleeping mice than in awake mice, accompanied by measurable widening of extracellular spaces during deep non-REM sleep.' }
      ],
      key: 'D',
      explanation: `Hardening move: mechanistic physical-pathway confirmation. Supporting the structural channel-widening hypothesis requires direct evidence of BOTH expanded extracellular channel space during sleep AND faster convective fluid transport through those spaces—exactly what Choice D reports. Distractors: A measures daytime production rate; B reports downstream cognitive deficit; C tracks vascular diameter rather than extracellular interstitial width.`
    },
    {
      number: 11,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Quantitative',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Cognitive psychologists hypothesized that students who practice active self-testing remember textbook passages better than peers who repeatedly reread chapters only after a multi-day delay; immediately following study, repeated rereaders should recall just as much or more because recent text exposure temporarily boosts familiarity.`,
      table: {
        title: 'Mean Passage Recall (%) by Study Method and Retention Interval',
        headers: ['Study Method', '5-Minute Delay', '7-Day Delay'],
        rows: [
          ['Repeated Rereading', '81%', '42%'],
          ['Active Self-Testing', '74%', '68%'],
          ['Single Read Only', '63%', '31%']
        ]
      },
      stem: `Which choice most effectively uses data from the table to support both components of the psychologists' hypothesis?`,
      choices: [
        { label: 'A', html: 'At the 5-minute delay, repeated rereaders outscored active self-testers (81% vs. 74%), whereas after 7 days active self-testers retained substantially more information than repeated rereaders (68% vs. 42%).' },
        { label: 'B', html: 'Between the 5-minute delay and the 7-day delay, active self-testers experienced only a 6-percentage-point drop in recall, falling from 74% to 68%.' },
        { label: 'C', html: 'At both the 5-minute and 7-day intervals, repeated rereaders recalled a higher percentage of passage details than students assigned to a single read only.' },
        { label: 'D', html: 'After 7 days, repeated rereaders lost nearly half of their initial recall score, falling from 81% at 5 minutes to 42% at one week.' }
      ],
      key: 'A',
      explanation: `Hardening move: time-by-strategy crossover comparison requiring BOTH groups at BOTH retention intervals. Only Choice A confirms that repeated rereading leads immediately (81% > 74% at 5 minutes) while active self-testing dominates after a week (68% > 42% at 7 days). Distractors: B omits repeated rereading; C compares against the single-read baseline instead of self-testing; D omits active self-testing.`
    },
    {
      number: 12,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Quantitative',
      difficulty: 'Hard',
      type: 'mc',
      pretest: true,
      passage: `Urban transportation planners hypothesized that installing protected bicycle lanes along commercial avenues reduces retail spending compared with retaining curbside automobile parking, reasoning that fewer parked cars curb impulse shopping stops. Researchers tracked weekly store transactions across 18 commercial street segments before and 12 months after street redesigns.`,
      table: {
        title: 'Mean Weekly Retail Transactions per Block Across 18 Commercial Segments',
        headers: ['Street Configuration', 'Before Redesign', '12 Months After Redesign'],
        rows: [
          ['Protected Bike Lane Added', '1,420', '1,605'],
          ['Curbside Parking Retained', '1,410', '1,435'],
          ['Sidewalk Widened (No Bike Lane)', '1,395', '1,490']
        ]
      },
      stem: `Which choice best describes data from the table that weaken the transportation planners' hypothesis?`,
      choices: [
        { label: 'A', html: 'Prior to redesign, blocks scheduled to receive protected bike lanes recorded nearly the same mean transaction volume (1,420) as blocks retaining curbside parking (1,410).' },
        { label: 'B', html: 'On blocks where sidewalks were widened without adding bike lanes, weekly retail transactions increased by 95 orders after the street redesign.' },
        { label: 'C', html: 'Weekly transactions rose by 185 on blocks receiving protected bike lanes (from 1,420 to 1,605), outpacing the 25-transaction gain on blocks that retained curbside parking (from 1,410 to 1,435).' },
        { label: 'D', html: 'Blocks retaining curbside parking experienced a modest increase in weekly retail transactions from 1,410 before redesign to 1,435 twelve months afterward.' }
      ],
      key: 'C',
      explanation: `Hardening move: before-and-after comparative falsification across both target configurations. Choices A, B, and D cite true numbers from the table yet fail to test the planners' comparative claim: A reports pre-redesign baseline only; B inspects the sidewalk-widened third group; D isolates curbside parking without checking bike-lane blocks. Only Choice C measures the post-redesign gain in both bike-lane (+185) and parking-retained (+25) blocks, directly refuting the hypothesized decline.`
    },
    {
      number: 13,
      domain: 'Information and Ideas',
      skill: 'Inferences',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Throughout eastern North America, wild Osage orange (<em>Maclura pomifera</em>) trees drop baseball-sized, bitter green fruits packed with hundreds of hard seeds. Unlike berries eaten by songbirds or nuts cached by squirrels, Osage orange fruits rot untouched beneath parent trees, ignored by modern deer, foxes, and bears. Yet fossilized dung heaps from extinct Pleistocene mastodons and giant ground sloths preserve intact, scarified seeds of closely related New World fruits, and intact <em>Maclura</em> seeds show higher germination rates after passing through the digestive tracts of modern Asian elephants. These findings suggest that ______`,
      stem: `Which choice most logically completes the text?`,
      choices: [
        { label: 'A', html: 'modern Asian elephants once ranged across eastern North America alongside Pleistocene mastodons before migrating across Eurasia.' },
        { label: 'B', html: '<em>Maclura pomifera</em> may originally have relied on now-extinct Pleistocene megafauna rather than modern North American mammals to disperse its large seeds.' },
        { label: 'C', html: 'wild Osage orange seeds are no longer capable of germinating anywhere in North America without first passing through an animal\'s digestive tract.' },
        { label: 'D', html: 'modern deer, foxes, and bears avoid Osage orange fruits solely because the trees evolved bitter pulp after Pleistocene extinctions.' }
      ],
      key: 'B',
      explanation: `Hardening move: ecological-anachronism inference combining modern non-consumption, Pleistocene fossil dung evidence, and functional gut-passage germination experiments with an extant megaherbivore proxy. Together, these clues support extinct megafaunal seed dispersal over modern mammals. Distractors: A misinterprets Asian elephants as an ancient North American native; C exaggerates "higher germination rates" into total impossibility; D invents post-Pleistocene evolution of bitterness.`
    },
    {
      number: 14,
      domain: 'Information and Ideas',
      skill: 'Inferences',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Across southern Mesopotamia around 3400 BCE, temple stewards sealed small clay tokens representing grain jars and livestock inside hollow spherical clay envelopes called <em>bullae</em> to verify shipments dispatched between towns. Whenever a dispute arose upon arrival, officials had to crack open the hardened sphere to recount the enclosed tokens—destroying the tamper-proof seal itself. Archaeologists soon uncovered slightly later <em>bullae</em> bearing exterior reed-stylus impressions pressed onto the wet clay shell before sealing, matching the exact number and shape of tokens sealed inside. This design innovation likely emerged so that ______`,
      stem: `Which choice most logically completes the text?`,
      choices: [
        { label: 'A', html: 'messengers could replace missing interior tokens by pressing fresh reed marks onto the outer clay sphere after arrival.' },
        { label: 'B', html: 'temple stewards could dispatch bulk grain shipments without keeping any interior accounting tokens inside clay envelopes.' },
        { label: 'C', html: 'couriers could alter the recorded livestock tally mid-journey without cracking open the outer clay sphere.' },
        { label: 'D', html: 'officials could inspect a shipment\'s recorded tally on the surface without having to break open the sealed clay envelope.' }
      ],
      key: 'D',
      explanation: `Hardening move: functional problem-solution deduction linking an operational flaw ("destroying the tamper-proof seal itself" upon recounting) to a pre-firing surface impression matching the hidden interior tokens. Distractors: A ignores that marks were pressed into wet clay <em>before</em> sealing; B overlooks that tokens remained sealed inside; C reverses tamper-proofing.`
    },
    {
      number: 15,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Although the Hawaiian bobtail squid hatches from its egg completely devoid of <em>Vibrio fischeri</em>, a luminescent marine bacterium found sparsely in coastal ______ the juvenile cephalopod secretes selective mucus plumes within hours of birth to recruit that single microbial partner.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'waters,' },
        { label: 'B', html: 'waters;' },
        { label: 'C', html: 'waters.' },
        { label: 'D', html: 'waters' }
      ],
      key: 'A',
      explanation: `Hardening move: subordinate-clause boundary disguised by a long embedded appositive (", a luminescent marine bacterium found sparsely in coastal waters,"). Because the sentence opens with subordinating "Although," the entire opening segment is a dependent clause requiring a comma (A) before the main independent clause ("the juvenile cephalopod secretes..."). Choices B and C turn the dependent clause into a fragment; D omits the closing comma of both the appositive and introductory clause.`
    },
    {
      number: 16,
      domain: 'Standard English Conventions',
      skill: 'Form, Structure, and Sense',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Whereas stalagmites growing inside dry Mediterranean caverns preserve erratic drought pulses, the oxygen isotope ratios locked within millimeter-thin calcite bands in northern Borneo match ______ recorded in Pacific marine sediment cores over the past forty millennia.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'that' },
        { label: 'B', html: 'it' },
        { label: 'C', html: 'those' },
        { label: 'D', html: 'them' }
      ],
      key: 'C',
      explanation: `Hardening move: comparative demonstrative pronoun agreement across singular intervening nouns ("Borneo", "Pacific", "oxygen", "calcite"). The comparison pairs plural "the oxygen isotope ratios" from Borneo stalagmites with the ratios in marine sediment cores, requiring plural "those" (C). Distractors: A ("that") and B ("it") disagree in number; D ("them") cannot take the post-modifying participial phrase "recorded in Pacific marine sediment cores."`
    },
    {
      number: 17,
      domain: 'Standard English Conventions',
      skill: 'Form, Structure, and Sense',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `During the 1850s, purified Malayan gutta-percha latex—along with stranded copper filaments wrapped in tarred hemp and galvanized iron sheathing—______ essential to insulating early transatlantic telegraph cables against corrosive saltwater and crushing abyssal pressures.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'were' },
        { label: 'B', html: 'was' },
        { label: 'C', html: 'are' },
        { label: 'D', html: 'have been' }
      ],
      key: 'B',
      explanation: `Hardening move: parenthetical "along with" singular subject-verb agreement across plural distractors ("filaments", "pressures", "cables"). Because the phrase set off in em-dashes ("—along with stranded copper filaments...—") is nonessential, the true subject remains singular "latex," paired with the 1850s past-tense context, requiring singular past "was" (B). Distractors: A agrees with plural distractors; C and D disagree in both number and past tense.`
    },
    {
      number: 18,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Museum textile vaults in Lyon preserve over four thousand heavy pasteboard sheets punched for Joseph Marie Jacquard's 1804 silk-weaving ______ encode intricate floral brocade motifs by guiding spring-loaded needles across individual warp threads.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'looms, many of them' },
        { label: 'B', html: 'looms; many of which' },
        { label: 'C', html: 'looms many of which' },
        { label: 'D', html: 'looms, many of which' }
      ],
      key: 'D',
      explanation: `Hardening move: quantifier-relative nonrestrictive clause boundary (", many of which") paired with comma-splice and semicolon-fragment traps. Using "many of which" subordinates the second clause cleanly to the preceding pasteboard sheets, requiring an opening comma (D). Distractors: A (", many of them") creates a comma splice between two independent clauses; B ("; many of which") strands a relative clause after a semicolon; C omits the required nonrestrictive comma.`
    },
    {
      number: 19,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Creating cobalt-blue silhouette prints on potassium-ferricyanide paper without a camera lens, ______ published the first photographically illustrated book in 1843 to catalog hundreds of fragile British marine algae specimens.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'British botanist Anna Atkins' },
        { label: 'B', html: 'British botanist, Anna Atkins,' },
        { label: 'C', html: 'British botanist Anna Atkins,' },
        { label: 'D', html: 'British botanist: Anna Atkins' }
      ],
      key: 'A',
      explanation: `Hardening move: zero-punctuation occupational title + proper name boundary rule. No punctuation separates an articleless descriptive title ("British botanist") from the proper name ("Anna Atkins"), nor may a comma divide the subject from its finite verb ("published"). Distractors: B erroneously wraps an essential title-name pair in commas; C divides subject from verb; D misuses a colon inside a noun phrase.`
    },
    {
      number: 20,
      domain: 'Standard English Conventions',
      skill: 'Form, Structure, and Sense',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Equipped with sixteen distinct photoreceptor types capable of detecting ultraviolet and circularly polarized light simultaneously, ______ rapidly tracks darting prey across sunlit coral rubble without needing complex cortical image processing.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'marine biologists have long investigated how the peacock mantis shrimp' },
        { label: 'B', html: 'the peacock mantis shrimp\'s compound eye anatomy' },
        { label: 'C', html: 'the peacock mantis shrimp' },
        { label: 'D', html: 'the specialized optical filtering of the peacock mantis shrimp' }
      ],
      key: 'C',
      explanation: `Hardening move: possessive dangling-modifier trap. The opening participial phrase ("Equipped with sixteen distinct photoreceptor types...") must modify the organism equipped with those eyes that "rapidly tracks darting prey"—"the peacock mantis shrimp" (C). Distractors: A places "marine biologists" in the subject slot; B ("anatomy") and D ("filtering") place inanimate nouns after the modifier.`
    },
    {
      number: 21,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `South Indian <em>wootz</em> steelmakers forged sword blades prized across Eurasia for wavy surface patterns and razor resilience through a tightly controlled thermal ______ carbon-rich ingots cooled slowly inside sealed clay crucibles, forcing microscopic iron-carbide bands to precipitate along undulating crystal layers.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'process,' },
        { label: 'B', html: 'process:' },
        { label: 'C', html: 'process' },
        { label: 'D', html: 'process; because' }
      ],
      key: 'B',
      explanation: `Hardening move: colon introducing an explanatory independent clause, paired with a semicolon-fragment trap. Because the first clause ends with "a tightly controlled thermal process" and the second independent clause explains exactly what that process entailed, a colon (B) is required. Distractors: A and C create a comma splice and fused run-on; D turns the second clause into a dependent fragment ("because... cooled..., forcing...") after a semicolon.`
    },
    {
      number: 22,
      domain: 'Expression of Ideas',
      skill: 'Transitions',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Measured above global sea level, Mount Everest towers roughly 2,580 meters higher than Ecuador's Mount Chimborazo. ______ because Earth's equatorial rotation bulges the planet outward at low latitudes, Chimborazo's peak actually sits farther from Earth's center—and closer to outer space—than Everest's summit does.`,
      stem: `Which choice completes the text with the most logical transition?`,
      choices: [
        { label: 'A', html: 'However,' },
        { label: 'B', html: 'Consequently,' },
        { label: 'C', html: 'For instance,' },
        { label: 'D', html: 'In other words,' }
      ],
      key: 'A',
      explanation: `Hardening move: metric-based contrast reversing an initial spatial ranking. Sentence 1 ranks Everest above Chimborazo by elevation above sea level, whereas sentence 2 reverses that ranking when measured from Earth's center—requiring "However," (A). Distractors: B falsely frames Chimborazo's greater distance from the core as caused by Everest's height; C and D signal exemplification and restatement despite contradicting the first sentence's ranking.`
    },
    {
      number: 23,
      domain: 'Expression of Ideas',
      skill: 'Transitions',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Most temperate amphibians survive subzero winters by burrowing deep below the frost line or hibernating at the unfrozen bottoms of ponds so their cells never freeze. ______ North American wood frogs shelter beneath shallow leaf litter and let ice crystallize safely throughout their extracellular fluid, flooding tissues with liver glucose to protect cell interiors from rupture.`,
      stem: `Which choice completes the text with the most logical transition?`,
      choices: [
        { label: 'A', html: 'Consequently,' },
        { label: 'B', html: 'Similarly,' },
        { label: 'C', html: 'Specifically,' },
        { label: 'D', html: 'Instead,' }
      ],
      key: 'D',
      explanation: `Hardening move: behavioral/physiological substitution contrast. Sentence 1 describes avoiding freezing by retreating deep underground or underwater; sentence 2 explains how wood frogs adopt the opposite strategy in shallow leaf litter ("Instead,"). Distractors: A signals causation; B signals similarity; C misframes an opposing survival tactic as a specific instance of avoiding ice.`
    },
    {
      number: 24,
      domain: 'Expression of Ideas',
      skill: 'Transitions',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Because defunct satellites left in crowded low-Earth orbits can remain aloft for centuries and shatter into thousands of trackable fragments upon collision, space agencies increasingly mandate that new spacecraft clear congested altitudes within five years of mission end. ______ satellite engineers now equip compact probes with spring-deployed polyimide drag sails that inflate upon retirement, magnifying atmospheric friction to pull dead craft safely into fiery reentry.`,
      stem: `Which choice completes the text with the most logical transition?`,
      choices: [
        { label: 'A', html: 'Regardless,' },
        { label: 'B', html: 'Conversely,' },
        { label: 'C', html: 'To that end,' },
        { label: 'D', html: 'In other words,' }
      ],
      key: 'C',
      explanation: `Hardening move: policy-goal-to-engineering-means linkage. Sentence 1 establishes a mandatory five-year deorbiting target, and sentence 2 details the deployable drag sail designed to fulfill that mandate ("To that end,"). Distractors: A and B falsely signal opposition; D misframes a concrete physical mechanism as a verbal restatement.`
    },
    {
      number: 25,
      domain: 'Expression of Ideas',
      skill: 'Rhetorical Synthesis',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      notesIntro: 'While researching a topic, a student has taken the following notes:',
      notes: [
        'Pieces of prehistoric tree resin known as amber often preserve ancient insects in microscopic three-dimensional detail.',
        'Roughly eighty percent of Cretaceous amber specimens are cloudy or darkened by surface fractures, hiding enclosed fossils from light microscopes.',
        'Traditionally, paleontologists could examine insects inside opaque amber only by grinding away or slicing the stone, permanently destroying rare specimens.',
        'In 2008, researcher Paul Tafforeau adapted propagation phase-contrast synchrotron X-ray microtomography—a high-energy imaging method that reconstructs 3D internal cross-sections without cutting the sample.',
        'Using this noninvasive X-ray technique, scientists uncovered over 350 previously hidden beetles, wasps, and mites inside opaque French amber without damaging a single piece.'
      ],
      stem: `The student wants to explain how synchrotron imaging solved a key dilemma facing researchers studying insects trapped in opaque amber, for an audience unfamiliar with scanning techniques. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        { label: 'A', html: 'In 2008, researchers used propagation phase-contrast synchrotron X-ray microtomography to uncover more than 350 previously hidden beetles, wasps, and mites inside French amber.' },
        { label: 'B', html: 'Because cloudy amber blocks light microscopes and physical slicing destroys rare specimens, scientists adapted synchrotron X-ray microtomography—a noninvasive 3D imaging method—to reveal over 350 hidden Cretaceous insects without harming the amber.' },
        { label: 'C', html: 'Because roughly twenty percent of Cretaceous amber is clear, paleontologists can examine delicate prehistoric insects in microscopic detail using standard light microscopes.' },
        { label: 'D', html: 'Synchrotron X-ray microtomography solved a major paleontological dilemma by chemically dissolving opaque amber coatings so researchers could extract undamaged fossil insects.' }
      ],
      key: 'B',
      explanation: `Hardening move: multi-constraint audience & dilemma synthesis requiring (1) the dilemma (opacity blocks light + slicing destroys specimens), (2) plain definition of the X-ray method for non-specialists, and (3) the nondestructive outcome. Distractors: A drops technical jargon without defining it or stating the dilemma; C focuses on clear amber; D fabricates chemical dissolution.`
    },
    {
      number: 26,
      domain: 'Expression of Ideas',
      skill: 'Rhetorical Synthesis',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      notesIntro: 'While researching a topic, a student has taken the following notes:',
      notes: [
        'In the 1950s, most marine geologists rejected continental drift and assumed the Atlantic seafloor was a flat, featureless mud plain.',
        'Barred from boarding research vessels at the time, cartographer Marie Tharp painstakingly plotted thousands of sonar depth soundings gathered by colleague Bruce Heezen.',
        'While drafting six trans-Atlantic seafloor profiles in 1952, Tharp identified a continuous V-shaped rift valley splitting the crest of the Mid-Atlantic Ridge.',
        'Heezen initially dismissed her rift valley as "girl talk," arguing it resembled Alfred Wegener\'s discredited theory of shifting continents.',
        'When earthquake epicenter maps later aligned directly along Tharp\'s narrow valley, geologists recognized the rift as a tectonic seam where new oceanic crust wells up.'
      ],
      stem: `The student wants to emphasize how Marie Tharp's bathymetric profiles provided crucial evidence for seafloor spreading despite institutional skepticism. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        { label: 'A', html: 'Barred from research vessels in the 1950s, cartographer Marie Tharp plotted thousands of sonar depth soundings gathered by Bruce Heezen to draft six trans-Atlantic seafloor profiles.' },
        { label: 'B', html: 'Before the 1950s, most marine geologists assumed the Atlantic ocean floor was a flat mud plain and rejected Alfred Wegener\'s theory of continental drift.' },
        { label: 'C', html: 'Bruce Heezen plotted six trans-Atlantic seafloor profiles in 1952 after Marie Tharp dismissed continental drift as an unverified theory.' },
        { label: 'D', html: 'Although colleague Bruce Heezen initially dismissed Marie Tharp\'s 1952 finding of a V-shaped Mid-Atlantic rift valley as too reminiscent of discredited continental drift, aligning earthquake epicenters soon confirmed her profiles as key evidence of an active tectonic seam forming new oceanic crust.' }
      ],
      key: 'D',
      explanation: `Hardening move: concession synthesis integrating initial institutional dismissal with subsequent independent geophysical confirmation (earthquake alignment confirming crustal upwelling). Distractors: A omits both the skepticism and the tectonic confirmation; B omits Tharp entirely; C reverses authorship and skepticism between Tharp and Heezen.`
    },
    {
      number: 27,
      domain: 'Expression of Ideas',
      skill: 'Rhetorical Synthesis',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      notesIntro: 'While researching a topic, a student has taken the following notes:',
      notes: [
        'Modern maize (corn) was domesticated in southwestern Mexico roughly 9,000 years ago from a wild highland grass called teosinte.',
        'Each teosinte grain is locked inside a stony silica fruitcase that shatters upon maturity, making seeds nearly impossible for humans to thresh or grind efficiently.',
        'Domesticated maize kernels sit completely exposed on a central cob, allowing effortless harvesting and milling.',
        'Geneticist John Doebley\'s team mapped this dramatic shift largely to a single nucleotide mutation in a regulatory gene called <em>tga1</em> (<em>teosinte glume architecture 1</em>).',
        'The <em>tga1</em> variant stunted the growth of the silica casing, turning an inedible hard shell into thin chaff beneath exposed kernels.'
      ],
      stem: `The student wants to highlight how a single genetic mutation enabled human harvesting of maize, contrasting wild teosinte with domesticated corn. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        { label: 'A', html: 'Unlike wild teosinte—whose grains shatter inside stony silica casings—domesticated maize bears exposed kernels on a central cob largely because a single mutation in the <em>tga1</em> gene stunted the hard shell into thin chaff, making harvesting and milling effortless.' },
        { label: 'B', html: 'Domesticated in southwestern Mexico roughly 9,000 years ago, modern maize originated from a wild highland grass called teosinte.' },
        { label: 'C', html: 'Geneticist John Doebley\'s team discovered that a single nucleotide change in the regulatory gene <em>tga1</em> altered silica growth during maize domestication.' },
        { label: 'D', html: 'A single mutation in the <em>tga1</em> gene caused domesticated maize cobs to shatter naturally upon maturity so farmers could harvest wild teosinte kernels in southwestern Mexico.' }
      ],
      key: 'A',
      explanation: `Hardening move: causal contrast synthesis requiring BOTH the wild-vs-domesticated structural contrast (shattering stony silica casings vs. exposed cob kernels) AND the single <em>tga1</em> mutation's effect on harvesting. Distractors: B omits the contrast and mutation; C omits the teosinte-versus-maize kernel contrast and harvesting consequence; D reverses cob shattering.`
    }
  ]
};

window.EXAM_PARTS['exam-3:rw'] = [rwM1, rwM2];
})();
