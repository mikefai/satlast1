(function () {
// Practice Test 2 — Reading & Writing Modules (Band 7 Max-Difficulty Form)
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
      passage: `Before Louis Agassiz championed continental ice-sheet theory in 1837, the hypothesis that Alpine glaciers had once covered central Europe enjoyed almost no ______ among British geologists, most of whom attributed scattered granite boulders to catastrophic floods. Even after Agassiz presented striated bedrock from Scotland, skeptical London fellows needed nearly two decades to abandon diluvial explanations.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'precision' },
        { label: 'B', html: 'currency' },
        { label: 'C', html: 'novelty' },
        { label: 'D', html: 'uniformity' }
      ],
      key: 'B',
      explanation: `Hardening move: secondary meaning of academic vocabulary ("currency" = widespread acceptance or circulation, rather than money) paired with a split clue across two sentences ("almost no ______" and "skeptical London fellows needed nearly two decades to abandon diluvial explanations"). Distractors: A ("precision") refers to internal exactness rather than scholarly adoption; C ("novelty") reverses polarity because the ice-sheet hypothesis was indeed novel; D ("uniformity") refers to internal consistency rather than professional acceptance.`
    },
    {
      number: 2,
      domain: 'Craft and Structure',
      skill: 'Words in Context',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Art historians once viewed seventeenth-century Dutch flower pieces as direct eyewitness records of exotic blooms arriving in Amsterdam's ports. Recent studio inventories have ______ that straightforward claim, however: while imported specimens certainly inspired collectors, painters frequently assembled composite bouquets from decades-old pattern books rather than painting live bulbs.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'corroborated' },
        { label: 'B', html: 'originated' },
        { label: 'C', html: 'eclipsed' },
        { label: 'D', html: 'qualified' }
      ],
      key: 'D',
      explanation: `Hardening move: concession/contrast resolution plus secondary meaning ("qualified" = limited or moderated, not certified). Because the concession ("while imported specimens certainly inspired collectors") preserves part of the earlier trade narrative, the inventories moderate rather than completely erase the old view. Distractors: A ("corroborated") reverses polarity; B ("originated") contradicts "once viewed"; C ("eclipsed") overstates the scope by implying total replacement despite the concession.`
    },
    {
      number: 3,
      domain: 'Craft and Structure',
      skill: 'Words in Context',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `In mesopelagic waters, copepods graze heavily on microscopic phytoplankton during nightly vertical migrations, threatening to strip surface layers of primary producers before dawn. Biologists long wondered what keeps relentless grazing from collapsing the food web; high-speed infrared imaging now shows that bioluminescent flashes from startled dinoflagellates alert predatory lanternfish, whose swift pursuit helps ______ the copepods' nocturnal feeding.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'check' },
        { label: 'B', html: 'provoke' },
        { label: 'C', html: 'document' },
        { label: 'D', html: 'mirror' }
      ],
      key: 'A',
      explanation: `Hardening move: secondary meaning of academic/standard vocabulary ("check" = restrain or halt) tied to a split clue ("keeps relentless grazing from collapsing the food web"). Predatory pursuit restrains the copepods' grazing. Distractors: B ("provoke") reverses direction by stimulating feeding; C ("document") misattributes scientific recording to fish; D ("mirror") illogically claims lanternfish imitate copepod feeding.`
    },
    {
      number: 4,
      domain: 'Craft and Structure',
      skill: 'Words in Context',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Municipal planners in 1950s Pittsburgh drafted strict land-use covenants intended to shield working-class riverfront neighborhoods from heavy foundry smoke. Yet by prohibiting small workshops from operating near houses—forbidding tailors, cobbling stalls, and corner bakeries alongside blast furnaces—the ordinances inadvertently ______ the mixed-use street life that had sustained those very communities.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'reconciled' },
        { label: 'B', html: 'standardized' },
        { label: 'C', html: 'compromised' },
        { label: 'D', html: 'forecasted' }
      ],
      key: 'C',
      explanation: `Hardening move: secondary meaning ("compromised" = impaired or undermined, avoiding the surface association of reaching an amicable compromise) resolved across a "Yet... inadvertently" contrast against "shield" and "sustained." Distractors: A ("reconciled") invents positive harmony; B ("standardized") misses the harmful impact on neighborhood vitality; D ("forecasted") introduces prediction instead of unintended damage.`
    },
    {
      number: 5,
      domain: 'Craft and Structure',
      skill: 'Text Structure and Purpose',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Tour guides at Ireland's 5,000-year-old Newgrange passage tomb routinely highlight its roof-box aperture, which channels a narrow beam of winter-solstice sunrise sixty feet down a stone corridor into the central burial chamber. <span class="underlined-claim">That celestial alignment, however, illuminates the chamber for scarcely seventeen minutes on a single morning when skies happen to be clear.</span> Acoustic archaeologist Aaron Watson argues that this focus on rare sunlight overlooks a daily feature engineered into the granite walls: a stone cavity that amplifies rhythmic drumming throughout the entire year.`,
      stem: `Which choice best describes the function of the underlined sentence in the text as a whole?`,
      choices: [
        { label: 'A', html: 'It disputes the astronomical accuracy of the roof-box aperture\'s winter-solstice alignment.' },
        { label: 'B', html: 'It explains why ancient builders chose granite rather than softer limestone for the passage corridor.' },
        { label: 'C', html: 'It emphasizes a temporal and conditional limitation of the tomb\'s best-known feature to motivate Watson\'s alternative focus.' },
        { label: 'D', html: 'It proves that ancient visitors primarily used Newgrange for rhythmic drumming rather than solstice observances.' }
      ],
      key: 'C',
      explanation: `Hardening move: concession/limitation pivot in a multi-perspective argument. The underlined sentence concedes that the solstice beam works while emphasizing how fleeting and weather-dependent it is ("scarcely seventeen minutes... when skies happen to be clear"), setting up Watson's focus on a year-round acoustic property. Distractors: A wrongly claims the text disputes alignment accuracy; B invents a stone-selection explanation; D overstates the evidence by claiming drumming was the primary use.`
    },
    {
      number: 6,
      domain: 'Craft and Structure',
      skill: 'Text Structure and Purpose',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `In conventional eighteenth-century omniscient fiction, a single narrator adjudicates every motive, sparing readers the burden of weighing contradictory accounts. By contrast, Frances Burney's 1778 epistolary novel <em>Evelina</em> compiles letters written by a naive newcomer, a worldly guardian, and a scheming suitor without any editorial referee. Through this deliberate omission of an authoritative voice, Burney compels readers to deduce social hypocrisy from subtle discrepancies in tone—forcing the audience to perform the moral scrutiny that omniscient narrators normally supply.`,
      stem: `Which choice best states the main purpose of the text?`,
      choices: [
        { label: 'A', html: 'To demonstrate that <em>Evelina</em> achieved greater commercial popularity than eighteenth-century novels written with omniscient narrators' },
        { label: 'B', html: 'To explain how a structural choice in <em>Evelina</em> shifts interpretive responsibility onto the reader' },
        { label: 'C', html: 'To argue that epistolary fiction portrays inexperienced protagonists more sympathetically than omniscient narratives do' },
        { label: 'D', html: 'To summarize the central plot dispute between a guardian and a suitor in Burney\'s <em>Evelina</em>' }
      ],
      key: 'B',
      explanation: `Hardening move: abstract literary-craft framing built on a contrast with omniscient narration. The passage explains how removing an editorial referee forces readers to interpret tone discrepancies and conduct moral scrutiny themselves. Distractors: A invents commercial success; C invents an unsupported claim about character sympathy; D mischaracterizes structural analysis as plot summary.`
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
          body: `As summer heatwaves intensify, municipal planners increasingly subsidize vertical green facades—soil panels affixed to concrete walls—to cool dense business districts. Yet thermal imaging across twenty European plazas indicates that while foliage shades building exteriors, <span class="underlined-claim">green walls scarcely lower air temperatures at pedestrian street level because vertical panels hold too little moisture to sustain high daytime evapotranspiration</span>.`
        },
        {
          label: 'Text 2',
          body: `Thermal data confirming that vertical green facades rarely cool surrounding streets highlight a real hydraulic constraint, not a flaw inherent to urban vegetation itself. In field trials in Singapore, engineers paired modest facade planters with deep, soil-rich street-tree trenches fed by diverted stormwater; those street-level canopies transpired continuously through peak afternoon heat and reduced nearby pedestrian air temperatures by up to 2.1°C.`
        }
      ],
      stem: `Based on the texts, how would the author of Text 2 most likely respond to the claim in the underlined portion of Text 1?`,
      choices: [
        { label: 'A', html: 'By arguing that thermal imaging in European plazas failed to account for the cooling effect of shading on concrete walls' },
        { label: 'B', html: 'By contending that vertical green facades cool pedestrian air effectively whenever stormwater is diverted onto building roofs' },
        { label: 'C', html: 'By questioning whether daytime evapotranspiration plays any meaningful role in cooling street-level air during heatwaves' },
        { label: 'D', html: 'By acknowledging the moisture limitation identified in Text 1 while showing that a different vegetation design can overcome it to cool street-level air' }
      ],
      key: 'D',
      explanation: `Hardening move: cross-text concession paired with design/scope distinction, plus an accurate-detail trap in Choice A. Text 2 explicitly affirms Text 1's moisture bottleneck ("highlight a real hydraulic constraint") while showing that deep stormwater-fed street-tree trenches sustain transpiration and cut street-level heat by 2.1°C. Distractors: A cites shading, which Text 1 already explicitly concedes ("while foliage shades building exteriors"); B misstates the Singapore design (trench trees, not roof runoff on walls alone); C contradicts Text 2's core mechanism (continuous transpiration).`
    },
    {
      number: 8,
      domain: 'Information and Ideas',
      skill: 'Central Ideas and Details',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Across the central Amazon, patches of unusually fertile, charcoal-rich black soil—known as <em>terra preta</em>—support dense cacao and Brazil-nut groves amid otherwise nutrient-poor rainforest clays. Archaeologists initially dismissed these dark earths as accidental kitchen middens accumulated passively beneath ancient villages. However, isotopic mapping along the Xingu River shows that communities deliberately mixed low-temperature biochar, fish bones, and crushed pottery shards into cleared agricultural plots away from dwellings, transforming weathered tropical subsoil into enduring carbon-sequestering farmland.`,
      stem: `Which choice best states the main idea of the text?`,
      choices: [
        { label: 'A', html: 'Isotopic and spatial evidence challenges an older view of <em>terra preta</em> by indicating that ancient Amazonian societies actively engineered fertile plots rather than merely leaving behind domestic refuse.' },
        { label: 'B', html: 'Ancient Xingu River communities relied exclusively on cacao and Brazil-nut groves because weathered tropical clays could not sustain annual food crops.' },
        { label: 'C', html: 'Low-temperature biochar and crushed pottery shards retain soil nutrients longer in tropical rainforests than fish bones do.' },
        { label: 'D', html: 'Archaeologists now recognize that <em>terra preta</em> formed passively under ancient dwellings before villagers relocated the soil to cleared farmland.' }
      ],
      key: 'A',
      explanation: `Hardening move: concession/contrast resolution tracking the shift from passive kitchen-midden theory to deliberate soil engineering away from dwellings. Distractors: B invents exclusivity ("relied exclusively") and crop claims; C invents an unsupported comparative effectiveness claim among ingredients; D reverses the passive-vs-intentional distinction by retaining passive formation.`
    },
    {
      number: 9,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Textual',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `While most mammals produce innate vocalizations, harbor seal pups alter the pitch of their contact calls during their first months of life. Bioacousticians hypothesized that pups adjust call frequency through <em>vocal imitation</em>—copying the distinctive pitch profiles of neighboring adult seals—rather than merely compensating physically for louder ambient surf noise.`,
      stem: `Which finding from a controlled playback experiment would most directly support the bioacousticians' hypothesis?`,
      choices: [
        { label: 'A', html: 'Seal pups exposed to louder recorded surf noise consistently raised both the volume and pitch of their contact calls compared with pups in quiet enclosures.' },
        { label: 'B', html: 'Wild harbor seal pups residing in sheltered bays produced clearer contact calls than pups born along rocky open coastlines.' },
        { label: 'C', html: 'Individually housed seal pups exposed to recordings of pitch-shifted adult seal calls shifted their own call pitches toward the adult playback frequency even while background surf noise remained constant.' },
        { label: 'D', html: 'Adult harbor seals responded more rapidly to recordings of juvenile calls than to recordings of unfamiliar adult calls across all pitch ranges.' }
      ],
      key: 'C',
      explanation: `Hardening move: rival-explanation isolation. To support social vocal imitation over the physical surf-noise rival, a finding must manipulate adult call pitch while holding surf noise constant—exactly what C delivers. Distractors: A supports the *rival* ambient-noise hypothesis; B confounds noise with habitat without testing adult imitation; D measures adult responsiveness rather than pup vocal adjustment.`
    },
    {
      number: 10,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Textual',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Classical Greek theorists such as Euclid and Ptolemy defended <em>extramission</em>, arguing that human vision operates via invisible rays emitted outward from the eye to strike distant objects. In his eleventh-century <em>Book of Optics</em>, mathematician Ibn al-Haytham sought to refute extramission and establish <em>intromission</em>—the claim that vision occurs when light rays traveling from illuminated objects enter the eye.`,
      stem: `Which observation cited by Ibn al-Haytham would most directly challenge the classical extramission model?`,
      choices: [
        { label: 'A', html: 'Distant stars appear stationary relative to drifting clouds during brief nocturnal observations.' },
        { label: 'B', html: 'Staring briefly at the bright noon sun leaves a painful, lingering visual afterimage even after a viewer shuts both eyelids inside a dark room.' },
        { label: 'C', html: 'Mirrors polished from bronze reflect candle flames at angles equal to their angles of incidence.' },
        { label: 'D', html: 'Objects viewed through spherical glass flasks appear magnified when the vessel is filled with clear water.' }
      ],
      key: 'B',
      explanation: `Hardening move: discriminating evidence selection where distractors cite accurate optical phenomena compatible with both models. A lingering, painful afterimage persists inside the eye even when eyelids are closed in darkness, demonstrating that intense external light physically enters and affects the eye—incompatible with rays merely leaving the eye. Distractors: C (reflection) and D (refraction) are geometrically compatible with Euclid's outgoing visual-ray diagrams; A is irrelevant to ray direction.`
    },
    {
      number: 11,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Quantitative',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Energy economists hypothesized that automatically enrolling residential utility customers into a slightly costlier renewable-power tariff (with free opt-out) yields higher long-term green-tariff retention among homeowners than among renters, reasoning that renters move too frequently to remain on default plans over two years. The researchers tracked 1,600 households split evenly between both groups.`,
      table: {
        title: 'Green-Tariff Status at 24 Months Across 1,600 Utility Accounts',
        headers: ['24-Month Outcome', 'Homeowners (n = 800)', 'Renters (n = 800)'],
        rows: [
          ['Remained on Default Green Tariff', '616', '608'],
          ['Switched to Standard Tariff', '128', '132'],
          ['Closed Account / Unverified', '56', '60']
        ]
      },
      stem: `Which choice best describes data from the table that weaken the energy economists' hypothesis?`,
      choices: [
        { label: 'A', html: 'Exactly 128 homeowner accounts actively opted out of the default green tariff and switched to the standard tariff over the 24-month period.' },
        { label: 'B', html: 'Fewer than 10 percent of renter households (60 of 800) had closed or unverified accounts after 24 months.' },
        { label: 'C', html: 'Among homeowner accounts, more than four times as many households stayed on the default green tariff (616) as switched to the standard tariff (128).' },
        { label: 'D', html: 'Nearly identical shares of homeowner households (77%) and renter households (76%) remained on the default green tariff at the end of 24 months.' }
      ],
      key: 'D',
      explanation: `Hardening move: comparative claim testing both groups. Choices A, B, and C all report mathematically true figures from the table, yet each isolates a single group and cannot weaken a hypothesis comparing homeowners against renters. Only Choice D directly compares both groups (616/800 = 77% vs. 608/800 = 76%), showing no meaningful retention difference.`
    },
    {
      number: 12,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Quantitative',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Reef biologists hypothesized that harboring heat-tolerant <em>Durusdinium</em> algae instead of <em>Cladocopium</em> algae protects staghorn coral against photosynthetic collapse during 30°C marine heatwaves, yet imposes a carbon-delivery penalty that slows coral calcification under normal 27°C reef temperatures.`,
      table: {
        title: 'Staghorn Coral Calcification Rate (mg CaCO3/cm²/day) by Symbiont and Temperature',
        headers: ['Dominant Symbiont', 'Ambient (27°C)', 'Elevated Heat (30°C)'],
        rows: [
          ['Cladocopium', '4.8', '1.3'],
          ['Durusdinium', '3.5', '3.2'],
          ['Mixed (50/50)', '4.1', '2.4']
        ]
      },
      stem: `Which choice most effectively uses data from the table to support both aspects of the biologists' hypothesis?`,
      choices: [
        { label: 'A', html: 'At 27°C, <em>Durusdinium</em>-dominated corals calcified more slowly than <em>Cladocopium</em>-dominated corals (3.5 vs. 4.8 mg CaCO3/cm²/day), whereas at 30°C they maintained a far higher calcification rate (3.2 vs. 1.3 mg CaCO3/cm²/day).' },
        { label: 'B', html: 'Mixed-symbiont corals experienced a smaller decline in calcification between 27°C and 30°C than <em>Cladocopium</em>-dominated corals did, falling from 4.1 to 2.4 mg CaCO3/cm²/day.' },
        { label: 'C', html: 'Under 30°C heat stress, <em>Cladocopium</em>-dominated corals suffered a severe decline in calcification to 1.3 mg CaCO3/cm²/day, nearly 73 percent below their 27°C baseline.' },
        { label: 'D', html: 'At 27°C, <em>Durusdinium</em>-dominated corals achieved a slightly higher calcification rate than at 30°C (3.5 vs. 3.2 mg CaCO3/cm²/day), showing stability under warming.' }
      ],
      key: 'A',
      explanation: `Hardening move: dual-condition comparative claim requiring exact evidence across both symbiont groups and both temperatures. Only Choice A proves the ambient penalty (3.5 < 4.8 at 27°C) AND the heatwave protection (3.2 > 1.3 at 30°C). Distractors: B ignores <em>Durusdinium</em>; C omits the <em>Durusdinium</em> comparison and 27°C trade-off; D compares <em>Durusdinium</em> only to itself.`
    },
    {
      number: 13,
      domain: 'Information and Ideas',
      skill: 'Inferences',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Archival records from fourteenth-century Venetian glassblowing guilds show that apprentices who signed formal multiyear contracts earned 28 percent higher daily wages five years after entering the trade than journeymen who joined workshops informally without contracts. Historians initially attributed this gap to superior technical instruction reserved for contracted youths. Yet a 2023 examination of Venice's notarial tax rolls found that guild masters systematically required nonrefundable family surety deposits before signing apprenticeship contracts, and that contracted apprentices who dropped out early due to illness still earned higher subsequent wages than informal entrants. These findings suggest that ______`,
      stem: `Which choice most logically completes the text?`,
      choices: [
        { label: 'A', html: 'the wage advantage of contracted apprentices may partly reflect pre-existing family wealth or background rather than technical training gained during apprenticeship.' },
        { label: 'B', html: 'guild masters deliberately withheld glassblowing instruction from contracted apprentices whose families could not afford nonrefundable surety deposits.' },
        { label: 'C', html: 'journeymen who entered workshops informally generally mastered glassblowing techniques faster than apprentices bound by multiyear contracts.' },
        { label: 'D', html: 'Venetian notarial tax rolls underestimated the daily wages earned by informal journeymen who lacked family surety deposits.' }
      ],
      key: 'A',
      explanation: `Hardening move: multi-premise confound/selection-bias inference combining two clues: (1) nonrefundable deposits screened for wealthier families, and (2) contracted dropouts who did not complete training still outperformed informal entrants—ruling out completed guild instruction as the sole explanation. Distractors: B reverses the deposit logic (without deposits, youths couldn't sign contracts); C invents faster mastery by informal workers; D invents wage underreporting.`
    },
    {
      number: 14,
      domain: 'Information and Ideas',
      skill: 'Inferences',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Although Roman aqueducts feeding Pompeii utilized lead distribution pipes, chemists recently measured negligible dissolved lead in water equilibrated with mineral crust harvested from surviving Pompeian conduits. Hard spring water flowing from limestone aquifers in the Apennines rapidly coated pipe interiors with thick calcium carbonate scale, sealing the metal away from moving water. However, bioarchaeologists still detected elevated lead concentrations in skeletons excavated from Pompeii's bakeries and fulleries, where copper-lined boilers continuously simmered acidic wine reductions and mineral-free rainwater in lead-soldered vats. Taken together, these results indicate that ______`,
      stem: `Which choice most logically completes the text?`,
      choices: [
        { label: 'A', html: 'calcium carbonate pipe scale dissolved more rapidly inside cold limestone aqueducts than inside heated bakery boilers.' },
        { label: 'B', html: 'Pompeian residents who drank solely from municipal limestone aqueducts suffered greater lead exposure than artisans working in bakeries.' },
        { label: 'C', html: 'dietary and occupational contact with unscaled lead-soldered vessels holding acidic or soft liquids likely drove skeletal lead accumulation more than aqueduct pipe flow did.' },
        { label: 'D', html: 'Roman metallurgists mixed calcium carbonate directly into vat solder to keep acidic wine reductions from absorbing heavy metals.' }
      ],
      key: 'C',
      explanation: `Hardening move: causal-pathway resolution resolving an apparent contradiction across two sentences. Because hard aqueduct water sealed lead pipes behind mineral scale while acidic wine and mineral-free rainwater prevented scaling in heated soldered vats, skeletal lead must derive largely from the vats rather than municipal pipes. Distractors: A and B reverse the direction of scaling/exposure; D misinterprets natural limestone mineral scale as an intentional solder additive.`
    },
    {
      number: 15,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `A multi-year dendrochronology project analyzed subfossil cedar trunks preserved in peat bogs across southern Chile. ______ found that abrupt shifts in tree-ring oxygen isotopes coincided with prehistoric reversals of the Southern Westerly Winds.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'Paleoclimatologist, Lucía Valdivia,' },
        { label: 'B', html: 'Paleoclimatologist Lucía Valdivia' },
        { label: 'C', html: 'Paleoclimatologist Lucía Valdivia,' },
        { label: 'D', html: 'Paleoclimatologist Lucía Valdivia:' }
      ],
      key: 'B',
      explanation: `Hardening move: zero-punctuation title + proper name boundary rule. No punctuation separates the descriptive title ("Paleoclimatologist") from the proper name ("Lucía Valdivia"), nor may punctuation separate the compound subject from its main verb ("found"). Distractors: A sets off an essential title-name pair with commas; C places an unwarranted comma between subject and verb; D misuses a colon between subject and verb.`
    },
    {
      number: 16,
      domain: 'Standard English Conventions',
      skill: 'Form, Structure, and Sense',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Capable of surviving freezing nocturnal temperatures and intense ultraviolet radiation at 4,500 meters in the Peruvian Andes, ______ traps warm air and moisture inside dense, woolly leaf rosettes.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'botanists have long marveled at how <em>Espeletia pycnophylla</em>' },
        { label: 'B', html: '<em>Espeletia pycnophylla</em>\'s woolly leaf anatomy' },
        { label: 'C', html: 'the high-altitude adaptation of <em>Espeletia pycnophylla</em>' },
        { label: 'D', html: 'the cushion plant <em>Espeletia pycnophylla</em>' }
      ],
      key: 'D',
      explanation: `Hardening move: possessive dangling-modifier trap. The opening participial phrase ("Capable of surviving freezing nocturnal temperatures...") must immediately precede the grammatical subject capable of surviving—the plant itself ("the cushion plant <em>Espeletia pycnophylla</em>"). Choice B fails because its head noun is "anatomy" (modified by possessive "<em>Espeletia pycnophylla</em>'s"), while A ("botanists") and C ("adaptation") likewise create dangling modifiers.`
    },
    {
      number: 17,
      domain: 'Standard English Conventions',
      skill: 'Form, Structure, and Sense',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Acoustic monitoring in kelp forests relies on identifying subtle clicks emitted by snapping shrimp as reef conditions shift. In a 2023 survey, marine ecologists ______ baseline soundscapes across fourteen restored Oregon kelp beds, habitats severely thinned by sea-urchin grazing over the previous decade, detected a threefold surge in snapping frequency within eighteen months.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'recorded' },
        { label: 'B', html: 'were recording' },
        { label: 'C', html: 'recording' },
        { label: 'D', html: 'had recorded' }
      ],
      key: 'C',
      explanation: `Hardening move: nonfinite participle before a long-delayed finite main verb. Because the sentence's grammatical subject ("marine ecologists") already governs the main finite verb "detected" twenty words later, the blank must take the nonfinite present participle "recording" to open a modifying participial phrase. Choices A, B, and D insert finite verbs that create ungrammatical double predicates.`
    },
    {
      number: 18,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Bioluminescent fungi in subtropical forests emit a steady greenish glow through luciferin oxidation at night, attracting nocturnal beetles and ______ mycologists remain divided, however, over whether spore dispersal by insects significantly outweighs wind dispersal in dense understories.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'flies;' },
        { label: 'B', html: 'flies,' },
        { label: 'C', html: 'flies' },
        { label: 'D', html: 'flies, which' }
      ],
      key: 'A',
      explanation: `Hardening move: clause boundary disguised by a post-subject interrupter (", however,"). Two complete independent clauses ("Bioluminescent fungi... beetles and flies" and "mycologists remain divided, however, over whether...") must be joined with a semicolon (A). Choice B creates a comma splice; C creates a fused run-on; D strands "which" with no grammatical role inside the second clause.`
    },
    {
      number: 19,
      domain: 'Standard English Conventions',
      skill: 'Form, Structure, and Sense',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `At the bottom of the sealed cedar chest opened by archivists in 2021—tucked beneath three folded portolan charts, two brass astrolabes, and a bundle of Venetian trade receipts—______ an uncataloged mariner's logbook dating from 1514.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'were' },
        { label: 'B', html: 'was' },
        { label: 'C', html: 'are' },
        { label: 'D', html: 'having been' }
      ],
      key: 'B',
      explanation: `Hardening move: long-distance inverted subject-verb agreement across plural distractors ("charts", "astrolabes", "receipts") inside an em-dash parenthetical. The true grammatical subject follows the blank—"an uncataloged mariner's logbook" (singular)—and pairs with the 2021 past-tense context ("opened"), requiring singular past "was." Choice A disagrees in number; C disagrees in both number and tense; D lacks a finite verb.`
    },
    {
      number: 20,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Published after a decade of borehole sampling, hydrogeologist Kwame Mensah's recent field monograph overturns the ______ during prolonged Sahelian droughts, pointing to isotopic signatures preserved in deep fossil aquifers beneath eastern Mali.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'consensus, that shallow seasonal wells recharge uniformly across clay basins,' },
        { label: 'B', html: 'consensus: that shallow seasonal wells recharge uniformly across clay basins,' },
        { label: 'C', html: 'consensus that shallow seasonal wells recharge uniformly across clay basins,' },
        { label: 'D', html: 'consensus that shallow seasonal wells recharge uniformly across clay basins' }
      ],
      key: 'D',
      explanation: `Hardening move: essential restrictive noun-complement "that"-clause boundary trap. The prepositional phrase "during prolonged Sahelian droughts" belongs inside the essential complement defining "consensus," so no punctuation may appear before "that" or between "basins" and "during." Choices A, B, and C insert erroneous commas or colons that sever the essential clause.`
    },
    {
      number: 21,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `To date volcanic eruptions preserved in Andean glacier cores with sub-annual precision, glaciologists combine three complementary ______ tephra shards trapped in frozen strata, whose trace-element ratios fingerprint specific calderas; electrical conductivity spikes caused by acidic fallout; and annual seasonal oscillations in oxygen isotopes.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'markers, microscopic' },
        { label: 'B', html: 'markers; microscopic' },
        { label: 'C', html: 'markers: microscopic' },
        { label: 'D', html: 'markers microscopic' }
      ],
      key: 'C',
      explanation: `Hardening move: colon introducing a complex semicolon-delimited series. An independent clause ("glaciologists combine three complementary markers") requires a colon (C) to introduce a three-part series whose items contain internal commas and are therefore separated by semicolons. Choices A, B, and D violate standard list-introduction punctuation.`
    },
    {
      number: 22,
      domain: 'Expression of Ideas',
      skill: 'Transitions',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Eighteenth-century mariners routinely found that delicate pendulum clocks lost minutes within days when exposed to salt spray, pitch, and shifting deck temperatures. ______ clockmaker John Harrison's H4 marine watch—built with temperature-compensated balances and diamond bearings—kept time within five seconds across an eighty-one-day voyage to Jamaica.`,
      stem: `Which choice completes the text with the most logical transition?`,
      choices: [
        { label: 'A', html: 'For example,' },
        { label: 'B', html: 'Even so,' },
        { label: 'C', html: 'As a result,' },
        { label: 'D', html: 'In other words,' }
      ],
      key: 'B',
      explanation: `Hardening move: concession/contrast resolution across sentences. Despite the environmental failure of delicate shipboard clocks described in sentence 1, Harrison's H4 succeeded with extreme accuracy—requiring the concessive transition "Even so," (B). Distractors: A signals exemplification; C misframes defiance of physical obstacles as an automatic result; D signals restatement.`
    },
    {
      number: 23,
      domain: 'Expression of Ideas',
      skill: 'Transitions',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Nitrogen-fixing bacteria residing inside soybean root nodules require an oxygen-free microenvironment because free oxygen permanently inactivates the enzyme nitrogenase. ______ the host plant synthesizes abundant leghemoglobin—an iron-rich protein that binds free oxygen tightly while delivering controlled bound oxygen for bacterial respiration.`,
      stem: `Which choice completes the text with the most logical transition?`,
      choices: [
        { label: 'A', html: 'Granted,' },
        { label: 'B', html: 'By contrast,' },
        { label: 'C', html: 'Alternatively,' },
        { label: 'D', html: 'To that end,' }
      ],
      key: 'D',
      explanation: `Hardening move: goal-to-means logical linkage across technical prose. Sentence 1 states a physiological necessity (maintaining an oxygen-free zone for nitrogenase), and sentence 2 details the plant's adaptation to achieve that end ("To that end,"). Distractors: A signals concession; B signals opposition; C signals an alternative option.`
    },
    {
      number: 24,
      domain: 'Expression of Ideas',
      skill: 'Transitions',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Geophysicists have observed that roughly half of major subduction-zone earthquakes are preceded by faint tremors along the fault plane hours or days before rupture. ______ those micro-quakes appear statistically indistinguishable from routine background swarms until after a mainshock occurs, offering little reliable warning for real-time evacuation orders.`,
      stem: `Which choice completes the text with the most logical transition?`,
      choices: [
        { label: 'A', html: 'That said,' },
        { label: 'B', html: 'Specifically,' },
        { label: 'C', html: 'Consequently,' },
        { label: 'D', html: 'Similarly,' }
      ],
      key: 'A',
      explanation: `Hardening move: concessive qualification disguised by a co-referential pronoun ("those micro-quakes" referring back to "faint tremors"). Although sentence 1 suggests a predictive precursor, sentence 2 qualifies its operational utility—requiring "That said," (A). Distractors: B ("Specifically,") lures readers into treating sentence 2 as neutral elaboration; C ("Consequently,") wrongly frames statistical indistinguishability as caused by foreshocks; D ("Similarly,") ignores the contrast between apparent precursors and unreliable warnings.`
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
        'Founded in Boston in 1840, <em>The Dial</em> served as the flagship quarterly journal of the American Transcendentalist movement.',
        'Margaret Fuller and Ralph Waldo Emerson edited the journal, which featured philosophical essays, poetry, and translations.',
        'In 2023, literary scholar Elena Kouri published <em>Translators of the "Dial": World Literature in Concord</em>.',
        'Kouri\'s book examines how rural Massachusetts contributors translated classical Sanskrit, Persian, and German texts for the quarterly.',
        'One contributor profiled in detail is Unitarian minister James Freeman Clarke.'
      ],
      stem: `The student wants to introduce Elena Kouri's book to an audience already familiar with <em>The Dial</em>. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        { label: 'A', html: 'In 2023, Elena Kouri published <em>Translators of the "Dial": World Literature in Concord</em>, examining how contributors to the flagship Transcendentalist quarterly founded in Boston in 1840 translated classical texts.' },
        { label: 'B', html: 'One contributor profiled in Elena Kouri\'s 2023 book is Unitarian minister James Freeman Clarke, who translated classical texts for <em>The Dial</em>.' },
        { label: 'C', html: 'Elena Kouri\'s 2023 book <em>Translators of the "Dial": World Literature in Concord</em> explores how rural Massachusetts contributors translated classical Sanskrit, Persian, and German texts for the journal.' },
        { label: 'D', html: '<em>The Dial</em>, edited in Boston by Margaret Fuller and Ralph Waldo Emerson, is the focus of a 2023 study by literary scholar Elena Kouri.' }
      ],
      key: 'C',
      explanation: `Hardening move: audience-familiarity constraint. Because the audience already knows <em>The Dial</em>, Choice A fails by defining it ("the flagship Transcendentalist quarterly founded in Boston in 1840") and Choice D fails by foregrounding the journal's editors while omitting the book's topic. Choice B spotlights a single contributor instead of introducing the book as a whole.`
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
        'Construction of the Brooklyn Bridge across New York\'s East River spanned from 1869 to 1883.',
        'After chief engineer Washington Roebling suffered paralyzing decompression sickness in 1872, his wife, Emily Warren Roebling, became his indispensable liaison to the bridge site.',
        'Earlier in the 1860s, Emily had studied higher mathematics, catenary curve geometry, and stress analysis on her own before formally assisting with bridge calculations.',
        'Over eleven years, she mastered wire-cable tension specifications, inspected masonry caissons, and negotiated daily with steel contractors and city trustees.',
        'By the bridge\'s 1883 opening, contemporaries widely recognized Emily as the de facto chief engineer overseeing its completion.'
      ],
      stem: `The student wants to highlight how Emily Warren Roebling's role evolved from informal self-study to effective project leadership. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        { label: 'A', html: 'After Washington Roebling fell ill in 1872, Emily Warren Roebling inspected masonry caissons and negotiated with steel contractors for eleven years until the Brooklyn Bridge opened in 1883.' },
        { label: 'B', html: 'Having independently studied higher mathematics and stress analysis in the 1860s, Emily Warren Roebling stepped in after her husband\'s 1872 illness to manage cable specifications, contractor negotiations, and site oversight, ultimately earning recognition as the Brooklyn Bridge\'s de facto chief engineer.' },
        { label: 'C', html: 'Construction of the Brooklyn Bridge lasted from 1869 to 1883 and required mastering catenary curve geometry as well as negotiating with city trustees.' },
        { label: 'D', html: 'Because Emily Warren Roebling had studied catenary curve geometry in the 1860s, New York city trustees formally appointed her chief engineer of the Brooklyn Bridge in 1872.' }
      ],
      key: 'B',
      explanation: `Hardening move: multi-stage chronological trajectory plus factual-distortion trap. Only Choice B links Emily's 1860s self-study to her post-1872 site management and ultimate recognition as de facto chief engineer. Distractors: A omits her early self-study; C omits Emily entirely; D falsely claims she received a formal appointment in 1872.`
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
        'Submerged eelgrass (<em>Zostera marina</em>) meadows stabilize coastal seafloors and shelter juvenile fish.',
        'Restoration projects replanting small, scattered eelgrass patches in turbid estuaries typically suffer high mortality.',
        'Dense eelgrass shoots slow tidal currents, causing suspended silt to settle and clarifying the water enough for sunlight to reach neighboring shoots.',
        'In a 2022 Chesapeake Bay study, biologists planted eelgrass in tightly packed plots exceeding 1,000 square meters rather than sparse strips.',
        'After three years, shoot survival in the large, dense plots reached 74 percent, compared with 11 percent in sparse control strips.'
      ],
      stem: `The student wants to explain why planting eelgrass in large, dense plots improved restoration survival rates, using specific evidence from the 2022 study. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        { label: 'A', html: 'Because dense eelgrass slows tidal currents and clears turbid water so sunlight reaches neighboring plants, large, tightly packed plots in a 2022 Chesapeake Bay study achieved 74 percent three-year survival versus 11 percent in sparse strips.' },
        { label: 'B', html: 'In a 2022 Chesapeake Bay study, biologists found that planting eelgrass in plots exceeding 1,000 square meters yielded a 74 percent survival rate after three years, compared with 11 percent in sparse strips.' },
        { label: 'C', html: 'Dense submerged eelgrass meadows stabilize coastal seafloors, slow tidal currents to settle suspended silt, and provide critical shelter for juvenile fish in estuaries.' },
        { label: 'D', html: 'Restoration projects in Chesapeake Bay failed until 2022 because biologists previously planted eelgrass only in estuaries lacking tidal currents.' }
      ],
      key: 'A',
      explanation: `Hardening move: dual-goal synthesis requiring BOTH causal mechanism (why dense shoots aid survival) and specific quantitative evidence from the 2022 study. Choice A satisfies both; B omits the mechanism; C omits the 2022 study and survival gap; D distorts turbid estuaries into calm ones.`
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
      passage: `For centuries, catalogers routinely dismissed <em>The Diseases of Women</em>—a twelfth-century Salernitan medical compendium—as a compilation assembled by male physicians under a fictional female pseudonym. Yet close paleographic analysis of the oldest Beneventan manuscripts reveals clinical obstetrical details that ______ attributing at least one treatise directly to the historical Salerno healer Trota.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'preclude' },
        { label: 'B', html: 'simulate' },
        { label: 'C', html: 'warrant' },
        { label: 'D', html: 'bypass' }
      ],
      key: 'C',
      explanation: `Hardening move: secondary meaning of academic vocabulary ("warrant" = justify or provide solid grounds for) resolved across a "Yet" contrast against skeptical dismissal. Distractors: A ("preclude" = rule out) reverses polarity; B ("simulate") and D ("bypass") are semantically incoherent with attributing a treatise.`
    },
    {
      number: 2,
      domain: 'Craft and Structure',
      skill: 'Words in Context',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Generations of luthiers assumed that Antonio Stradivari's glossy amber varnish accounted for the luminous projection of his eighteenth-century violins. When acousticians tested replica instruments stripped of coating versus coated with historical pine-resin varnish, however, acoustic measurements proved nearly indistinguishable, leading researchers to conclude that the celebrated varnish serves a protective and aesthetic function whose direct effect on projection is ______.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'incidental' },
        { label: 'B', html: 'adverse' },
        { label: 'C', html: 'paramount' },
        { label: 'D', html: 'reciprocal' }
      ],
      key: 'A',
      explanation: `Hardening move: secondary academic usage ("incidental" = minor or secondary, not essential) paired with a split clue ("measurements proved nearly indistinguishable" vs. "protective and aesthetic function"). Distractors: B ("adverse" = harmful) contradicts indistinguishable measurements; C ("paramount") reverses polarity; D ("reciprocal" = mutual) does not fit a one-way acoustic effect.`
    },
    {
      number: 3,
      domain: 'Craft and Structure',
      skill: 'Words in Context',
      difficulty: 'Hard',
      type: 'mc',
      pretest: true,
      passage: `On the Micronesian island of Yap, massive carved limestone discs called <em>rai</em> historically functioned as high-value currency even when single stones weighed several tons and lay permanently resting on the ocean floor after a canoe capsized. Because ownership transferred through public oral consensus rather than hand-to-hand delivery, Yapese exchange effectively ______ monetary value from physical possession.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'derived' },
        { label: 'B', html: 'concealed' },
        { label: 'C', html: 'shielded' },
        { label: 'D', html: 'divorced' }
      ],
      key: 'D',
      explanation: `Hardening move: secondary conceptual meaning ("divorced" = separated or decoupled) inferred from a counterintuitive example (unmovable sunken stones retaining currency value). Distractors: A ("derived... from") states the exact reverse—value did not stem from physical possession; B ("concealed") contradicts "public oral consensus"; C ("shielded") misreads separation as protection from harm.`
    },
    {
      number: 4,
      domain: 'Craft and Structure',
      skill: 'Words in Context',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `In East African maize fields, farmers interplant silverleaf <em>Desmodium</em> between crop rows while bordering the perimeter with tall Napier grass. Rather than relying on broad-spectrum insecticides to poison stemborer moths, this "push-pull" design emits volatile terpenes that repel females from the maize and ______ egg-laying insects toward the sticky perimeter grass, where larvae cannot survive.`,
      stem: `Which choice completes the text with the most logical and precise word or phrase?`,
      choices: [
        { label: 'A', html: 'immunize' },
        { label: 'B', html: 'channel' },
        { label: 'C', html: 'confine' },
        { label: 'D', html: 'tether' }
      ],
      key: 'B',
      explanation: `Hardening move: secondary meaning ("channel" = direct or steer behavior along an intended course) anchored by spatial prepositions ("repel... from the maize and ______ ... toward the sticky perimeter grass"). Distractors: A ("immunize") reverses pest-control intent; C ("confine") clashes with directional movement "toward" a border; D ("tether") describes physical binding rather than olfactory steering.`
    },
    {
      number: 5,
      domain: 'Craft and Structure',
      skill: 'Text Structure and Purpose',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `In 1861, Vice-Admiral Robert FitzRoy launched the first public storm-warning dispatches in Britain using daily barometric readings telegraphed from coastal ports. Critics in Parliament ridiculed the forecasts as unscientific guesswork whenever an expected gale bypassed London. <span class="underlined-claim">Yet FitzRoy never claimed that barometric gradients could pinpoint exact landfall coordinates hours in advance; his tables measured regional pressure troughs capable of generating hazardous squalls somewhere along an exposed coastline.</span> Shipping insurers subsequently documented substantial reductions in winter shipwreck fatalities across ports that heeded his flags.`,
      stem: `Which choice best describes the function of the underlined sentence in the text as a whole?`,
      choices: [
        { label: 'A', html: 'It explains the telegraphic technology that enabled coastal ports to transmit barometric readings rapidly to London.' },
        { label: 'B', html: 'It illustrates why Parliamentary critics believed ship captains ignored storm-warning flags during winter months.' },
        { label: 'C', html: 'It challenges the reliability of shipping insurance records documenting reduced winter fatalities at British ports.' },
        { label: 'D', html: 'It clarifies the intended predictive scope of FitzRoy\'s warnings in order to counter the standard behind Parliamentary criticism.' }
      ],
      key: 'D',
      explanation: `Hardening move: concession/scope clarification rebutting a misdirected critique. The underlined sentence distinguishes regional coastline risk from pinpoint storm tracking, showing why London-specific mockery missed FitzRoy's actual goal before the closing sentence confirms his warnings worked. Distractors: A shifts to telegraph engineering; B misstates the critics' claim; C contradicts the closing evidence.`
    },
    {
      number: 6,
      domain: 'Craft and Structure',
      skill: 'Text Structure and Purpose',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      poem: [
        'Still hangs the iron sluice-gate in the marsh,',
        'Its teeth red-crusted where the spring tides climb;',
        'No miller leans to gauge the falling wash,',
        'Yet glasswort knits the masonry with lime.',
        'What once ground amber wheat to measured dust',
        'Now holds the heron silent in its rust.'
      ],
      stem: `Which choice best states the main purpose of the text?`,
      choices: [
        { label: 'A', html: 'To lament that rising coastal tides have destroyed productive wheat fields surrounding a historic mill' },
        { label: 'B', html: 'To explain the mechanical process by which tidal sluice-gates powered nineteenth-century grain mills' },
        { label: 'C', html: 'To contrast a structure\'s former industrial purpose with its quiet transformation into a habitat reclaimed by nature' },
        { label: 'D', html: 'To criticize local millers for abandoning iron machinery before coastal wildlife could adapt to it' }
      ],
      key: 'C',
      explanation: `Hardening move: poetic turn ("Yet") and juxtaposition of past human precision ("ground amber wheat to measured dust") with present natural stillness ("glasswort knits... holds the heron silent in its rust"). Distractors: A misreads wheat formerly ground inside the mill as flooded wheat fields; B is overly literal/technical; D invents blame against millers.`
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
          body: `Bumblebees often form a temporary "search image," focusing on one flower color to spot blooms rapidly. Under the search-image constraint model, when an equally rewarding rare color morph grows interspersed among a dominant morph, bees overlook rare blooms because switching visual targets slows foraging; thus, rare flowers receive fewer visits per bloom.`
        },
        {
          label: 'Text 2',
          body: `Botanists planted alpine larkspur (<em>Delphinium nelsonii</em>)—offering identical nectar in blue and white blooms—across two plots. In Plot 1, 90 percent blue and 10 percent white plants were intermingled; white blooms set 62 percent fewer seeds per flower than blue blooms. In Plot 2, blue and white plants formed separate adjacent monochrome patches, and both colors produced nearly identical seed counts.`
        }
      ],
      stem: `Based on the texts, which choice best explains the difference between the outcomes in Plot 1 and Plot 2 (Text 2) using the model presented in Text 1?`,
      choices: [
        { label: 'A', html: 'In Plot 1, intermingling made white blooms a rare morph bypassed by bees\' blue search image, whereas segregating colors into monochrome patches in Plot 2 allowed bees to forage within either patch without switching targets.' },
        { label: 'B', html: 'In Plot 1, white blooms produced less nectar than blue blooms when intermingled, whereas monochrome planting in Plot 2 equalized nectar volume across both colors.' },
        { label: 'C', html: 'Bees abandoned blue flowers altogether in Plot 2 because monochrome patches prevented them from forming a search image, whereas intermingled planting in Plot 1 let bees visit both colors equally.' },
        { label: 'D', html: 'White larkspur plants suffered root competition from neighboring blue plants when intermingled in Plot 1, whereas spatial separation in Plot 2 removed belowground interference.' }
      ],
      key: 'A',
      explanation: `Hardening move: model-application cross-text requiring Text 1's perceptual search-image mechanism to explain Text 2's plot contrast. In Plot 1, white blooms are rare and interspersed, so bees fixated on blue bypass them; in Plot 2's monochrome patches, bees visiting white patches hold a steady white search image without costly target switching. Distractors: B contradicts "offering identical nectar"; C reverses both the model and Plot 1's outcome; D supplies a plausible off-model ecological distraction ("root competition") unsupported by Text 1.`
    },
    {
      number: 8,
      domain: 'Information and Ideas',
      skill: 'Central Ideas and Details',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Because enormous sauropod dinosaurs carried necks exceeding ten meters in length, paleontologists have long viewed their extensively hollowed, air-sac-filled cervical vertebrae strictly as weight-saving adaptations preventing neck collapse. Yet CT scans of <em>Diplodocus</em> and <em>Camarasaurus</em> specimens reveal interconnected bone chambers whose internal wall thickness remains surprisingly uniform even along low-stress edges where minimal bone would suffice for structural support. Bioengineers modeling these air pathways argue that the cavities also functioned as acoustic resonance chambers—suggesting that natural selection shaped vertebral pneumaticity for low-frequency communication alongside mechanical lightness.`,
      stem: `Which choice best states the main idea of the text?`,
      choices: [
        { label: 'A', html: 'CT scans demonstrate that <em>Diplodocus</em> and <em>Camarasaurus</em> cervical walls were too heavy along low-stress edges to meaningfully reduce neck weight.' },
        { label: 'B', html: 'Anatomical modeling indicates that air-filled chambers in sauropod neck bones likely served an acoustic signaling function in addition to reducing skeletal mass.' },
        { label: 'C', html: 'Low-frequency vocalization was impossible for sauropod dinosaurs without hollow air-sac chambers extending throughout their entire skeletons.' },
        { label: 'D', html: 'Paleontologists previously overlooked vertebral pneumaticity in sauropods because early fossil scans lacked sufficient resolution to image internal chambers.' }
      ],
      key: 'B',
      explanation: `Hardening move: concession/contrast synthesis preserving both functions ("also functioned as acoustic resonance chambers... alongside mechanical lightness"). Distractors: A goes too far by denying weight reduction; C exaggerates scope ("impossible", "entire skeletons"); D misstates the historical error (scholars knew of hollow vertebrae, just interpreted them strictly as weight-saving).`
    },
    {
      number: 9,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Textual',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Psycholinguists investigating bilingual speech have debated why fluent bilinguals frequently switch between languages mid-sentence even when conversing with peers who share both languages. According to the <em>opportunistic planning hypothesis</em>, speakers do not switch randomly or out of vocabulary failure; instead, they shift temporarily into whichever language offers a structurally simpler or faster-retrieved phrase for the specific idea at hand, reducing real-time sentence-planning effort.`,
      stem: `Which finding from a corpus analysis of spontaneous bilingual conversations would most directly support the opportunistic planning hypothesis?`,
      choices: [
        { label: 'A', html: 'Bilingual speakers switch languages more frequently when speaking with unfamiliar acquaintances than when conversing with close family members.' },
        { label: 'B', html: 'Bilingual speakers exhibit slower reaction times on laboratory color-naming tasks immediately after being instructed to switch languages on cue.' },
        { label: 'C', html: 'Mid-sentence language switches occur disproportionately at points where the chosen target-language phrase has higher everyday usage frequency and simpler syntax than its equivalent in the current language.' },
        { label: 'D', html: 'Children raised in bilingual households acquire grammatical rules in both languages at roughly the same developmental ages as monolingual children.' }
      ],
      key: 'C',
      explanation: `Hardening move: dual-mechanism empirical verification. Choice C confirms BOTH predicted drivers of opportunistic planning during spontaneous mid-sentence switches: faster retrieval (higher everyday frequency) and lower structural load (simpler syntax). Distractors: A reflects social register rather than planning cost; B measures forced laboratory switching rather than spontaneous efficiency; D addresses child acquisition timelines.`
    },
    {
      number: 10,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Textual',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Astronomers using pulsar timing arrays recently detected a low-frequency gravitational-wave hum rippling across the Milky Way. Most astrophysicists attribute this signal to an incoherent background generated by thousands of merging supermassive black hole pairs scattered throughout distant galaxies. However, a competing model proposes that the observed hum arises primarily from a single unusually massive black hole binary located in a relatively nearby galaxy.`,
      stem: `Which observation, if confirmed, would most directly weaken the competing single-binary model?`,
      choices: [
        { label: 'A', html: 'Pulsars located near the Milky Way\'s center exhibit greater timing jitter from interstellar plasma than pulsars in the outer halo.' },
        { label: 'B', html: 'Several distant galaxies show optical evidence of paired supermassive black holes separated by thousands of light-years.' },
        { label: 'C', html: 'Upgraded radio receivers measure comparable gravitational-wave amplitudes at slightly higher nanohertz frequencies than earlier surveys.' },
        { label: 'D', html: 'Sky-mapping of pulsar timing residuals reveals an isotropic gravitational-wave signal of uniform strength from all directions, with no directional excess toward any sky region.' }
      ],
      key: 'D',
      explanation: `Hardening move: spatial-signature falsification. A single nearby binary represents a localized sky source that would imprint directional variation (anisotropy) on pulsar residuals; confirming an isotropic signal across all directions directly undermines the single-source hypothesis while fitting a distributed cosmological background. Distractors: A concerns plasma noise affecting all measurements; B shows pairs exist far away without ruling out a dominant nearby source; C leaves source localization unresolved.`
    },
    {
      number: 11,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Quantitative',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Educational psychologists hypothesized that bilingual seven-year-olds outperform monolingual peers on pragmatic communication tasks—inferring an adult speaker's intended object from ambiguous spatial cues—only when background classroom noise forces listeners to lean on non-verbal context; in quiet rooms, both groups should perform equally well. Researchers tested 400 children across both listening conditions.`,
      table: {
        title: 'Accuracy (%) on Ambiguous Reference Tasks Across 400 Students',
        headers: ['Language Background', 'Quiet Room (n = 200)', 'Noisy Room (n = 200)'],
        rows: [
          ['Bilingual Students', '82%', '79%'],
          ['Monolingual Students', '64%', '61%']
        ]
      },
      stem: `Which choice best describes data from the table that weaken the psychologists' hypothesis?`,
      choices: [
        { label: 'A', html: 'Bilingual students outperformed monolingual students by 18 percentage points in both the quiet room (82% vs. 64%) and the noisy room (79% vs. 61%).' },
        { label: 'B', html: 'Within the noisy room condition, bilingual students achieved an accuracy rate of 79 percent on ambiguous reference tasks.' },
        { label: 'C', html: 'Monolingual students scored slightly higher in the quiet room (64%) than they did in the noisy room (61%).' },
        { label: 'D', html: 'Bilingual students achieved 82 percent accuracy in the quiet room compared with 79 percent in the noisy room.' }
      ],
      key: 'A',
      explanation: `Hardening move: comparative-interaction trap. Choices B, C, and D all cite true figures from the table, yet each isolates only a single language group and therefore cannot refute a comparative hypothesis about how bilinguals perform relative to monolinguals across conditions. Only Choice A compares both groups in both rooms, showing the same 18-point advantage in quiet rooms as in noisy rooms and directly falsifying the hypothesis.`
    },
    {
      number: 12,
      domain: 'Information and Ideas',
      skill: 'Command of Evidence: Quantitative',
      difficulty: 'Hard',
      type: 'mc',
      pretest: true,
      passage: `An industrial engineer hypothesized that replacing expanded polystyrene (EPS) packaging foam with mycelium-hemp composite foam lowers thermal conductivity below EPS under dry conditions while matching EPS's thickness recovery after repeated compression.`,
      table: {
        title: 'Thermal Conductivity and Compression Recovery of Three Packaging Foams',
        headers: ['Material', 'Dry Conductivity (mW/m·K)', 'Moist Conductivity (85% RH)', 'Thickness Recovery After 50 Cycles (%)'],
        rows: [
          ['Expanded Polystyrene (EPS)', '36.2', '37.1', '94%'],
          ['Mycelium-Hemp Composite', '33.8', '44.5', '81%'],
          ['Mycelium-Sawdust Composite', '39.4', '46.8', '88%']
        ]
      },
      stem: `Which choice most effectively uses data from the table to support the first part of the engineer's hypothesis while refuting the second part?`,
      choices: [
        { label: 'A', html: 'At 85% relative humidity, mycelium-hemp composite exhibited higher thermal conductivity than EPS (44.5 vs. 37.1 mW/m·K) alongside lower thickness recovery (81% vs. 94%).' },
        { label: 'B', html: 'Under dry conditions, mycelium-hemp composite achieved lower thermal conductivity than EPS (33.8 vs. 36.2 mW/m·K), yet its thickness recovery after 50 cycles fell well short of EPS (81% vs. 94%).' },
        { label: 'C', html: 'Mycelium-sawdust composite displayed higher dry thermal conductivity (39.4 mW/m·K) and lower thickness recovery (88%) than EPS.' },
        { label: 'D', html: 'EPS maintained stable thermal conductivity between dry and moist conditions (36.2 to 37.1 mW/m·K) while recovering 94% of its original thickness.' }
      ],
      key: 'B',
      explanation: `Hardening move: split-goal quantitative selection with wrong-column and wrong-row traps. Only Choice B compares mycelium-hemp against EPS on dry conductivity (33.8 < 36.2, supporting part 1) and compression recovery (81% < 94%, refuting part 2). Distractors: A substitutes moist conductivity for dry; C inspects the wrong composite row (sawdust); D ignores mycelium foams altogether.`
    },
    {
      number: 13,
      domain: 'Information and Ideas',
      skill: 'Inferences',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Antarctic ice cores show that atmospheric methane concentrations reversed a natural downward trend and climbed steadily beginning roughly 5,000 years ago, well before changes in Earth's orbital tilt would predict natural warming. Paleoclimatologist William Ruddiman proposed that expanding wetland rice cultivation across East Asia generated this anomalous methane surge. Yet sediment cores from ancient Asian river deltas indicate that irrigated rice paddies covered less than a tenth of the area required to explain the 5,000-year-ago methane rise, while pollen records from South America and tropical Africa reveal rapid expansion of naturally waterlogged peatlands during that exact millennium. Consequently, ______`,
      stem: `Which choice most logically completes the text?`,
      choices: [
        { label: 'A', html: 'irrigated rice cultivation in East Asia could not begin until natural tropical peatlands stopped expanding in Africa.' },
        { label: 'B', html: 'changes in Earth\'s orbital tilt 5,000 years ago directly triggered both East Asian rice farming and South American peatland growth.' },
        { label: 'C', html: 'Antarctic ice cores overstate atmospheric methane concentrations from 5,000 years ago because tropical peatlands contaminated Southern Hemisphere air.' },
        { label: 'D', html: 'the atmospheric methane surge beginning 5,000 years ago was likely driven primarily by expanding natural tropical wetlands rather than early rice agriculture alone.' }
      ],
      key: 'D',
      explanation: `Hardening move: magnitude-mismatch + simultaneous alternative-driver inference. Rice paddy area was under 10% of what the methane budget demanded, while natural tropical peatlands expanded rapidly at the same time—pointing to natural wetlands as the primary driver. Distractors: A invents causal dependence between African peatlands and Asian farming; B contradicts the passage's premise on orbital timing; C invents ice-core measurement error.`
    },
    {
      number: 14,
      domain: 'Information and Ideas',
      skill: 'Inferences',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `When a linguistics journal switched from single-blind peer review (where reviewers see authors' names and affiliations) to double-blind review (where author identities are hidden), acceptance rates for manuscripts submitted by scholars at elite universities fell by 26 percent, whereas acceptance rates for researchers at regional colleges held steady. Moreover, among articles published prior to the switch, papers by elite-university authors accumulated markedly fewer citations per article than those by regional-college authors—a citation gap that vanished among papers accepted after double-blind review took effect. This pattern suggests that under the former single-blind system, ______`,
      stem: `Which choice most logically completes the text?`,
      choices: [
        { label: 'A', html: 'peer reviewers discouraged readers from citing manuscripts written by elite-university authors after publication.' },
        { label: 'B', html: 'switching to double-blind review inadvertently lowered the average scholarly quality of manuscripts submitted by elite universities.' },
        { label: 'C', html: 'awareness of institutional prestige led reviewers to accept some lower-impact elite-university manuscripts that double-blind screening later filtered out.' },
        { label: 'D', html: 'regional-college researchers produced substantially stronger manuscripts before double-blind review than they did after the policy change.' }
      ],
      key: 'C',
      explanation: `Hardening move: multi-premise selection-threshold deduction. Hiding institutional identity lowered elite acceptance by 26% while leaving regional acceptance steady AND eliminating elite papers' prior citation deficit—showing that single-blind prestige bias had previously admitted weaker elite-authored manuscripts that double-blind review screened out. Distractors: A invents post-publication suppression by reviewers; B reverses the quality direction (accepted elite quality rose); D contradicts steady regional acceptance.`
    },
    {
      number: 15,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Giant <em>Riftia pachyptila</em> tubeworms thriving around Pacific hydrothermal vents lack both a mouth and a digestive ______ they survive instead by housing billions of sulfur-oxidizing bacteria inside a specialized organ called the trophosome.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'tract,' },
        { label: 'B', html: 'tract' },
        { label: 'C', html: 'tract, thus' },
        { label: 'D', html: 'tract;' }
      ],
      key: 'D',
      explanation: `Hardening move: conjunctive-adverb comma-splice trap. Two independent clauses ("Giant... tubeworms... lack both a mouth and a digestive tract" and "they survive instead...") require a semicolon (D). Choices A and C create comma splices (since "thus" cannot join independent clauses with a comma alone), and B creates a fused run-on.`
    },
    {
      number: 16,
      domain: 'Standard English Conventions',
      skill: 'Form, Structure, and Sense',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Engineered during China's Tang Dynasty from interlocking cedar brackets and mortise-and-tenon beams rather than iron nails, ______ have withstood more than thirty major earthquakes across eleven turbulent centuries.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'architectural historians marvel at how Shanxi\'s wooden pagodas' },
        { label: 'B', html: 'Shanxi\'s towering wooden pagodas' },
        { label: 'C', html: 'Shanxi\'s wooden pagodas\' flexible brackets' },
        { label: 'D', html: 'seismic engineers have studied why Shanxi\'s wooden pagodas' }
      ],
      key: 'B',
      explanation: `Hardening move: possessive dangling-modifier trap where both subject and distractor agree in plural number ("have withstood"). Only "Shanxi's towering wooden pagodas" (B) is logically what was "Engineered... from interlocking cedar brackets" and "have withstood... earthquakes." Choice C ("pagodas' flexible brackets") puts "brackets" as head noun—illogically claiming brackets were engineered from brackets; A and D place human researchers in the subject slot.`
    },
    {
      number: 17,
      domain: 'Standard English Conventions',
      skill: 'Form, Structure, and Sense',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `The gradual acidification of deep polar currents—a trend accelerated by cold ocean water absorbing atmospheric carbon dioxide far more readily than warm equatorial surface waters do—______ already dissolving the thin aragonite shells of juvenile sea butterflies.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'is' },
        { label: 'B', html: 'are' },
        { label: 'C', html: 'were' },
        { label: 'D', html: 'have been' }
      ],
      key: 'A',
      explanation: `Hardening move: long-distance subject-verb agreement across plural distractors ("currents", "waters") inside a parenthetical em-dash aside. The head noun of the subject is singular "acidification," paired with present-time markers ("do", "already"), requiring singular present "is" (A). Distractors: B ("are") and D ("have been") erroneously agree with plural "currents" or "waters"; C ("were") mismatches both singular number and present tense.`
    },
    {
      number: 18,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `In 1928, when exposed coastal telegraph lines routinely snapped during severe Atlantic hurricanes, ______ pioneered an automated high-frequency radio relay linking isolated Caribbean weather stations directly to Miami.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'Cuban meteorologist, José Carlos Millás,' },
        { label: 'B', html: 'Cuban meteorologist José Carlos Millás,' },
        { label: 'C', html: 'Cuban meteorologist José Carlos Millás' },
        { label: 'D', html: 'Cuban meteorologist: José Carlos Millás' }
      ],
      key: 'C',
      explanation: `Hardening move: zero-punctuation title + proper name boundary rule. No punctuation separates an occupational title without an article ("Cuban meteorologist") from the proper name ("José Carlos Millás"), and no comma may divide the subject from its finite verb ("pioneered"). Distractors: A sets off an essential title-name construction with commas; B inserts a single comma between subject and verb; D misuses a colon inside a noun phrase.`
    },
    {
      number: 19,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Archaeological excavations at Mohenjo-daro uncovered hundreds of uniform stone weights—precisely calibrated to binary and decimal ratios along standardized trade ______ steatite seals carved with still-undeciphered Indus script.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'scales, alongside' },
        { label: 'B', html: 'scales—alongside' },
        { label: 'C', html: 'scales; alongside' },
        { label: 'D', html: 'scales alongside' }
      ],
      key: 'B',
      explanation: `Hardening move: paired em-dash parenthetical boundary. Because the nonessential descriptive aside after "weights" opens with an em-dash, it must close with a matching em-dash ("scales—alongside", B) before continuing with the prepositional phrase. Distractors: A mismatches an opening em-dash with a closing comma; C misuses a semicolon before a prepositional phrase; D leaves the opening em-dash unclosed.`
    },
    {
      number: 20,
      domain: 'Standard English Conventions',
      skill: 'Form, Structure, and Sense',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `While nineteenth-century glass-plate astrophotographs captured faint nebulae only through hours-long manual exposures, the spectral sensitivity of modern charge-coupled sensors far exceeds ______ of silver-halide emulsions even under dim moonlight.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'those' },
        { label: 'B', html: 'ones' },
        { label: 'C', html: 'them' },
        { label: 'D', html: 'that' }
      ],
      key: 'D',
      explanation: `Hardening move: comparative pronoun agreement across nearby plural nouns ("astrophotographs", "nebulae", "exposures", "sensors", "emulsions"). The comparison pairs singular "the spectral sensitivity" of modern sensors with the sensitivity of silver-halide emulsions, requiring the singular demonstrative pronoun "that" (D). Distractors: A ("those"), B ("ones"), and C ("them") are all plural pronouns that disagree with singular "sensitivity" (and "them" cannot take the prepositional modifier "of silver-halide emulsions").`
    },
    {
      number: 21,
      domain: 'Standard English Conventions',
      skill: 'Boundaries',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Conservationists restoring Scottish peatlands discovered an unexpected obstacle when plugging drainage ditches built by nineteenth-century sheep ______ exposed, oxidized peat shrinks rapidly during dry summers, shedding rainwater off the surface rather than absorbing it into the bog.`,
      stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
      choices: [
        { label: 'A', html: 'graziers:' },
        { label: 'B', html: 'graziers,' },
        { label: 'C', html: 'graziers' },
        { label: 'D', html: 'graziers; because' }
      ],
      key: 'A',
      explanation: `Hardening move: colon introducing an explanatory independent clause, paired with a semicolon-fragment trap. Because the first clause introduces "an unexpected obstacle" and the second complete clause specifies what that obstacle is, a colon ("graziers:", A) is required. Choices B and C create a comma splice and run-on; D creates a dependent-clause fragment after the semicolon ("because... shrinks..., shedding...").`
    },
    {
      number: 22,
      domain: 'Expression of Ideas',
      skill: 'Transitions',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Late nineteenth-century US railroad syndicates publicly posted uniform per-mile freight schedules along trunk corridors. ______ secret cash rebates negotiated behind closed doors allowed dominant grain shippers to move cargo at nearly half the advertised tariff, bankrupting independent farmers who paid full rate.`,
      stem: `Which choice completes the text with the most logical transition?`,
      choices: [
        { label: 'A', html: 'Accordingly,' },
        { label: 'B', html: 'For instance,' },
        { label: 'C', html: 'In practice,' },
        { label: 'D', html: 'By the same token,' }
      ],
      key: 'C',
      explanation: `Hardening move: appearance-versus-reality contrast. Sentence 1 describes official published rates, whereas sentence 2 exposes the covert discounting that actually governed shipping—"In practice," (C). Distractors: A implies secret rebates followed logically from uniform tariffs; B misframes secret discounts as an example of uniform tariffs; D signals similarity.`
    },
    {
      number: 23,
      domain: 'Expression of Ideas',
      skill: 'Transitions',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `When dried out, microscopic tardigrades survive extreme desiccation without the sugary trehalose molecules that shield most drought-tolerant organisms from membrane rupture. ______ these animals express intrinsically disordered cytosolic proteins that vitrify into a protective amorphous glass around delicate organelles as water evaporates.`,
      stem: `Which choice completes the text with the most logical transition?`,
      choices: [
        { label: 'A', html: 'Granted,' },
        { label: 'B', html: 'Instead,' },
        { label: 'C', html: 'Meanwhile,' },
        { label: 'D', html: 'Therefore,' }
      ],
      key: 'B',
      explanation: `Hardening move: substitution contrast. Sentence 1 specifies a survival mechanism tardigrades lack (trehalose), and sentence 2 supplies the alternative biochemical mechanism they deploy in its place ("Instead,"). Distractors: A signals concession; C indicates mere simultaneity without contrast; D implies lacking trehalose caused vitrifying proteins.`
    },
    {
      number: 24,
      domain: 'Expression of Ideas',
      skill: 'Transitions',
      difficulty: 'Hard',
      type: 'mc',
      pretest: false,
      passage: `Early nineteenth-century conservatory builders bolted rigid wrought-iron glazing bars directly to brittle crown glass panes to create sweeping palm houses. ______ seasonal temperature swings between winter frost and July sunshine caused the iron ribs to expand and contract at roughly three times the rate of glass, shattering hundreds of panes each year.`,
      stem: `Which choice completes the text with the most logical transition?`,
      choices: [
        { label: 'A', html: 'Even so,' },
        { label: 'B', html: 'In other words,' },
        { label: 'C', html: 'Conversely,' },
        { label: 'D', html: 'Predictably,' }
      ],
      key: 'D',
      explanation: `Hardening move: physical cause-and-inevitable-effect evaluation. Rigidly fastening two materials with mismatched thermal expansion coefficients inevitably leads to shattered glass—accurately signaled by "Predictably," (D). Distractors: A and C falsely signal contrast; B falsely signals restatement.`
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
        '<em>The Gentleman\'s Magazine</em>, launched in London in 1731 by printer Edward Cave, is widely regarded as the first modern general-interest periodical.',
        'It printed parliamentary summaries, mortality bills, antiquarian notes, and letters from provincial readers.',
        'In 2024, historian Priya Nair published <em>Astronomers by Post: Amateur Skywatching in "The Gentleman\'s Magazine."</em>',
        'Nair\'s monograph traces how rural schoolteachers and watchmakers mailed eclipse timing sketches to the magazine between 1735 and 1790.',
        'One frequent correspondent examined is Leicestershire clockmaker Samuel Wyld.'
      ],
      stem: `The student wants to introduce Priya Nair's monograph to an audience already familiar with <em>The Gentleman's Magazine</em>. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        { label: 'A', html: 'Priya Nair\'s 2024 monograph <em>Astronomers by Post: Amateur Skywatching in "The Gentleman\'s Magazine"</em> traces how rural schoolteachers and watchmakers contributed eclipse timing sketches to the periodical between 1735 and 1790.' },
        { label: 'B', html: 'In <em>Astronomers by Post</em>, historian Priya Nair examines letters sent to <em>The Gentleman\'s Magazine</em>, a London periodical launched by Edward Cave in 1731 and regarded as the first modern general-interest magazine.' },
        { label: 'C', html: 'Leicestershire clockmaker Samuel Wyld was one of several rural observers whose eclipse timing sketches appeared in <em>The Gentleman\'s Magazine</em> during the eighteenth century.' },
        { label: 'D', html: '<em>The Gentleman\'s Magazine</em> published parliamentary summaries, mortality bills, and astronomical letters from provincial readers starting in 1731.' }
      ],
      key: 'A',
      explanation: `Hardening move: audience-familiarity constraint. Because the audience already knows <em>The Gentleman's Magazine</em>, Choice B fails by redundantly defining the periodical's 1731 founding and status, and Choice D summarizes the magazine while omitting Nair's monograph. Choice C highlights one correspondent rather than introducing the monograph.`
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
        'Along the North Pacific coast, sea otters (<em>Enhydra lutris</em>) prey heavily on herbivorous purple sea urchins.',
        'Where otters were locally extirpated in the nineteenth century, unchecked urchin populations grazed kelp beds down to barren rock.',
        'A 2021 study compared kelp canopy recovery across two coastal regions where otters returned: wave-exposed reefs in British Columbia and sheltered fjord inlets in southeastern Alaska.',
        'In British Columbia\'s wave-exposed reefs, returning otters cut urchin densities by 80 percent and restored multi-layered bull kelp forests within four years.',
        'In southeastern Alaska\'s silty fjord inlets, otters similarly reduced urchins, yet dense glacial sediment blocked sunlight and prevented deep kelp from regrowing.'
      ],
      stem: `The student wants to emphasize how an environmental factor limited kelp recovery in one region despite comparable predator restoration. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        { label: 'A', html: 'After returning to wave-exposed reefs in British Columbia, sea otters cut purple sea urchin densities by 80 percent and restored multi-layered bull kelp forests within four years.' },
        { label: 'B', html: 'Returning sea otters reduce herbivorous sea urchin populations across the North Pacific, reversing the kelp devastation caused by nineteenth-century otter extirpation.' },
        { label: 'C', html: 'Although returning sea otters reduced urchin grazing in both British Columbia and southeastern Alaska, dense glacial sediment in Alaska\'s fjord inlets blocked sunlight and prevented deep kelp from regrowing there.' },
        { label: 'D', html: 'Purple sea urchins grazed kelp beds down to barren rock in southeastern Alaska because sea otters had not yet returned to its sheltered fjord inlets by 2021.' }
      ],
      key: 'C',
      explanation: `Hardening move: comparative concession contrasting equivalent predator recovery against an abiotic constraint in one region. Only Choice C notes BOTH the comparable urchin reduction across both sites AND the sunlight-blocking glacial sediment that limited Alaska's kelp regrowth. Distractors: A omits Alaska; B ignores the Alaskan failure; D falsely states otters had not returned to Alaska.`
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
        'Absolute pitch—the rare ability to identify or produce a musical note without a reference tone—was long attributed mainly to early childhood piano or violin lessons.',
        'In 2006, cognitive psychologist Diana Deutsch compared music conservatory students of identical training onset age (four to five years old) across two language backgrounds.',
        'Among American conservatory students speaking non-tonal English who began music lessons at age four or five, roughly 14 percent possessed absolute pitch.',
        'Among conservatory students in Beijing speaking tonal Mandarin who began music lessons at the exact same age, 60 percent possessed absolute pitch.',
        'Because Mandarin uses pitch contours to distinguish word meanings, Deutsch concluded that early tonal-language acquisition sensitizes neural pitch-labeling circuits long before formal music training.'
      ],
      stem: `The student wants to present Deutsch's empirical evidence and conclusion challenging the view that early instrumental training alone explains absolute pitch. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
      choices: [
        { label: 'A', html: 'Because Mandarin uses pitch contours to distinguish word meanings, cognitive psychologist Diana Deutsch proposed in 2006 that early tonal-language acquisition fosters absolute pitch.' },
        { label: 'B', html: 'Comparing conservatory students who began music lessons at age four or five, Diana Deutsch found that 60 percent of Mandarin speakers held absolute pitch versus 14 percent of English speakers, leading her to conclude that early tonal-language acquisition primes pitch-labeling circuits beyond musical training alone.' },
        { label: 'C', html: 'In Diana Deutsch\'s 2006 study, 60 percent of Beijing conservatory students possessed absolute pitch compared with 14 percent of American students, demonstrating that Beijing conservatories teach pitch recognition more effectively.' },
        { label: 'D', html: 'Absolute pitch was long attributed to starting piano or violin lessons by age four or five, yet only 14 percent of English-speaking conservatory students in a 2006 study achieved it.' }
      ],
      key: 'B',
      explanation: `Hardening move: multi-requirement synthesis (controlled onset age + 60% vs. 14% evidence + causal conclusion) paired with a misattributed-conclusion trap (C). Choice B meets every requirement; A omits the empirical statistics; C misattributes the difference to conservatory teaching quality instead of Mandarin acquisition; D omits the Mandarin contrast and Deutsch's conclusion.`
    }
  ]
};

window.EXAM_PARTS['exam-2:rw'] = [rwM1, rwM2];
})();
