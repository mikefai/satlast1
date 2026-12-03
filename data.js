// Complete Digital SAT Bluebook Exam Data — HARD / 1500+ UPPER-BAND EDITION
// 4 Modules • 98 Questions Total (54 Reading & Writing, 44 Math)

const RW_MODULES = [
  // =========================================================================
  // READING & WRITING — MODULE 1 (HARD BASELINE → UPPER BAND)
  // =========================================================================
  {
    id: 'rw-m1',
    section: 'Reading and Writing',
    sectionNumber: 1,
    moduleNumber: 1,
    tier: 'Hard Tier • Module 1',
    title: 'Section 1, Module 1: Reading and Writing',
    shortTitle: 'R&W Module 1',
    durationSeconds: 32 * 60,
    totalQuestions: 27,
    scoredQuestions: 27,
    pretestQuestions: [],
    directions: `The questions in this section address a number of important reading and writing skills. Each question includes one or more passages, which may include a table or graph. Read each passage and question carefully, and then choose the best answer to the question based on the passage(s). All questions in this section are multiple-choice with four answer choices. Each question has a single best answer.`,
    questions: [
      {
        number: 1,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        passage: `In her history of early cartography, Elena Morales contends that sixteenth-century portolan charts were rarely ______ records of coastline geometry; rather, workshop masters routinely enlarged commercially vital harbors and compressed barren stretches to make the maps more practical for merchant captains.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'disinterested' },
          { label: 'B', html: 'verisimilar' },
          { label: 'C', html: 'schematic' },
          { label: 'D', html: 'derivative' }
        ],
        key: 'B',
        explanation: `Because mapmakers deliberately distorted proportions (enlarging harbors, compressing barren coasts), the charts were rarely strictly faithful/accurate ("verisimilar") records of coastline geometry. Distractors: A ("disinterested" = impartial) mismatches "geometry"; C ("schematic") describes what the maps actually were, reversing the logic; D ("derivative") concerns originality rather than geometric fidelity.`
      },
      {
        number: 2,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Initial field reports suggested that the newly introduced parasitic wasp would completely eradicate the invasive beetle within three seasons. Longer-term monitoring, however, has forced entomologists to ______ that forecast, as the beetle has begun breeding at cooler elevations where the wasp struggles to overwinter.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'substantiate' },
          { label: 'B', html: 'qualify' },
          { label: 'C', html: 'repudiate' },
          { label: 'D', html: 'promulgate' }
        ],
        key: 'B',
        explanation: `Secondary meaning of "qualify": to moderate, limit, or add reservations to a claim. Because the beetle survives only in cooler elevations rather than escaping eradication everywhere, entomologists must temper ("qualify") the forecast rather than totally reject ("repudiate") it. A and D move in the wrong direction.`
      },
      {
        number: 3,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Although acoustic telemetry has dramatically improved marine biologists' ability to track pelagic sharks across open ocean basins, the short battery life of archival tags continues to ______ multiyear studies of how individual animals respond to cyclical shifts in sea-surface temperature.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'circumscribe' },
          { label: 'B', html: 'vindicate' },
          { label: 'C', html: 'ameliorate' },
          { label: 'D', html: 'precipitate' }
        ],
        key: 'A',
        explanation: `"Circumscribe" means to restrict within limits. Short battery life limits the duration of multiyear tracking studies. Distractors: B ("vindicate"), C ("ameliorate" = improve), and D ("precipitate" = trigger suddenly) fail the negative constraint introduced by "Although... continues to."`
      },
      {
        number: 4,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Critics initially dismissed composer Clara Schumann's late chamber works as politely conservative, overlooking how her subtle rhythmic displacements and abrupt tonal pivots quietly ______ the symmetrical phrasing expected by nineteenth-century salon audiences.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'codified' },
          { label: 'B', html: 'emulated' },
          { label: 'C', html: 'subverted' },
          { label: 'D', html: 'appeased' }
        ],
        key: 'C',
        explanation: `Contrasting with "politely conservative," rhythmic displacements and abrupt tonal pivots quietly undermined ("subverted") traditional symmetrical expectations. Choices A, B, and D all imply conformity with salon conventions.`
      },
      {
        number: 5,
        domain: 'Craft and Structure',
        skill: 'Text Structure and Purpose',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `For decades, paleoecologists attributed the sudden disappearance of several giant marsupial species in Pleistocene Australia primarily to rapid aridification. <span class="underlined-claim">Yet high-resolution sediment cores from inland lakebeds now reveal that comparable drying episodes occurred at least twice earlier in the epoch without triggering comparable waves of extinction.</span> This discrepancy has prompted researchers to examine how human hunting and landscape burning may have interacted with climate stress to push already vulnerable populations past recovery.`,
        stem: `Which choice best describes the function of the underlined sentence in the text as a whole?`,
        choices: [
          { label: 'A', html: 'It presents geological evidence that undermines a longstanding single-cause explanation for an extinction event.' },
          { label: 'B', html: 'It demonstrates that inland lakebeds are less reliable archives of ancient climate than researchers previously assumed.' },
          { label: 'C', html: 'It proves that human landscape burning occurred independently of Pleistocene climate fluctuations.' },
          { label: 'D', html: 'It summarizes the consensus view among paleoecologists prior to the analysis of sediment cores.' }
        ],
        key: 'A',
        explanation: `The underlined sentence introduces sediment-core evidence showing earlier dry periods caused no equivalent extinctions, thereby undermining aridification as a sufficient single cause and motivating the multi-factor hypothesis that follows. B attacks the data source; C overclaims ("proves ... independently"); D describes the first sentence, not the underlined one.`
      },
      {
        number: 6,
        domain: 'Craft and Structure',
        skill: 'Text Structure and Purpose',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        poem: [
          'The harbor ledger closes on the tide,',
          'Each cargo weighed, each tariff neatly lined;',
          'Yet salt corrodes the iron hinges wide,',
          'And waves erase the quay the clerks designed.'
        ],
        stem: `Which choice best states the main purpose of the text?`,
        choices: [
          { label: 'A', html: 'To lament the decline of maritime commerce in an aging port city' },
          { label: 'B', html: 'To contrast meticulous human efforts at order with the quiet persistence of natural decay' },
          { label: 'C', html: 'To criticize harbor clerks for neglecting the physical upkeep of port infrastructure' },
          { label: 'D', html: 'To argue that ocean tides are too unpredictable to allow accurate bookkeeping' }
        ],
        key: 'B',
        explanation: `Lines 1–2 establish neat human accounting ("ledger," "neatly lined"), while "Yet" pivots to salt corrosion and erasing waves—contrasting human order with nature's steady attrition. A adds unstated economic decline; C invents blame; D misreads literal bookkeeping.`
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
            body: `Economist Priya Nair argues that municipal congestion pricing—charging drivers a variable toll to enter dense business districts during peak hours—consistently lowers traffic delays and funds transit upgrades, making it the single most efficient policy tool for curbing urban gridlock.`
          },
          {
            label: 'Text 2',
            body: `Urban geographer Tomas Lindholm acknowledges that congestion tolls measurably reduce peak-hour vehicle volume in cities with dense rail networks. He cautions, however, that in sprawling metropolitan regions where commuters lack viable transit alternatives, tolls function less as an incentive to shift modes than as a regressive tax that leaves overall congestion largely unchanged.`
          }
        ],
        stem: `Based on the texts, how would Lindholm (Text 2) most likely respond to Nair's claim (Text 1)?`,
        choices: [
          { label: 'A', html: 'By disputing Nair\'s contention that congestion tolls can ever generate revenue for public transit' },
          { label: 'B', html: 'By arguing that congestion pricing achieves its intended traffic reductions only when paired with adequate transit infrastructure' },
          { label: 'C', html: 'By asserting that sprawling metropolitan regions experience less severe peak-hour gridlock than cities with rail networks' },
          { label: 'D', html: 'By agreeing that congestion tolls consistently reduce delays while warning that they lower ridership on existing rail lines' }
        ],
        key: 'B',
        explanation: `Lindholm concedes congestion tolls work "in cities with dense rail networks" but fail to reduce congestion where commuters lack viable transit alternatives—meaning effectiveness depends on existing transit infrastructure. A, C, and D misstate or fabricate Lindholm's claims.`
      },
      {
        number: 8,
        domain: 'Information and Ideas',
        skill: 'Central Ideas and Details',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        passage: `Bioluminescence in deep-sea organisms is often discussed solely as a lure for prey or a signal to mates. Yet ecological surveys of the mesopelagic "twilight zone" indicate that its most widespread role is defensive counterillumination: ventral photophores emit faint downward light calibrated to match the dim sunlight filtering from above, erasing the animal's silhouette from predators hunting below.`,
        stem: `Which choice best states the main idea of the text?`,
        choices: [
          { label: 'A', html: 'Mesopelagic organisms cannot attract mates or prey without matching the intensity of overhead sunlight.' },
          { label: 'B', html: 'Predators in the twilight zone rely primarily on bioluminescent lures to detect silhouettes from below.' },
          { label: 'C', html: 'Although commonly associated with signaling or luring, deep-sea bioluminescence serves most broadly as camouflage against predators below.' },
          { label: 'D', html: 'Ventral photophores evolved exclusively in mesopelagic fish rather than in other deep-sea organisms.' }
        ],
        key: 'C',
        explanation: `The passage contrasts the familiar roles (luring/mating) with surveys showing the most widespread role is defensive counterillumination (camouflage erasing the silhouette). A and B scramble relationships; D invents an exclusivity claim.`
      },
      {
        number: 9,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Textual',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Neuroscientists have proposed that sleep consolidates newly learned motor skills not merely by shielding memories from waking interference, but through active reactivation of neural ensembles during slow-wave sleep. If this active-reactivation hypothesis is correct, selectively disrupting slow-wave sleep without altering total sleep duration should impair overnight motor-skill gains.`,
        stem: `Which finding from an experiment with human participants would most directly support the active-reactivation hypothesis?`,
        choices: [
          { label: 'A', html: 'Participants who stayed awake for eight hours after learning a finger-tapping sequence performed worse than participants who slept eight hours.' },
          { label: 'B', html: 'Participants whose slow-wave sleep was selectively interrupted by faint acoustic tones—while total sleep time matched that of undisturbed sleepers—showed significantly smaller accuracy gains the next morning.' },
          { label: 'C', html: 'Participants who slept ten hours performed no better on a motor task than participants who slept seven hours.' },
          { label: 'D', html: 'Participants who practiced a finger-tapping sequence immediately before bedtime fell asleep faster than those who practiced in the morning.' }
        ],
        key: 'B',
        explanation: `Choice B isolates slow-wave sleep while holding total sleep duration constant, directly ruling out passive protection from waking interference and confirming the active-reactivation prediction. A cannot distinguish active consolidation from mere absence of waking interference; C and D do not test slow-wave disruption.`
      },
      {
        number: 10,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Textual',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `In a study of Edith Wharton's novel <em>The Age of Innocence</em>, a literary scholar argues that Newland Archer's adherence to upper-class New York propriety is maintained less by personal conviction than by an unspoken dread of social ostracism.`,
        stem: `Which quotation from <em>The Age of Innocence</em> most effectively illustrates the scholar's claim?`,
        choices: [
          { label: 'A', html: '"He felt himself suddenly enveloped in the warm, familiar atmosphere of the opera house, where every face recalled a childhood memory."' },
          { label: 'B', html: '"What was or was not \'the thing\' played a part as important in Newland Archer\'s New York as the inscrutable totem terrors that had ruled the destinies of his forefathers thousands of years ago."' },
          { label: 'C', html: '"Archer had always been proud of his library, which contained the latest volumes of European criticism arranged in careful order."' },
          { label: 'D', html: '"She walked across the drawing-room with a serene indifference that made the surrounding portraits seem unusually stiff."' }
        ],
        key: 'B',
        explanation: `Comparing social rules ("what was or was not 'the thing'") to "inscrutable totem terrors" directly captures conformity driven by unspoken dread of violating tribal taboos rather than reasoned conviction. A conveys warmth; C shows intellectual pride; D describes another character.`
      },
      {
        number: 11,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Quantitative',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Agronomists compared four soil amendments on drought-stressed barley plots, hypothesizing that amendments combining biochar with compost would preserve grain yield better under severe water deficit than either material applied alone.`,
        table: {
          title: 'Mean Barley Yield (kg/ha) Under Irrigated vs. Drought Conditions',
          headers: ['Soil Amendment', 'Irrigated Yield', 'Drought Yield', 'Percent Yield Retained'],
          rows: [
            ['Untreated Control', '5,200', '2,860', '55%'],
            ['Biochar Only', '5,350', '3,531', '66%'],
            ['Compost Only', '5,600', '3,808', '68%'],
            ['Biochar + Compost', '5,550', '4,496', '81%']
          ]
        },
        stem: `Which choice most effectively uses data from the table to support the agronomists' hypothesis?`,
        choices: [
          { label: 'A', html: 'Compost Only produced the highest irrigated yield of any treatment at 5,600 kg/ha.' },
          { label: 'B', html: 'Biochar + Compost retained 81% of its irrigated yield under drought, substantially outperforming Biochar Only (66%) and Compost Only (68%).' },
          { label: 'C', html: 'Every treated plot exceeded the Untreated Control\'s irrigated yield of 5,200 kg/ha.' },
          { label: 'D', html: 'Biochar Only and Compost Only both lost more than 1,500 kg/ha under drought, whereas Biochar + Compost lost 0 kg/ha.' }
        ],
        key: 'B',
        explanation: `Choice B accurately cites the drought retention figures (81% vs. 66% and 68%), directly confirming that the combined amendment outperformed either component alone. A ignores drought; C ignores the comparison among amendments; D falsifies the data (5,550 - 4,496 = 1,054 kg/ha lost).`
      },
      {
        number: 12,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Quantitative',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `A materials engineer tested whether adding ceramic nanoparticles to a polymer coating increases scratch resistance without sacrificing optical clarity. Acceptable coatings for optical lenses must maintain at least 90% light transmittance.`,
        table: {
          title: 'Polymer Coating Performance by Nanoparticle Concentration',
          headers: ['Concentration (% wt)', 'Scratch Resistance Index', 'Light Transmittance (%)'],
          rows: [
            ['0.0% (Base)', '42', '95.2%'],
            ['1.5%', '68', '93.8%'],
            ['3.0%', '84', '91.1%'],
            ['5.0%', '91', '84.6%']
          ]
        },
        stem: `Which choice most effectively uses data from the table to complete the engineer's conclusion?<br><br>Although scratch resistance continued to rise at 5.0% nanoparticle concentration, the 3.0% formulation represents the optimal upper limit for lens applications because ______`,
        choices: [
          { label: 'A', html: 'the 5.0% coating\'s light transmittance fell to 84.6%, below the 90% optical clarity threshold, whereas the 3.0% coating achieved an index of 84 while remaining at 91.1%.' },
          { label: 'B', html: 'the 3.0% coating exhibited higher light transmittance than both the 1.5% coating and the untreated base polymer.' },
          { label: 'C', html: 'increasing concentration from 1.5% to 3.0% yielded a smaller gain in scratch resistance than increasing from 3.0% to 5.0%.' },
          { label: 'D', html: 'the base polymer already met the 90% threshold with a scratch resistance index of 68.' }
        ],
        key: 'A',
        explanation: `At 5.0%, transmittance drops to 84.6% (failing the 90% requirement), while 3.0% doubles the base scratch resistance to 84 while staying above 90% (91.1%). B, C, and D all misread the table values.`
      },
      {
        number: 13,
        domain: 'Information and Ideas',
        skill: 'Inferences',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Glaciologists estimate ancient atmospheric carbon dioxide levels by analyzing microscopic air bubbles trapped in Antarctic ice cores. However, because snow compacts slowly into impermeable ice over hundreds of years, air continues to diffuse downward through porous upper layers long after the surrounding snow fell. Consequently, the air inside any given ice-core sample is systematically younger than the ice enclosing it, meaning that researchers reconstructing rapid climate shifts must ______`,
        stem: `Which choice most logically completes the text?`,
        choices: [
          { label: 'A', html: 'discard Antarctic ice cores in favor of tree-ring records whenever carbon dioxide concentrations fluctuate.' },
          { label: 'B', html: 'assume that atmospheric carbon dioxide always rose centuries before local temperatures changed.' },
          { label: 'C', html: 'account for the age offset between trapped gases and surrounding ice before determining whether temperature changes preceded or followed carbon dioxide shifts.' },
          { label: 'D', html: 'measure bubbles only near the surface where snow has not yet compacted into impermeable ice.' }
        ],
        key: 'C',
        explanation: `Because the trapped gas is younger than its enclosing ice (which records temperature proxies), establishing lead-lag timing during rapid shifts requires correcting for that gas-ice age offset. A and D are extreme/self-defeating; B assumes a fixed lead-lag direction without correction.`
      },
      {
        number: 14,
        domain: 'Information and Ideas',
        skill: 'Inferences',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Behavioral ecologists observed that wild scrub-jays who have previously pilfered food from other birds' caches will return alone to re-hide their own cached food if another jay watched them store it. By contrast, scrub-jays with no history of stealing food rarely re-cache their stores even when observed by an onlooker. These findings strongly suggest that a jay's protective re-caching behavior depends not merely on noticing an observer, but on ______`,
        stem: `Which choice most logically completes the text?`,
        choices: [
          { label: 'A', html: 'projecting its own past experience as a thief onto the potential intentions of another bird.' },
          { label: 'B', html: 'possessing a larger spatial memory capacity than jays that have never pilfered food.' },
          { label: 'C', html: 'foraging in habitats where food scarcity makes cache theft unavoidable.' },
          { label: 'D', html: 'learning directly from older flock members which hiding places are safest.' }
        ],
        key: 'A',
        explanation: `The crucial difference between the two groups is prior pilfering experience: only former thieves anticipate theft by an onlooker, pointing to experience-projection ("takes a thief to know a thief"). B, C, and D introduce unsupported factors.`
      },
      {
        number: 15,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        passage: `Although physicist Chien-Shiung Wu's 1956 cobalt-60 experiment decisively overturned the law of conservation of ______ her male theoretical colleagues, Tsung-Dao Lee and Chen-Ning Yang, received the 1957 Nobel Prize while Wu's experimental confirmation went unrecognized by the committee.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'parity; her' },
          { label: 'B', html: 'parity, her' },
          { label: 'C', html: 'parity. Her' },
          { label: 'D', html: 'parity—and her' }
        ],
        key: 'B',
        explanation: `The sentence opens with a dependent clause ("Although physicist Chien-Shiung Wu's ... conservation of parity"), which must be joined to the main independent clause ("her male theoretical colleagues... received") with a single comma. A and C isolate the dependent clause as a fragment; D adds a redundant coordinating conjunction after "Although."`
      },
      {
        number: 16,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Beneath the floorboards of the seventeenth-century merchant's house, concealed beneath layers of lime plaster and charred timber, ______ a sealed pewter box containing forty-two Dutch guilders and three coded shipping ledgers.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'were' },
          { label: 'B', html: 'have been' },
          { label: 'C', html: 'was' },
          { label: 'D', html: 'being' }
        ],
        key: 'C',
        explanation: `In this inverted sentence, the true subject follows the verb: "a sealed pewter box" (singular). Thus the singular past-tense verb "was" is required. Traps A and B agree with the preceding plural nouns ("floorboards," "layers") or following items inside the box.`
      },
      {
        number: 17,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `The observatory's latest infrared survey yielded an unexpected ______ of the twelve exoplanets previously classified as barren rock worlds, five exhibited spectral signatures consistent with thick water-vapor envelopes.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'finding: of' },
          { label: 'B', html: 'finding, of' },
          { label: 'C', html: 'finding of' },
          { label: 'D', html: 'finding; which of' }
        ],
        key: 'A',
        explanation: `A colon correctly introduces the independent clause that specifies the "unexpected finding." Choice B creates a comma splice; C fuses two independent clauses; D creates an ungrammatical fragment.`
      },
      {
        number: 18,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Having calibrated the interferometer for six consecutive weeks to isolate vibrations from nearby ocean ______ finally detected the faint gravitational wave ripple passing through the detector arms.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'surf, the instrument' },
          { label: 'B', html: 'surf, the research team' },
          { label: 'C', html: 'surf, it was the research team that' },
          { label: 'D', html: 'surf, detection was achieved when the team' }
        ],
        key: 'B',
        explanation: `The introductory participial modifier "Having calibrated the interferometer..." must immediately precede the agent who did the calibrating: "the research team." Choices A, C, and D all create dangling modifiers.`
      },
      {
        number: 19,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Botanist Agnes Arber—whose 1920 monograph <em>Water Plants</em> synthesized comparative anatomy with evolutionary ______ became the first female botanist elected as a Fellow of the Royal Society.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'history,' },
          { label: 'B', html: 'history;' },
          { label: 'C', html: 'history—' },
          { label: 'D', html: 'history' }
        ],
        key: 'C',
        explanation: `The nonessential parenthetical clause opens with an em dash ("Botanist Agnes Arber—whose...") and must therefore close with a matching em dash ("history—") before the main verb "became." Mixing a dash with a comma (A) or semicolon (B) breaks punctuation symmetry.`
      },
      {
        number: 20,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Because every specimen in the museum's newly cataloged amber collection preserves intact microinvertebrates from the mid-Cretaceous period, paleontologists regard the holdings as far more informative than ______ from contemporaneous sandstone beds.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'that' },
          { label: 'B', html: 'those' },
          { label: 'C', html: 'it is' },
          { label: 'D', html: 'what' }
        ],
        key: 'B',
        explanation: `The plural noun "holdings" (or fossils/specimens) requires the plural demonstrative pronoun "those" to complete a logical, parallel comparison ("the holdings ... than those from contemporaneous sandstone beds"). A ("that") is singular.`
      },
      {
        number: 21,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Biochemist Katalin Karik&oacute; persisted in modifying synthetic messenger RNA despite repeated grant ______ her breakthrough nucleoside substitution ultimately prevented unwanted immune reactions and enabled rapid vaccine development.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'rejections, however,' },
          { label: 'B', html: 'rejections; however,' },
          { label: 'C', html: 'rejections; indeed,' },
          { label: 'D', html: 'rejections, indeed,' }
        ],
        key: 'C',
        explanation: `Both clauses are independent, eliminating comma splices A and D. Between B and C, the second clause confirms and extends the positive outcome of her persistence rather than contradicting it, making "; indeed," both grammatically and logically sound.`
      },
      {
        number: 22,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        passage: `Proponents of vertical farming emphasize that indoor hydroponic towers use up to 95% less water than open-field agriculture and eliminate agricultural runoff. ______, the artificial lighting and climate control required to sustain staple grain crops indoors currently demand far more electricity per calorie than conventional sunlight-driven cultivation.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'By the same token' },
          { label: 'B', html: 'Even so' },
          { label: 'C', html: 'Accordingly' },
          { label: 'D', html: 'Specifically' }
        ],
        key: 'B',
        explanation: `The second sentence introduces a major energy-cost limitation that qualifies the water-efficiency advantages in sentence 1, requiring a concessive contrast transition ("Even so"). A signals similarity; C signals result; D signals elaboration.`
      },
      {
        number: 23,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `When restoring damaged frescoes, conservators avoid repainting missing sections in a way that mimics the original artist's exact brushwork, lest future viewers mistake modern repairs for historical pigment. ______, they often apply fine vertical hatching lines—a technique known as <em>tratteggio</em>—that blend smoothly from afar yet remain clearly distinguishable up close.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'Instead' },
          { label: 'B', html: 'Nevertheless' },
          { label: 'C', html: 'In addition' },
          { label: 'D', html: 'Similarly' }
        ],
        key: 'A',
        explanation: `Conservators reject one approach (exact imitation) and adopt an alternative method (tratteggio hatching) in its place—"Instead" precisely expresses this substitution. B implies doing something despite an obstacle; C and D signal addition/similarity.`
      },
      {
        number: 24,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Early twentieth-century architectural manuals treated concrete primarily as an economical structural fill to be concealed behind stone veneers. Sculptural modernists, however, began casting concrete in textured wooden molds so that the raw grain of the formwork remained visible on the finished facade. ______, a material once prized solely for utility became an expressive medium in its own right.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'Conversely' },
          { label: 'B', html: 'Granted' },
          { label: 'C', html: 'In this way' },
          { label: 'D', html: 'Meanwhile' }
        ],
        key: 'C',
        explanation: `The third sentence summarizes the transformation produced by the modernist technique described in sentence 2, calling for "In this way." A and B signal contrast/concession; D implies simultaneous unrelated action.`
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
          'In 2018, marine ecologist Sylvia Earle and colleagues surveyed deep hydrothermal vents along the Galápagos Rift.',
          'Unlike sunlit ecosystems driven by photosynthesis, vent communities rely on chemosynthetic bacteria that convert hydrogen sulfide into organic nutrients.',
          'Giant tube worms (<em>Riftia pachyptila</em>) lack both mouths and digestive tracts, hosting billions of these bacteria inside a specialized internal organ called a trophosome.',
          'Vent chimneys can collapse or cool within decades, forcing species to disperse larvae across vast stretches of barren seafloor.'
        ],
        stem: `The student wants to explain how giant tube worms obtain nourishment without a digestive system. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'Surveyed along the Galápagos Rift in 2018, giant tube worms inhabit hydrothermal vents that can cool or collapse within decades.' },
          { label: 'B', html: 'Because hydrothermal vents receive no sunlight, ecosystems along the Galápagos Rift cannot rely on photosynthesis and must instead disperse larvae across the seafloor.' },
          { label: 'C', html: 'Lacking mouths or digestive tracts, giant tube worms house chemosynthetic bacteria inside a specialized organ called a trophosome, where the microbes convert hydrogen sulfide into organic nutrients.' },
          { label: 'D', html: 'Giant tube worms are unusual among deep-sea species because their internal trophosome protects them from collapsing hydrothermal chimneys.' }
        ],
        key: 'C',
        explanation: `Choice C synthesizes the exact two notes that explain nourishment without digestion (no mouth/digestive tract + chemosynthetic bacteria in the trophosome converting hydrogen sulfide). A and B miss the goal; D invents a false fact.`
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
          'The Antikythera mechanism is an ancient Greek hand-powered bronze device recovered from a shipwreck in 1901.',
          'High-resolution X-ray tomography in 2006 revealed at least 30 interlocking bronze gears inside its corroded fragments.',
          'A pin-and-slot gear assembly modeled the Moon\'s irregular apparent speed across the sky caused by its elliptical orbit.',
          'Comparable gear-making precision did not reappear in Europe until mechanical astronomical clocks emerged in the fourteenth century.'
        ],
        stem: `The student wants to emphasize both the technical sophistication of the Antikythera mechanism and its historical anomaly. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'Recovered from a shipwreck in 1901, the ancient Greek Antikythera mechanism was examined with high-resolution X-ray tomography in 2006.' },
          { label: 'B', html: 'Using at least 30 bronze gears—including a pin-and-slot assembly that modeled the Moon\'s irregular orbital speed—the ancient Antikythera mechanism achieved a mechanical precision not seen again in Europe until the fourteenth century.' },
          { label: 'C', html: 'Fourteenth-century European astronomical clocks relied on the same bronze pin-and-slot gear design that ancient Greek artisans used in the Antikythera mechanism.' },
          { label: 'D', html: 'Because the Antikythera mechanism was heavily corroded when found in 1901, researchers required X-ray tomography to count its interlocking gears.' }
        ],
        key: 'B',
        explanation: `Only Choice B satisfies BOTH halves of the prompt: technical sophistication (30 gears + pin-and-slot lunar anomaly modeling) and historical anomaly (unmatched in Europe until the 14th century). A and D focus on discovery/imaging; C adds an unsupported claim about 14th-century clock designs.`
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
          'In 1969, economist William Nordhaus began modeling interactions between economic growth and global climate dynamics.',
          'His Dynamic Integrated Climate-Economy (DICE) model weighs the upfront costs of reducing carbon emissions against the projected long-term damages of warming.',
          'Critics argue that DICE\'s results are highly sensitive to its "discount rate"—the formula used to value future damages in today\'s dollars.',
          'A higher discount rate assigns less weight to distant climate harms, favoring slower near-term emission cuts.'
        ],
        stem: `The student wants to explain why a specific modeling assumption in Nordhaus's DICE framework has drawn criticism. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'Developed by William Nordhaus in 1969, the DICE model weighs the upfront costs of lowering emissions against projected long-term climate damages.' },
          { label: 'B', html: 'Critics contend that Nordhaus\'s DICE model is overly sensitive to its chosen discount rate, since a higher rate places less weight on distant climate harms and thus recommends slower near-term emission cuts.' },
          { label: 'C', html: 'William Nordhaus created the DICE model to prove that higher discount rates lower the upfront cost of reducing carbon emissions.' },
          { label: 'D', html: 'Although the DICE model integrates economic growth with climate dynamics, it ignores long-term warming damages altogether.' }
        ],
        key: 'B',
        explanation: `Choice B pinpoints the exact assumption (discount rate) and explains why it triggers criticism (higher rates downweight distant harms and favor slower near-term cuts). A omits the criticism; C and D distort the notes.`
      }
    ]
  },

  // =========================================================================
  // READING & WRITING — MODULE 2 (UPPER TIER • 760–800 BAND)
  // =========================================================================
  {
    id: 'rw-m2',
    section: 'Reading and Writing',
    sectionNumber: 1,
    moduleNumber: 2,
    tier: 'Upper Tier • 1550+ Band',
    title: 'Section 1, Module 2: Reading and Writing',
    shortTitle: 'R&W Module 2 (Upper)',
    durationSeconds: 32 * 60,
    totalQuestions: 27,
    scoredQuestions: 25,
    pretestQuestions: [3, 12],
    directions: `The questions in this section address a number of important reading and writing skills. Each question includes one or more passages, which may include a table or graph. Read each passage and question carefully, and then choose the best answer to the question based on the passage(s). All questions in this section are multiple-choice with four answer choices. Each question has a single best answer.`,
    questions: [
      {
        number: 1,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `While diplomatic historians once treated the 1648 Peace of Westphalia as a sudden rupture that birthed modern sovereign states overnight, archival revisions suggest the treaties merely ______ gradual jurisdictional shifts that European courts had been negotiating for generations.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'forestalled' },
          { label: 'B', html: 'ratified' },
          { label: 'C', html: 'confounded' },
          { label: 'D', html: 'fabricated' }
        ],
        key: 'B',
        explanation: `Contrasting with "a sudden rupture that birthed ... overnight," the treaties merely formalized/confirmed ("ratified") ongoing shifts already underway. A ("prevented"), C ("confused"), and D ("invented") contradict gradual continuity.`
      },
      {
        number: 2,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Because the committee's final policy brief was drafted to appease factions with sharply divergent budgetary priorities, its recommendations remain deliberately ______, permitting both fiscal conservatives and expansion advocates to claim vindication.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'trenchant' },
          { label: 'B', html: 'equivocal' },
          { label: 'C', html: 'peremptory' },
          { label: 'D', html: 'parsimonious' }
        ],
        key: 'B',
        explanation: `"Equivocal" means open to multiple interpretations / deliberately ambiguous, allowing opposing factions to read victory into the same text. Traps: A ("incisive/sharp"), C ("insisting on immediate obedience"), and D ("stingy") contradict dual-interpretation flexibility.`
      },
      {
        number: 3,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        passage: `In high-elevation alpine meadows, the competitive advantage conferred by deeper taproots is ______ during unusually wet summers, when shallow-rooted grasses can absorb abundant surface moisture without expending energy on deep subterranean growth.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'attenuated' },
          { label: 'B', html: 'entrenched' },
          { label: 'C', html: 'extrapolated' },
          { label: 'D', html: 'replicated' }
        ],
        key: 'A',
        explanation: `When surface water is abundant, shallow-rooted competitors thrive at lower energy cost, meaning the deep-taproot advantage is weakened/diminished ("attenuated"). B is the opposite; C and D don't fit ecological competition.`
      },
      {
        number: 4,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Though the novelist's notebooks reveal meticulous outlines drafted months before she wrote a single chapter, her finished essays cultivate an air of effortless improvisation that ______ the painstaking structural revision behind every paragraph.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'belies' },
          { label: 'B', html: 'exemplifies' },
          { label: 'C', html: 'augments' },
          { label: 'D', html: 'elucidates' }
        ],
        key: 'A',
        explanation: `"Belies" means to give a false impression of / disguise. An air of effortless improvisation conceals or contradicts the painstaking revision underneath. B, C, and D all express revealing or strengthening rather than disguising.`
      },
      {
        number: 5,
        domain: 'Craft and Structure',
        skill: 'Text Structure and Purpose',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Behavioral economists frequently cite the "sunk cost fallacy"—persisting in an unprofitable endeavor solely because resources have already been invested—as proof of irrational human decision-making. Yet organizational theorist Henrik Lind argues that in repeated public interactions, abandoning a project midstream can signal unreliability to future partners. What appears irrational when isolated to a single balance sheet may therefore serve as a rational investment in long-term reputational capital.`,
        stem: `Which choice best describes the overall structure of the text?`,
        choices: [
          { label: 'A', html: 'It introduces a standard interpretation of a behavioral pattern, then offers an alternative framework under which that behavior appears strategically coherent.' },
          { label: 'B', html: 'It summarizes empirical evidence disproving an economic fallacy, then outlines a policy for curbing public project failures.' },
          { label: 'C', html: 'It compares two competing definitions of reputational capital before concluding that neither explains human decision-making.' },
          { label: 'D', html: 'It traces how an economic concept migrated from laboratory experiments into public infrastructure planning.' }
        ],
        key: 'A',
        explanation: `Sentence 1 gives the standard irrationality framing of sunk-cost persistence; sentences 2–3 reframe it through Henrik Lind's reputational lens as strategically coherent over repeated interactions. B overclaims ("disproving" + policy); C and D invent content.`
      },
      {
        number: 6,
        domain: 'Craft and Structure',
        skill: 'Text Structure and Purpose',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        poem: [
          'We mapped the glacier\'s blue retreat in ink,',
          'And pinned its vanishing to numbered walls,',
          'As if a line well-drawn could bid it shrink',
          'More slowly than the summer thaw that falls.'
        ],
        stem: `Which choice best states the main purpose of the text?`,
        choices: [
          { label: 'A', html: 'To celebrate the accuracy of cartographic techniques used to monitor alpine ice' },
          { label: 'B', html: 'To reflect ironically on the gap between documenting environmental loss and halting it' },
          { label: 'C', html: 'To urge readers to replace archival maps with direct seasonal observation of glaciers' },
          { label: 'D', html: 'To contrast winter snow accumulation with rapid summer melting' }
        ],
        key: 'B',
        explanation: `"As if a line well-drawn could bid it shrink / More slowly" introduces sharp irony: meticulous mapping on gallery walls cannot slow physical melting. A misses the irony; C and D distort the imagery.`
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
            body: `Cognitive psychologists studying bilingualism have long proposed a "bilingual advantage," claiming that <span class="underlined-claim">constantly toggling between two linguistic systems trains general executive-control networks</span> and enhances attention switching even on non-verbal laboratory tasks.`
          },
          {
            label: 'Text 2',
            body: `Recent large-sample meta-analyses controlling for publication bias and socioeconomic status find that early reports of a general executive-control boost largely disappear when unpublished null results are included. Rather than remodeling domain-general attention, bilingual experience may yield narrower adaptations restricted primarily to language-monitoring contexts.`
          }
        ],
        stem: `Based on the texts, how would the author of Text 2 most likely respond to the underlined claim in Text 1?`,
        choices: [
          { label: 'A', html: 'By asserting that bilingual speakers perform worse than monolingual speakers on non-verbal attention tasks' },
          { label: 'B', html: 'By contending that the apparent broad executive-control benefit may be an artifact of publication bias and that any cognitive adaptation is likely more domain-specific' },
          { label: 'C', html: 'By agreeing that general attention networks are enhanced but attributing the effect solely to socioeconomic advantages' },
          { label: 'D', html: 'By arguing that non-verbal laboratory tasks are incapable of measuring language-monitoring abilities' }
        ],
        key: 'B',
        explanation: `Text 2 states that broad executive-control gains vanish once publication bias and null results are included, proposing instead narrower adaptations limited to language monitoring. A fabricates a deficit; C falsely claims agreement; D invents a measurement impossibility.`
      },
      {
        number: 8,
        domain: 'Information and Ideas',
        skill: 'Central Ideas and Details',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Architectural historians often attribute the extraordinary longevity of Roman marine concrete—which grows stronger rather than crumbling after millennia of seawater exposure—to volcanic ash from Pozzuoli. Recent microscopic analyses of intact breakwaters, however, show that seawater percolating through microscopic cracks dissolves residual quicklime clasts and recrystallizes rare aluminous tobermorite fibers, continuously self-healing fractures that would doom modern Portland cement.`,
        stem: `Which choice best states the main idea of the text?`,
        choices: [
          { label: 'A', html: 'Modern Portland cement would equal Roman marine concrete in durability if manufacturers added volcanic ash from Pozzuoli.' },
          { label: 'B', html: 'Microscopic analyses reveal that Roman marine concrete resists ocean decay through a seawater-triggered mineral recrystallization process that actively seals cracks.' },
          { label: 'C', html: 'Aluminous tobermorite fibers prevent seawater from ever penetrating the outer surface of Roman breakwaters.' },
          { label: 'D', html: 'Historians no longer believe volcanic ash played any role in the construction of ancient Roman ports.' }
        ],
        key: 'B',
        explanation: `Choice B accurately captures the self-healing mechanism revealed by microscopic analysis. A invents an industrial prescription; C reverses the mechanism (seawater percolates in to trigger recrystallization); D overstates ("no longer believe ... any role").`
      },
      {
        number: 9,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Textual',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Evolutionary biologists studying Trinidadian guppies hypothesize that bright orange coloration in males evolves through a trade-off: females prefer brighter males, but visual predators spot them more easily. Consequently, in upstream pools isolated above waterfalls where major predatory fish are absent, male guppy populations should gradually evolve brighter coloration than genetically related downstream populations exposed to intense predation.`,
        stem: `Which finding from a multi-generation transplant experiment would most directly support the biologists' hypothesis?`,
        choices: [
          { label: 'A', html: 'Dull-colored males transplanted from high-predation downstream pools into predator-free upstream pools produced descendants with significantly larger, brighter orange spots after twenty generations.' },
          { label: 'B', html: 'Predatory fish introduced into upstream pools consumed both brightly colored and dull-colored guppies at identical rates.' },
          { label: 'C', html: 'Female guppies in downstream pools showed no preference for bright orange coloration when observed in predator-free laboratory tanks.' },
          { label: 'D', html: 'Upstream pools contained higher concentrations of carotenoid-rich algae, which temporarily brightened transplanted males within a single week without affecting their offspring.' }
        ],
        key: 'A',
        explanation: `Transplanting dull downstream guppies into predator-free pools and observing heritable brightening over twenty generations directly confirms evolutionary selection driven by release from predation. B weakens the predation-visibility link; C weakens sexual selection; D describes non-heritable dietary plasticity rather than evolution.`
      },
      {
        number: 10,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Textual',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Economic historians have long argued that the sharp drop in European textile prices during the 1790s was primarily driven by mechanized spinning mills in northern England. Skeptics counter that much of the decline instead reflected falling maritime insurance rates and lower raw-cotton import tariffs following new trade agreements.`,
        stem: `Which finding, if true, would most directly weaken the skeptics' counterargument?`,
        choices: [
          { label: 'A', html: 'English spinning mills adopted steam engines faster than textile workshops in France or Prussia.' },
          { label: 'B', html: 'Raw-cotton prices fell by 30% in European ports that relied exclusively on hand-spinning workshops, yet finished cloth prices in those ports barely declined compared with regions adopting mechanized mills.' },
          { label: 'C', html: 'Maritime insurance rates fluctuated unpredictably during the late eighteenth century due to naval blockades.' },
          { label: 'D', html: 'Mechanized mills employed a larger share of urban workers by 1805 than they had in 1785.' }
        ],
        key: 'B',
        explanation: `If cheaper raw cotton in non-mechanized regions produced almost no drop in finished cloth prices, while mechanized regions saw steep declines, then raw-cotton import costs cannot explain the price drop—directly weakening the skeptics' alternative cause.`
      },
      {
        number: 11,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Quantitative',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `A conservation team evaluated three corridor designs connecting fragmented forest patches to determine which structure maximizes dispersal of interior-dwelling songbirds while minimizing intrusion by edge-adapted nest predators.`,
        table: {
          title: 'Annual Dispersal Success and Predator Intrusion by Corridor Design',
          headers: ['Corridor Design', 'Width (m)', 'Songbird Crossings / Yr', 'Predator Detections / Yr'],
          rows: [
            ['Narrow Hedgerow', '15', '18', '94'],
            ['Stepping-Stone Grooves', '30 (discontinuous)', '29', '61'],
            ['Wide Canopy Belt', '80', '74', '19']
          ]
        },
        stem: `Which choice most effectively uses data from the table to support the team's recommendation of the Wide Canopy Belt?`,
        choices: [
          { label: 'A', html: 'Compared with the Narrow Hedgerow, the Wide Canopy Belt supported more than four times as many songbird crossings (74 vs. 18) while cutting predator detections by nearly 80% (19 vs. 94).' },
          { label: 'B', html: 'The Stepping-Stone Grooves achieved the lowest predator detection count of all three corridor structures.' },
          { label: 'C', html: 'Doubling corridor width from 15 meters to 30 meters reduced songbird crossings while increasing predator detections.' },
          { label: 'D', html: 'The Wide Canopy Belt was the only design in which predator detections exceeded songbird crossings.' }
        ],
        key: 'A',
        explanation: `74 / 18 = 4.11 (more than 4× crossings) and (94 - 19) / 94 = 79.8% reduction in predator detections—both mathematically exact and directly addressing the team's dual goal. B, C, and D contradict the table.`
      },
      {
        number: 12,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Quantitative',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        passage: `A grid-storage analyst compared four utility-scale battery chemistries, arguing that while lithium-iron-phosphate (LFP) cells offer lower round-trip efficiency than nickel-manganese-cobalt (NMC) cells, LFP delivers substantially greater lifetime energy throughput per installed kilowatt-hour because of its far higher cycle life.`,
        table: {
          title: 'Utility-Scale Battery Chemistry Specifications',
          headers: ['Chemistry', 'Round-Trip Efficiency (%)', 'Cycle Life (Full Cycles)', 'Est. Capital Cost ($/kWh)'],
          rows: [
            ['NMC Lithium-Ion', '92%', '2,500', '$310'],
            ['LFP Lithium-Ion', '88%', '6,000', '$240'],
            ['Vanadium Flow', '74%', '12,000', '$420'],
            ['Sodium-Ion', '85%', '4,000', '$210']
          ]
        },
        stem: `Which choice most effectively uses data from the table to complete the analyst's comparison?`,
        choices: [
          { label: 'A', html: 'Although LFP\'s round-trip efficiency (88%) trails NMC\'s (92%) by four percentage points, LFP sustains 6,000 full cycles—more than double NMC\'s 2,500 cycles—at a lower capital cost.' },
          { label: 'B', html: 'LFP has both the highest round-trip efficiency and the highest cycle life of any chemistry listed in the table.' },
          { label: 'C', html: 'Vanadium Flow batteries have lower capital costs than LFP despite having half as many full cycles.' },
          { label: 'D', html: 'Sodium-Ion outperforms NMC in round-trip efficiency while matching Vanadium Flow in cycle life.' }
        ],
        key: 'A',
        explanation: `Choice A cites the exact values (88% vs 92%, 6,000 vs 2,500 cycles, $240 vs $310/kWh) and directly supports the analyst's specific LFP-vs-NMC claim. B, C, and D all falsify table entries.`
      },
      {
        number: 13,
        domain: 'Information and Ideas',
        skill: 'Inferences',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `In coastal kelp forests, sea otters keep herbivorous sea urchin populations in check. When otter populations collapsed along parts of the Aleutian archipelago, urchins grazed away the kelp canopy, leaving barren rocky reefs. Surprisingly, however, when researchers re-examined adjacent urchin barrens, they discovered that surviving urchins in those barrens had almost no edible gonads, making them nutritionally worthless to returning otters. Therefore, once an extensive urchin barren becomes entrenched, ______`,
        stem: `Which choice most logically completes the text?`,
        choices: [
          { label: 'A', html: 'kelp canopies can regrow rapidly without any reduction in urchin density.' },
          { label: 'B', html: 'simply reintroducing sea otters may fail to reverse the barren immediately because otters will preferentially forage elsewhere for energy-rich prey.' },
          { label: 'C', html: 'sea urchins will quickly die off from starvation, allowing otters to feed exclusively on kelp.' },
          { label: 'D', html: 'returning otters will consume starved urchins twice as rapidly as healthy urchins to compensate for their low caloric value.' }
        ],
        key: 'B',
        explanation: `Because starved barren urchins are "nutritionally worthless," returning otters have little foraging incentive to clear them—explaining why entrenched barrens resist quick reversal upon otter return. A and C contradict the premises; D flips optimal foraging logic.`
      },
      {
        number: 14,
        domain: 'Information and Ideas',
        skill: 'Inferences',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Linguists note that languages spoken across vast, densely interconnected trade networks tend to simplify irregular verb conjugations over centuries, whereas languages spoken in small, tightly knit communities often preserve intricate morphological irregularities. Experimental simulations suggest that adult second-language learners struggle to acquire arbitrary irregular forms and inadvertently regularize them when speaking to the next generation. Taken together, these observations indicate that the high morphological complexity observed in isolated communities is likely sustained because ______`,
        stem: `Which choice most logically completes the text?`,
        choices: [
          { label: 'A', html: 'children in isolated communities possess innate linguistic abilities absent in children raised in major trade hubs.' },
          { label: 'B', html: 'most speakers in such communities acquire the language exclusively in early childhood rather than as adult second-language learners.' },
          { label: 'C', html: 'isolated communities intentionally invent irregular conjugations to prevent outsiders from participating in trade.' },
          { label: 'D', html: 'trade networks prohibit the written documentation of irregular verb forms.' }
        ],
        key: 'B',
        explanation: `If adult second-language learners drive regularization in trade hubs, then isolated communities with few adult L2 learners transmit the language primarily through childhood acquisition—preserving morphological complexity. A, C, and D introduce unsupported claims.`
      },
      {
        number: 15,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `In 1925, Cecilia Payne-Gaposchkin demonstrated that stars consist overwhelmingly of hydrogen and ______ a conclusion initially dismissed by senior astronomers who assumed stellar compositions mirrored Earth's rocky crust.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'helium; a' },
          { label: 'B', html: 'helium, a' },
          { label: 'C', html: 'helium. A' },
          { label: 'D', html: 'helium: and a' }
        ],
        key: 'B',
        explanation: `"a conclusion initially dismissed by senior astronomers..." is a summative noun-phrase appositive (not an independent clause), so it must be attached to the preceding clause with a comma. A and C erroneously treat the appositive phrase as a standalone sentence.`
      },
      {
        number: 16,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Each of the five bronze astrolabes cataloged in the university's special collections—despite having been forged in different workshops across eleventh-century al-Andalus—______ interchangeable latitude plates calibrated for Mediterranean port cities.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'contain' },
          { label: 'B', html: 'contains' },
          { label: 'C', html: 'containing' },
          { label: 'D', html: 'have contained' }
        ],
        key: 'B',
        explanation: `The subject is the singular distributive pronoun "Each" (not "astrolabes" or "workshops"), requiring the singular finite verb "contains." A and D are plural; C creates a fragment.`
      },
      {
        number: 17,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `The symphony's third movement opens with a hushed solo ______ gradually, strings and brass layer in dissonant ostinatos until the entire orchestra erupts into a rhythmic climax.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'cello, then,' },
          { label: 'B', html: 'cello; then,' },
          { label: 'C', html: 'cello then' },
          { label: 'D', html: 'cello, and; then' }
        ],
        key: 'B',
        explanation: `Two complete independent clauses require a semicolon before the conjunctive/temporal transition "then," ("cello; then, gradually, strings..."). Choice A is a comma splice (since "then" is not a coordinating conjunction); C is a run-on; D misplaces the semicolon.`
      },
      {
        number: 18,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `By the time the coastal restoration crew finishes planting salt-marsh cordgrass along the southern levee next autumn, local hydrologists ______ tidal sediment levels across all fourteen monitoring stations for nearly a decade.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'will have been tracking' },
          { label: 'B', html: 'tracked' },
          { label: 'C', html: 'had tracked' },
          { label: 'D', html: 'are tracking' }
        ],
        key: 'A',
        explanation: `"By the time ... next autumn" establishes a future reference point paired with a duration ("for nearly a decade"), requiring the future perfect progressive tense: "will have been tracking."`
      },
      {
        number: 19,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Curators assembling the retrospective borrowed works from three European ______ in Paris, which lent four early charcoal studies; the Rijksmuseum in Amsterdam, which provided two maritime oils; and the Prado in Madrid.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'institutions, the Musée d\'Orsay' },
          { label: 'B', html: 'institutions: the Musée d\'Orsay' },
          { label: 'C', html: 'institutions; the Musée d\'Orsay' },
          { label: 'D', html: 'institutions the Musée d\'Orsay' }
        ],
        key: 'B',
        explanation: `A colon introduces the formal three-item complex list (whose items contain internal commas and are therefore separated by semicolons). A comma (A) or semicolon (C) cannot properly introduce an appositive list after "three European institutions."`
      },
      {
        number: 20,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Unlike the tightly scripted studio portraits of the 1930s, ______ candid street photographs captured pedestrians mid-stride under harsh midday shadows.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'Vivian Maier\'s' },
          { label: 'B', html: 'Vivian Maier took' },
          { label: 'C', html: 'the camera of Vivian Maier produced' },
          { label: 'D', html: 'it was Vivian Maier whose' }
        ],
        key: 'A',
        explanation: `An illogical-comparison trap: "Unlike the tightly scripted studio portraits..." must compare portraits directly to photographs ("Vivian Maier's candid street photographs"), not to a person (B), a camera (C), or a dummy pronoun (D).`
      },
      {
        number: 21,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Whether the newly sequenced mitochondrial ______ remains uncertain until independent laboratories replicate the extraction under sterile conditions.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'genome belongs to an extinct hominin lineage, or reflects modern contamination,' },
          { label: 'B', html: 'genome belongs to an extinct hominin lineage or reflects modern contamination' },
          { label: 'C', html: 'genome, belongs to an extinct hominin lineage or reflects modern contamination,' },
          { label: 'D', html: 'genome belongs to an extinct hominin lineage; or reflects modern contamination' }
        ],
        key: 'B',
        explanation: `The entire noun clause ("Whether the newly sequenced mitochondrial genome belongs to an extinct hominin lineage or reflects modern contamination") acts as the subject of the main verb "remains." No comma or semicolon may separate a subject clause from its verb or split a compound verb phrase ("belongs ... or reflects").`
      },
      {
        number: 22,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `High-altitude Andean farmers cultivate hundreds of genetically distinct potato landraces across steep microclimates rather than planting a single high-yielding commercial variety. ______, when unexpected frost or blight devastates one cultivar, other varieties in the same terrace system still produce a reliable harvest.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'Consequently' },
          { label: 'B', html: 'Even so' },
          { label: 'C', html: 'Conversely' },
          { label: 'D', html: 'Granted' }
        ],
        key: 'A',
        explanation: `Harvest stability during frost or blight is the direct result of planting diverse landraces across microclimates, requiring "Consequently." B, C, and D all signal contrast or concession.`
      },
      {
        number: 23,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Machine-learning models trained on historical hospital billing codes often predict patient risk with high apparent accuracy on retrospective benchmarks. ______, because billing records reflect disparities in healthcare access rather than underlying illness alone, those same models can systematically underestimate clinical need in underserved neighborhoods.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'Likewise' },
          { label: 'B', html: 'Still' },
          { label: 'C', html: 'Fittingly' },
          { label: 'D', html: 'Thereby' }
        ],
        key: 'B',
        explanation: `Sentence 2 undercuts the apparent benchmark success in sentence 1 by exposing systemic bias in billing codes, calling for the concise contrast transition "Still." A signals similarity; C signals appropriateness; D signals result.`
      },
      {
        number: 24,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `For centuries, European astronomers relied on brass quadrants whose metal arms expanded slightly in daytime heat, introducing tiny angular errors into star catalogs. ______, nineteenth-century horologists struggled with brass clock pendulums that lengthened in warm rooms and caused precision timepieces to run slow.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'In contrast' },
          { label: 'B', html: 'By the same token' },
          { label: 'C', html: 'As a consequence' },
          { label: 'D', html: 'Rather' }
        ],
        key: 'B',
        explanation: `Both astronomers and horologists faced the exact same thermal-expansion problem in brass precision instruments, requiring a parallel/similarity transition ("By the same token"). A and D signal contrast; C falsely implies astronomers' errors caused horologists' pendulum issue.`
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
          'In the 1970s, ecologist Robert Paine removed predatory purple sea stars (<em>Pisaster ochraceus</em>) from intertidal rock plots in Washington State.',
          'Without sea stars, California mussels rapidly monopolized rock surfaces, crowding out barnacles, limpets, and algae.',
          'Species richness in the sea-star removal plots fell from 15 species to a single dominant species within a year.',
          'Paine coined the term "keystone species" to describe organisms whose ecological impact far exceeds their modest biomass.'
        ],
        stem: `The student wants to illustrate the concept of a keystone species using the concrete outcome of Paine's experiment. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'Ecologist Robert Paine coined the term "keystone species" in the 1970s to describe organisms whose ecological impact is disproportionate to their biomass.' },
          { label: 'B', html: 'Demonstrating how a keystone species exercises outsized ecological influence, Robert Paine\'s removal of predatory purple sea stars allowed mussels to overrun intertidal plots and collapsed local diversity from 15 species to 1.' },
          { label: 'C', html: 'When Robert Paine studied intertidal rock plots in Washington State, he discovered that California mussels compete with barnacles, limpets, and algae for space.' },
          { label: 'D', html: 'Because California mussels have greater biomass than purple sea stars, Paine classified mussels as the primary keystone species of Washington\'s intertidal zone.' }
        ],
        key: 'B',
        explanation: `Choice B connects the concept ("keystone species ... outsized ecological influence") directly to the concrete experimental outcome (removal of sea stars → mussel takeover → diversity collapse from 15 species to 1). A omits the outcome; C omits the concept; D reverses the facts.`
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
          'Traditional Japanese <em>kintsugi</em> repairs broken ceramic vessels with lacquer dusted in powdered gold.',
          'Unlike Western museum conservation, which typically attempts to render repairs invisible, <em>kintsugi</em> intentionally highlights fracture lines.',
          'The craft reflects the aesthetic philosophy of <em>wabi-sabi</em>, which finds value in impermanence and visible history.',
          'Artisans use natural urushi lacquer harvested from the sap of the <em>Toxicodendron vernicifluum</em> tree.'
        ],
        stem: `The student wants to contrast <em>kintsugi</em>'s aesthetic approach with conventional Western conservation practices. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'Using natural urushi lacquer dusted with gold, <em>kintsugi</em> artisans repair broken ceramics in accordance with the philosophy of <em>wabi-sabi</em>.' },
          { label: 'B', html: 'Whereas conventional Western museum conservation seeks to conceal repairs, Japanese <em>kintsugi</em> accentuates fracture lines with gold-dusted lacquer to honor a vessel\'s visible history.' },
          { label: 'C', html: 'Both Western museum conservators and Japanese <em>kintsugi</em> artisans repair damaged ceramics, though <em>kintsugi</em> relies on tree sap rather than synthetic glue.' },
          { label: 'D', html: 'The philosophy of <em>wabi-sabi</em> teaches that broken ceramics are more valuable than intact vessels because gold lacquer strengthens fragile clay.' }
        ],
        key: 'B',
        explanation: `Choice B directly executes the contrast between concealing repairs (Western conservation) and accentuating fractures with gold lacquer (kintsugi) grounded in visible history. A omits Western conservation; C invents "synthetic glue"; D distorts the notes.`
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
          'Astronomers use two main techniques to detect exoplanets: the transit method and the radial-velocity method.',
          'The transit method measures tiny periodic dips in starlight when a planet passes directly across its host star, revealing the planet\'s radius.',
          'The radial-velocity method tracks subtle Doppler shifts in the star\'s spectrum caused by gravitational tugs, revealing the planet\'s minimum mass.',
          'Combining measurements from both methods allows researchers to compute a planet\'s bulk density and infer whether it is rocky or gaseous.'
        ],
        stem: `The student wants to explain why combining the transit and radial-velocity methods yields insights that neither technique can supply alone. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'The transit method measures periodic dips in starlight, while the radial-velocity method detects subtle Doppler shifts in a star\'s spectrum.' },
          { label: 'B', html: 'Because the transit method determines an exoplanet\'s radius and the radial-velocity method estimates its mass, pairing the two enables astronomers to calculate bulk density and distinguish rocky worlds from gas giants.' },
          { label: 'C', html: 'Astronomers prefer the radial-velocity method over the transit method because measuring gravitational tugs reveals whether a planet is rocky or gaseous.' },
          { label: 'D', html: 'Both the transit and radial-velocity methods observe host stars rather than imaging exoplanets directly, making them the two primary tools of exoplanet discovery.' }
        ],
        key: 'B',
        explanation: `Choice B links each method's distinct output (radius vs. mass) directly to the emergent joint insight (bulk density → rocky vs. gaseous). A contrasts mechanics without explaining the combined insight; C misattributes density inference to one method; D ignores the synthesis goal.`
      }
    ]
  }
];

const MATH_MODULES = [
  // =========================================================================
  // MATH — MODULE 1 (HARD BASELINE → UPPER BAND)
  // =========================================================================
  {
    id: 'math-m1',
    section: 'Math',
    sectionNumber: 2,
    moduleNumber: 1,
    tier: 'Hard Tier • Module 1',
    title: 'Section 2, Module 1: Math',
    shortTitle: 'Math Module 1',
    durationSeconds: 35 * 60,
    totalQuestions: 22,
    scoredQuestions: 20,
    pretestQuestions: [19, 21],
    directions: `The questions in this section address a number of important math skills. Use of a calculator is permitted for all questions. Unless otherwise indicated: all variables and expressions represent real numbers; figures provided are drawn to scale; all figures lie in a plane; the domain of a given function f is the set of all real numbers x for which f(x) is a real number. For multiple-choice questions, solve each problem and choose the correct answer. For student-produced response questions, solve each problem and enter your answer in the field provided.`,
    questions: [
      {
        number: 1,
        domain: 'Algebra',
        skill: 'Systems with No Solution',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        stem: `In the system of equations below, <span class="math"><i>k</i></span> is a constant:<br><div style="margin:10px 0 10px 18px;"><span class="math"><span class="frac"><span class="num">3</span><span class="den">4</span></span><i>x</i> &minus; <span class="frac"><span class="num">2</span><span class="den">5</span></span><i>y</i> = 7</span><br><span class="math"><i>kx</i> &minus; 8<i>y</i> = 21</span></div>If the system has no solution, what is the value of <span class="math"><i>k</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">15</span>' },
          { label: 'B', html: '<span class="math">12</span>' },
          { label: 'C', html: '<span class="math">&minus;15</span>' },
          { label: 'D', html: '<span class="math">6</span>' }
        ],
        key: 'A',
        explanation: `Multiply the first equation by 20 to match the y-coefficient (&minus;8): 15x &minus; 8y = 140. For no solution (parallel lines), the x-coefficients must match while the constants differ (140 ≠ 21), so k = 15.`
      },
      {
        number: 2,
        domain: 'Advanced Math',
        skill: 'Equivalent Polynomial Forms',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        stem: `If <span class="math">(3<i>x</i> &minus; 2)(<i>ax</i> + <i>b</i>) = 12<i>x</i><sup>2</sup> + <i>cx</i> &minus; 10</span> for all values of <span class="math"><i>x</i></span>, where <span class="math"><i>a</i></span>, <span class="math"><i>b</i></span>, and <span class="math"><i>c</i></span> are constants, what is the value of <span class="math"><i>a</i> + <i>b</i> + <i>c</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">7</span>' },
          { label: 'B', html: '<span class="math">9</span>' },
          { label: 'C', html: '<span class="math">16</span>' },
          { label: 'D', html: '<span class="math">21</span>' }
        ],
        key: 'C',
        explanation: `Matching leading and constant terms gives 3a = 12 → a = 4 and &minus;2b = &minus;10 → b = 5. Expanding gives c = 3b &minus; 2a = 15 &minus; 8 = 7. Therefore a + b + c = 4 + 5 + 7 = 16.`
      },
      {
        number: 3,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Successive Percentage Changes',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        stem: `A jacket's original price was reduced by 20% for a clearance sale, and then an additional 15% discount was applied at checkout to the reduced price. If the final price was $102, what was the original price of the jacket?`,
        choices: [
          { label: 'A', html: '$137.70' },
          { label: 'B', html: '$145.00' },
          { label: 'C', html: '$150.00' },
          { label: 'D', html: '$156.92' }
        ],
        key: 'C',
        explanation: `Successive discounts multiply: 0.80 × 0.85 × P = 0.68P = 102, so P = 102 / 0.68 = $150.00. Trap D erroneously adds percentages (35% off → dividing by 0.65).`
      },
      {
        number: 4,
        domain: 'Geometry and Trigonometry',
        skill: 'Right Triangle Trigonometry',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In right triangle <span class="math"><i>ABC</i></span>, angle <span class="math"><i>C</i></span> is <span class="math">90&deg;</span> and <span class="math">sin <i>A</i> = <span class="frac"><span class="num">5</span><span class="den">13</span></span></span>. If <span class="math"><i>AC</i> = 36</span>, what is the perimeter of triangle <span class="math"><i>ABC</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">30</span>' },
          { label: 'B', html: '<span class="math">60</span>' },
          { label: 'C', html: '<span class="math">75</span>' },
          { label: 'D', html: '<span class="math">90</span>' }
        ],
        key: 'D',
        explanation: `Since sin A = BC / AB = 5/13, triangle ABC is similar to a 5-12-13 right triangle with adjacent leg AC corresponding to 12. Because AC = 36 = 3 × 12, the sides are 15, 36, and 39, giving a perimeter of 15 + 36 + 39 = 90.`
      },
      {
        number: 5,
        domain: 'Algebra',
        skill: 'Perpendicular Lines',
        difficulty: 'Medium/Hard',
        type: 'spr',
        pretest: false,
        stem: `In the <span class="math"><i>xy</i></span>-plane, line <span class="math"><i>m</i></span> is defined by <span class="math">3<i>x</i> + 5<i>y</i> = 20</span>. Line <span class="math"><i>n</i></span> is perpendicular to line <span class="math"><i>m</i></span> and passes through the point <span class="math">(6, 4)</span>. If the <span class="math"><i>y</i></span>-intercept of line <span class="math"><i>n</i></span> is <span class="math">(0, <i>b</i>)</span>, what is the value of <span class="math"><i>b</i></span>?`,
        key: '-6',
        acceptedAnswers: ['-6'],
        explanation: `Line m has slope &minus;3/5, so perpendicular line n has slope 5/3. Using y = (5/3)x + b with (6, 4): 4 = (5/3)(6) + b = 10 + b, so b = &minus;6.`
      },
      {
        number: 6,
        domain: 'Advanced Math',
        skill: 'Rational Exponents and Radicals',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `For <span class="math"><i>x</i> &gt; 0</span>, which of the following is equivalent to <span class="math"><span class="frac"><span class="num"><sup>3</sup><span class="rad"><span class="rad-inner"><i>x</i><sup>5</sup></span></span> &middot; <i>x</i><sup>&minus;1/2</sup></span><span class="den"><span class="rad"><span class="rad-inner"><i>x</i></span></span></span></span></span>?`,
        choices: [
          { label: 'A', html: '<span class="math"><sup>3</sup><span class="rad"><span class="rad-inner"><i>x</i><sup>2</sup></span></span></span>' },
          { label: 'B', html: '<span class="math"><sup>6</sup><span class="rad"><span class="rad-inner"><i>x</i><sup>5</sup></span></span></span>' },
          { label: 'C', html: '<span class="math"><sup>3</sup><span class="rad"><span class="rad-inner"><i>x</i><sup>4</sup></span></span></span>' },
          { label: 'D', html: '<span class="math"><span class="rad"><span class="rad-inner"><i>x</i><sup>3</sup></span></span></span>' }
        ],
        key: 'A',
        explanation: `Convert to fractional exponents: x^(5/3) · x^(&minus;1/2) / x^(1/2) = x^(5/3 &minus; 1/2 &minus; 1/2) = x^(5/3 &minus; 1) = x^(2/3) = ∛(x²).`
      },
      {
        number: 7,
        domain: 'Algebra',
        skill: 'Absolute Value Equations',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `What is the sum of all solutions to the equation <span class="math">2|3<i>x</i> &minus; 7| + 5 = 23</span>?`,
        choices: [
          { label: 'A', html: '<span class="math"><span class="frac"><span class="num">7</span><span class="den">3</span></span></span>' },
          { label: 'B', html: '<span class="math"><span class="frac"><span class="num">14</span><span class="den">3</span></span></span>' },
          { label: 'C', html: '<span class="math">6</span>' },
          { label: 'D', html: '<span class="math"><span class="frac"><span class="num">16</span><span class="den">3</span></span></span>' }
        ],
        key: 'B',
        explanation: `Isolate the absolute value: |3x &minus; 7| = 9, giving 3x &minus; 7 = 9 (x = 16/3) or 3x &minus; 7 = &minus;9 (x = &minus;2/3). The sum of the solutions is 16/3 + (&minus;2/3) = 14/3.`
      },
      {
        number: 8,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Weighted Averages',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `Section A of a chemistry course has 18 students with a mean exam score of 84. Section B has 12 students. When both sections are combined, the overall mean exam score of all 30 students is 80. What is the mean exam score of Section B?`,
        choices: [
          { label: 'A', html: '<span class="math">72</span>' },
          { label: 'B', html: '<span class="math">74</span>' },
          { label: 'C', html: '<span class="math">76</span>' },
          { label: 'D', html: '<span class="math">78</span>' }
        ],
        key: 'B',
        explanation: `Combined total = 30 × 80 = 2,400. Section A total = 18 × 84 = 1,512. Section B total = 2,400 &minus; 1,512 = 888, so Section B's mean is 888 / 12 = 74. Trap C averages 84 and 76 equally without weighting class sizes.`
      },
      {
        number: 9,
        domain: 'Algebra',
        skill: 'Linear Combinations of Systems',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `If <span class="math">(<i>x</i>, <i>y</i>)</span> is the solution to the system of equations <span class="math">4<i>x</i> &minus; 3<i>y</i> = 17</span> and <span class="math">2<i>x</i> + 5<i>y</i> = &minus;11</span>, what is the value of <span class="math"><i>x</i> &minus; 4<i>y</i></span>?`,
        key: '14',
        acceptedAnswers: ['14'],
        explanation: `Subtract the second equation from the first: (4x &minus; 3y) &minus; (2x + 5y) = 17 &minus; (&minus;11) → 2x &minus; 8y = 28. Dividing by 2 immediately gives x &minus; 4y = 14 (explicit solution: x = 2, y = &minus;3).`
      },
      {
        number: 10,
        domain: 'Advanced Math',
        skill: 'Transformations of Quadratic Functions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In the <span class="math"><i>xy</i></span>-plane, the graph of the quadratic function <span class="math"><i>y</i> = <i>f</i>(<i>x</i>)</span> has its vertex at <span class="math">(4, &minus;7)</span> and passes through the point <span class="math">(2, 5)</span>. If <span class="math"><i>g</i>(<i>x</i>) = <i>f</i>(<i>x</i> + 3) + 2</span>, what is the <span class="math"><i>y</i></span>-intercept of the graph of <span class="math"><i>y</i> = <i>g</i>(<i>x</i>)</span>?`,
        choices: [
          { label: 'A', html: '<span class="math">(0, &minus;5)</span>' },
          { label: 'B', html: '<span class="math">(0, &minus;2)</span>' },
          { label: 'C', html: '<span class="math">(0, 1)</span>' },
          { label: 'D', html: '<span class="math">(0, 5)</span>' }
        ],
        key: 'B',
        explanation: `Write f(x) = a(x &minus; 4)² &minus; 7. Plugging (2, 5) gives 5 = 4a &minus; 7 → a = 3. The y-intercept of g is g(0) = f(3) + 2 = 3(3 &minus; 4)² &minus; 7 + 2 = 3 &minus; 5 = &minus;2, so (0, &minus;2).`
      },
      {
        number: 11,
        domain: 'Geometry and Trigonometry',
        skill: 'Completing the Square for Circles',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In the <span class="math"><i>xy</i></span>-plane, the graph of <span class="math"><i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + 8<i>x</i> &minus; 10<i>y</i> = 8</span> is a circle. What is the area of this circle?`,
        choices: [
          { label: 'A', html: '<span class="math">7&pi;</span>' },
          { label: 'B', html: '<span class="math">14&pi;</span>' },
          { label: 'C', html: '<span class="math">49&pi;</span>' },
          { label: 'D', html: '<span class="math">64&pi;</span>' }
        ],
        key: 'C',
        explanation: `Complete the square: (x² + 8x + 16) + (y² &minus; 10y + 25) = 8 + 16 + 25 = 49 → (x + 4)² + (y &minus; 5)² = 49. Thus r² = 49 and Area = πr² = 49π.`
      },
      {
        number: 12,
        domain: 'Algebra',
        skill: 'Systems of Linear Inequalities',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `A bakery sells scones for $3 each and muffins for $4 each. On a given morning, the bakery must bake at least 40 total pastries while keeping total revenue from these pastries at most $145. What is the maximum number of muffins the bakery can bake?`,
        choices: [
          { label: 'A', html: '<span class="math">15</span>' },
          { label: 'B', html: '<span class="math">20</span>' },
          { label: 'C', html: '<span class="math">25</span>' },
          { label: 'D', html: '<span class="math">36</span>' }
        ],
        key: 'C',
        explanation: `Let s = scones and m = muffins. We need s + m ≥ 40 (so s ≥ 40 &minus; m) and 3s + 4m ≤ 145. Substituting the lower bound for s: 3(40 &minus; m) + 4m ≤ 145 → 120 + m ≤ 145 → m ≤ 25.`
      },
      {
        number: 13,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Effect of Outliers on Center and Spread',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `Dataset <span class="math"><i>P</i></span> consists of 9 values: <span class="math">{12, 14, 15, 16, 17, 18, 19, 21, 58}</span>. Dataset <span class="math"><i>Q</i></span> is formed by removing <span class="math">58</span> from Dataset <span class="math"><i>P</i></span>. Which statement accurately compares Dataset <span class="math"><i>Q</i></span> to Dataset <span class="math"><i>P</i></span>?`,
        choices: [
          { label: 'A', html: 'Both the mean and the standard deviation decrease, while the median remains unchanged.' },
          { label: 'B', html: 'The mean, median, and standard deviation all decrease, with the mean decreasing by more than the median.' },
          { label: 'C', html: 'The mean decreases, but the standard deviation increases because fewer data values remain.' },
          { label: 'D', html: 'Both the mean and the median decrease by the same amount.' }
        ],
        key: 'B',
        explanation: `Removing the extreme high outlier 58 drops the mean sharply from 190/9 (≈ 21.11) to 132/8 (16.5)—a drop of 4.61—while nudging the median from 17 to 16.5 (a drop of 0.5), and dramatically reducing standard deviation.`
      },
      {
        number: 14,
        domain: 'Advanced Math',
        skill: 'Equivalent Rational Expressions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `If <span class="math"><span class="frac"><span class="num">2<i>x</i> + <i>k</i></span><span class="den"><i>x</i> &minus; 3</span></span> + <span class="frac"><span class="num">5</span><span class="den"><i>x</i> + 2</span></span> = <span class="frac"><span class="num">2<i>x</i><sup>2</sup> + 12<i>x</i> &minus; 9</span><span class="den">(<i>x</i> &minus; 3)(<i>x</i> + 2)</span></span></span> for all <span class="math"><i>x</i> &ne; 3, &minus;2</span>, what is the value of the constant <span class="math"><i>k</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;3</span>' },
          { label: 'B', html: '<span class="math">3</span>' },
          { label: 'C', html: '<span class="math">7</span>' },
          { label: 'D', html: '<span class="math">9</span>' }
        ],
        key: 'B',
        explanation: `Combine over the common denominator: (2x + k)(x + 2) + 5(x &minus; 3) = 2x² + (k + 9)x + (2k &minus; 15). Matching to 2x² + 12x &minus; 9 gives k + 9 = 12 and 2k &minus; 15 = &minus;9, both satisfied by k = 3.`
      },
      {
        number: 15,
        domain: 'Algebra',
        skill: 'Linear Mixture Models',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `A chemist mixes <span class="math"><i>x</i></span> liters of a 20% saline solution with 15 liters of a 50% saline solution to produce a 32% saline solution. What is the value of <span class="math"><i>x</i></span>?`,
        key: '22.5',
        acceptedAnswers: ['22.5', '45/2'],
        explanation: `Equate total salt: 0.20x + 0.50(15) = 0.32(x + 15) → 0.20x + 7.5 = 0.32x + 4.8 → 2.7 = 0.12x → x = 22.5 (or 45/2).`
      },
      {
        number: 16,
        domain: 'Advanced Math',
        skill: 'Discriminant Inequalities',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `What is the greatest integer value of <span class="math"><i>c</i></span> for which the equation <span class="math">2<i>x</i><sup>2</sup> &minus; 7<i>x</i> + <i>c</i> = 0</span> has two distinct real solutions?`,
        choices: [
          { label: 'A', html: '<span class="math">5</span>' },
          { label: 'B', html: '<span class="math">6</span>' },
          { label: 'C', html: '<span class="math">7</span>' },
          { label: 'D', html: '<span class="math">12</span>' }
        ],
        key: 'B',
        explanation: `Two distinct real solutions require discriminant b² &minus; 4ac > 0: (&minus;7)² &minus; 4(2)(c) > 0 → 49 &minus; 8c > 0 → c < 6.125. The greatest integer satisfying this is 6.`
      },
      {
        number: 17,
        domain: 'Geometry and Trigonometry',
        skill: 'Similar Triangles and Area Ratios',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In triangle <span class="math"><i>PQR</i></span>, point <span class="math"><i>S</i></span> lies on side <span class="math"><i>PQ</i></span> and point <span class="math"><i>T</i></span> lies on side <span class="math"><i>PR</i></span> such that segment <span class="math"><i>ST</i></span> is parallel to side <span class="math"><i>QR</i></span>. If <span class="math"><i>PS</i> = 6</span>, <span class="math"><i>SQ</i> = 9</span>, and the area of triangle <span class="math"><i>PST</i></span> is <span class="math">20</span>, what is the area of trapezoid <span class="math"><i>STQR</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">30</span>' },
          { label: 'B', html: '<span class="math">45</span>' },
          { label: 'C', html: '<span class="math">105</span>' },
          { label: 'D', html: '<span class="math">125</span>' }
        ],
        key: 'C',
        explanation: `Triangles PST and PQR are similar with linear scale factor PS / PQ = 6 / (6 + 9) = 2/5. Thus Area(PST) / Area(PQR) = (2/5)² = 4/25, so Area(PQR) = 20 × (25/4) = 125. Subtracting triangle PST gives trapezoid STQR = 125 &minus; 20 = 105.`
      },
      {
        number: 18,
        domain: 'Advanced Math',
        skill: 'Interpreting Exponential Decay Models',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The mass <span class="math"><i>M</i>(<i>t</i>)</span>, in milligrams, of a chemical compound remaining after <span class="math"><i>t</i></span> years is modeled by <span class="math"><i>M</i>(<i>t</i>) = 400(0.81)<sup><i>t</i>/6</sup></span>. According to this model, by what percent does the mass decrease every <span class="math">3</span> years?`,
        choices: [
          { label: 'A', html: '9.5%' },
          { label: 'B', html: '10%' },
          { label: 'C', html: '19%' },
          { label: 'D', html: '38%' }
        ],
        key: 'B',
        explanation: `Rewrite using 0.81 = 0.9²: M(t) = 400(0.9²)^(t/6) = 400(0.9)^(t/3). Every 3 years, the mass is multiplied by 0.90, representing a 10% decrease. Trap A linearly halves 19% to 9.5%.`
      },
      {
        number: 19,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Sample Size and Margin of Error',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        stem: `Two independent polls surveyed random samples of registered voters in the same state regarding a ballot initiative. Poll A surveyed 400 voters and reported 54% support with a margin of error of 4.9%. Poll B surveyed 1,600 voters using the same methodology and confidence level and reported 53% support. Which statement best describes Poll B's margin of error?`,
        choices: [
          { label: 'A', html: 'It is approximately one-fourth of Poll A\'s margin of error, or about 1.2%.' },
          { label: 'B', html: 'It is approximately half of Poll A\'s margin of error, or about 2.5%.' },
          { label: 'C', html: 'It is identical to Poll A\'s margin of error because both polls sampled voters from the same state.' },
          { label: 'D', html: 'It is approximately twice Poll A\'s margin of error because the larger sample introduces greater response variability.' }
        ],
        key: 'B',
        explanation: `Margin of error scales inversely with the square root of sample size (1/√n). Quadrupling sample size from 400 to 1,600 divides the margin of error by √4 = 2, reducing 4.9% to approximately 2.45% (≈ 2.5%).`
      },
      {
        number: 20,
        domain: 'Advanced Math',
        skill: 'Radical Equations and Extraneous Roots',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `If <span class="math"><span class="rad"><span class="rad-inner">3<i>x</i> + 10</span></span> = <i>x</i> + 2</span>, what is the value of <span class="math"><i>x</i></span>?`,
        key: '2',
        acceptedAnswers: ['2'],
        explanation: `Square both sides: 3x + 10 = x² + 4x + 4 → x² + x &minus; 6 = 0 → (x + 3)(x &minus; 2) = 0, giving x = 2 or x = &minus;3. Checking x = &minus;3 yields √1 = &minus;1 (extraneous). Checking x = 2 yields √16 = 4 (valid). Thus x = 2.`
      },
      {
        number: 21,
        domain: 'Geometry and Trigonometry',
        skill: 'Inscribed Angles and Arc Length',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        stem: `Points <span class="math"><i>A</i></span>, <span class="math"><i>B</i></span>, and <span class="math"><i>C</i></span> lie on a circle with center <span class="math"><i>O</i></span> and radius <span class="math">12</span>. If the measure of inscribed angle <span class="math">&ang;<i>ACB</i></span> is <span class="math">37.5&deg;</span>, what is the length of minor arc <span class="math"><i>AB</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">2.5&pi;</span>' },
          { label: 'B', html: '<span class="math">5&pi;</span>' },
          { label: 'C', html: '<span class="math">7.5&pi;</span>' },
          { label: 'D', html: '<span class="math">10&pi;</span>' }
        ],
        key: 'B',
        explanation: `The central angle ∠AOB is twice the inscribed angle ∠ACB: 2 × 37.5° = 75°. Minor arc length = (75 / 360) × 2π(12) = (5/24) × 24π = 5π. Trap A forgets to double the inscribed angle.`
      },
      {
        number: 22,
        domain: 'Algebra',
        skill: 'Function Composition',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `The function <span class="math"><i>f</i></span> is defined by <span class="math"><i>f</i>(<i>x</i>) = 3<i>x</i> &minus; 5</span>. If <span class="math"><i>f</i>(<i>f</i>(<i>k</i>)) = 4<i>k</i> + 1</span>, what is the value of <span class="math"><i>k</i></span>?`,
        key: '4.2',
        acceptedAnswers: ['4.2', '21/5'],
        explanation: `Compose f with itself: f(f(k)) = 3(3k &minus; 5) &minus; 5 = 9k &minus; 20. Setting 9k &minus; 20 = 4k + 1 gives 5k = 21, so k = 21/5 = 4.2.`
      }
    ]
  },

  // =========================================================================
  // MATH — MODULE 2 (UPPER TIER • 780–800 DESMOS-RESISTANT BAND)
  // =========================================================================
  {
    id: 'math-m2',
    section: 'Math',
    sectionNumber: 2,
    moduleNumber: 2,
    tier: 'Upper Tier • 1550+ Band',
    title: 'Section 2, Module 2: Math',
    shortTitle: 'Math Module 2 (Upper)',
    durationSeconds: 35 * 60,
    totalQuestions: 22,
    scoredQuestions: 20,
    pretestQuestions: [9, 18],
    directions: `The questions in this section address a number of important math skills. Use of a calculator is permitted for all questions. Unless otherwise indicated: all variables and expressions represent real numbers; figures provided are drawn to scale; all figures lie in a plane; the domain of a given function f is the set of all real numbers x for which f(x) is a real number. For multiple-choice questions, solve each problem and choose the correct answer. For student-produced response questions, solve each problem and enter your answer in the field provided.`,
    questions: [
      {
        number: 1,
        domain: 'Algebra',
        skill: 'Linear Equations with No Solution',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In the equation <span class="math"><span class="frac"><span class="num">5(<i>x</i> &minus; 2)</span><span class="den">3</span></span> + <i>ax</i> = <span class="frac"><span class="num">11<i>x</i> + <i>b</i></span><span class="den">3</span></span></span>, <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are constants. If the equation has no solution, which of the following must be true?`,
        choices: [
          { label: 'A', html: '<span class="math"><i>a</i> = 2</span> and <span class="math"><i>b</i> = &minus;10</span>' },
          { label: 'B', html: '<span class="math"><i>a</i> = 2</span> and <span class="math"><i>b</i> &ne; &minus;10</span>' },
          { label: 'C', html: '<span class="math"><i>a</i> = 6</span> and <span class="math"><i>b</i> &ne; &minus;10</span>' },
          { label: 'D', html: '<span class="math"><i>a</i> &ne; 2</span> and <span class="math"><i>b</i> = &minus;10</span>' }
        ],
        key: 'B',
        explanation: `Multiply both sides by 3: (5 + 3a)x &minus; 10 = 11x + b. For no solution, the x-coefficients must be equal (5 + 3a = 11 → a = 2) while the constants differ (b ≠ &minus;10).`
      },
      {
        number: 2,
        domain: 'Algebra',
        skill: 'Linear Function Rate of Change',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `For a linear function <span class="math"><i>f</i></span>, <span class="math"><i>f</i>(<i>x</i> + 4) &minus; <i>f</i>(<i>x</i>) = &minus;14</span> for all real numbers <span class="math"><i>x</i></span>, and <span class="math"><i>f</i>(3) = 11</span>. What is the value of <span class="math"><i>f</i>(&minus;5)</span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;17</span>' },
          { label: 'B', html: '<span class="math">25</span>' },
          { label: 'C', html: '<span class="math">39</span>' },
          { label: 'D', html: '<span class="math">67</span>' }
        ],
        key: 'C',
        explanation: `The slope is m = &minus;14 / 4 = &minus;3.5. Moving from x = 3 to x = &minus;5 changes x by &minus;8 (two steps of &minus;4), changing y by (&minus;3.5)(&minus;8) = +28. Thus f(&minus;5) = 11 + 28 = 39.`
      },
      {
        number: 3,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Area Unit Conversions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `A paving crew spreads asphalt at a rate of <span class="math">4.5</span> kilograms per square foot. A rectangular courtyard measures <span class="math">20</span> yards by <span class="math">15</span> yards. How many kilograms of asphalt are needed to cover the entire courtyard? (<span class="math">1</span> yard = <span class="math">3</span> feet)`,
        choices: [
          { label: 'A', html: '<span class="math">1,350</span>' },
          { label: 'B', html: '<span class="math">4,050</span>' },
          { label: 'C', html: '<span class="math">12,150</span>' },
          { label: 'D', html: '<span class="math">36,450</span>' }
        ],
        key: 'C',
        explanation: `Convert both dimensions to feet: 20 yd = 60 ft and 15 yd = 45 ft, so Area = 60 × 45 = 2,700 ft² (or 300 yd² × 9 ft²/yd²). Mass = 2,700 × 4.5 = 12,150 kg. Trap B multiplies by 3 instead of 3² = 9.`
      },
      {
        number: 4,
        domain: 'Advanced Math',
        skill: 'Polynomial Remainder Theorem',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `When the polynomial <span class="math"><i>p</i>(<i>x</i>) = 2<i>x</i><sup>3</sup> &minus; 5<i>x</i><sup>2</sup> + <i>kx</i> &minus; 12</span> is divided by <span class="math">(<i>x</i> &minus; 3)</span>, the remainder is <span class="math">6</span>. What is the value of the constant <span class="math"><i>k</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;1</span>' },
          { label: 'B', html: '<span class="math">1</span>' },
          { label: 'C', html: '<span class="math">3</span>' },
          { label: 'D', html: '<span class="math">7</span>' }
        ],
        key: 'C',
        explanation: `By the Remainder Theorem, p(3) = 6: 2(27) &minus; 5(9) + 3k &minus; 12 = 6 → 54 &minus; 45 &minus; 12 + 3k = 6 → 3k &minus; 3 = 6 → k = 3.`
      },
      {
        number: 5,
        domain: 'Geometry and Trigonometry',
        skill: 'Right Triangle Altitudes and Trigonometry',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In right triangle <span class="math"><i>ABC</i></span>, angle <span class="math"><i>B</i></span> is <span class="math">90&deg;</span>, and altitude <span class="math"><i>BD</i></span> is drawn to hypotenuse <span class="math"><i>AC</i></span>. If <span class="math"><i>AD</i> = 4</span> and <span class="math"><i>DC</i> = 9</span>, what is the value of <span class="math">tan(&ang;<i>A</i>)</span>?`,
        choices: [
          { label: 'A', html: '<span class="math"><span class="frac"><span class="num">2</span><span class="den">3</span></span></span>' },
          { label: 'B', html: '<span class="math"><span class="frac"><span class="num">4</span><span class="den">9</span></span></span>' },
          { label: 'C', html: '<span class="math"><span class="frac"><span class="num">3</span><span class="den">2</span></span></span>' },
          { label: 'D', html: '<span class="math"><span class="frac"><span class="num">9</span><span class="den">4</span></span></span>' }
        ],
        key: 'C',
        explanation: `Since △ABD ~ △BCD, altitude BD = √(AD · DC) = √(4 × 9) = 6. In right triangle ABD, tan(∠A) = opposite / adjacent = BD / AD = 6 / 4 = 3/2.`
      },
      {
        number: 6,
        domain: 'Algebra',
        skill: 'Systems of Linear Equations in Context',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `A concert venue sold a total of 240 tickets—standard tickets for $12 each and VIP tickets for $28 each—generating $4,160 in total revenue. How many more standard tickets than VIP tickets were sold?`,
        key: '80',
        acceptedAnswers: ['80'],
        explanation: `Let s + v = 240 and 12s + 28v = 4,160. Substituting s = 240 &minus; v gives 2,880 + 16v = 4,160 → 16v = 1,280 → v = 80 and s = 160. Therefore s &minus; v = 160 &minus; 80 = 80.`
      },
      {
        number: 7,
        domain: 'Advanced Math',
        skill: 'Equivalent Exponential Expressions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The appraised value <span class="math"><i>V</i>(<i>t</i>)</span>, in thousands of dollars, of a commercial property <span class="math"><i>t</i></span> years after 2020 is modeled by <span class="math"><i>V</i>(<i>t</i>) = 850(1.06)<sup>2<i>t</i></sup></span>. Which of the following equivalent equations displays the annual growth factor as a base raised to the power <span class="math"><i>t</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math"><i>V</i>(<i>t</i>) = 850(1.12)<sup><i>t</i></sup></span>' },
          { label: 'B', html: '<span class="math"><i>V</i>(<i>t</i>) = 850(1.1236)<sup><i>t</i></sup></span>' },
          { label: 'C', html: '<span class="math"><i>V</i>(<i>t</i>) = 1700(1.06)<sup><i>t</i></sup></span>' },
          { label: 'D', html: '<span class="math"><i>V</i>(<i>t</i>) = 850(2.12)<sup><i>t</i></sup></span>' }
        ],
        key: 'B',
        explanation: `By exponent rules, (1.06)^(2t) = ((1.06)²)^t = (1.1236)^t, yielding V(t) = 850(1.1236)^t. Trap A neglects the compounded 0.06² = 0.0036 term.`
      },
      {
        number: 8,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Conditional Probability with Unknowns',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        table: {
          title: 'Antibiotic Resistance Across 250 Bacterial Samples',
          headers: ['Strain', 'Resistant', 'Susceptible', 'Total'],
          rows: [
            ['Strain Alpha', '48', '72', '120'],
            ['Strain Beta', 'k', '130 − k', '130']
          ]
        },
        stem: `A laboratory classified 250 bacterial samples by strain and antibiotic resistance, as shown in the table. If a resistant sample is selected at random from all resistant samples, the probability that it belongs to Strain Beta is <span class="math"><span class="frac"><span class="num">5</span><span class="den">8</span></span></span>. What is the value of <span class="math"><i>k</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">30</span>' },
          { label: 'B', html: '<span class="math">50</span>' },
          { label: 'C', html: '<span class="math">75</span>' },
          { label: 'D', html: '<span class="math">80</span>' }
        ],
        key: 'D',
        explanation: `Set up the conditional probability among resistant samples: k / (48 + k) = 5/8. Cross-multiplying gives 8k = 240 + 5k → 3k = 240 → k = 80.`
      },
      {
        number: 9,
        domain: 'Geometry and Trigonometry',
        skill: '3D Similarity: Surface Area vs. Volume',
        difficulty: 'Hard',
        type: 'spr',
        pretest: true,
        stem: `Cylinder A and Cylinder B are similar right circular cylinders. The surface area of Cylinder B is <span class="math">9</span> times the surface area of Cylinder A. If the volume of Cylinder A is <span class="math">16&pi;</span> and the volume of Cylinder B is <span class="math"><i>k</i>&pi;</span>, what is the value of <span class="math"><i>k</i></span>?`,
        key: '432',
        acceptedAnswers: ['432'],
        explanation: `If surface area scales by 9 = 3², then every linear dimension scales by 3, so volume scales by 3³ = 27. Thus Volume(B) = 27 × 16π = 432π, giving k = 432.`
      },
      {
        number: 10,
        domain: 'Algebra',
        skill: 'Infinitely Many Solutions with Parameters',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In the system of equations below, <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are constants:<br><div style="margin:10px 0 10px 18px;"><span class="math"><span class="frac"><span class="num"><i>a</i></span><span class="den">2</span></span><i>x</i> &minus; 6<i>y</i> = 15</span><br><span class="math">4<i>x</i> + <i>by</i> = &minus;10</span></div>If the system has infinitely many solutions, what is the value of <span class="math"><i>ab</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;48</span>' },
          { label: 'B', html: '<span class="math">&minus;24</span>' },
          { label: 'C', html: '<span class="math">24</span>' },
          { label: 'D', html: '<span class="math">48</span>' }
        ],
        key: 'A',
        explanation: `The constant ratio from the first equation to the second is &minus;10/15 = &minus;2/3. Matching ratios: 4 / (a/2) = &minus;2/3 → a = &minus;12, and b / (&minus;6) = &minus;2/3 → b = 4. Thus ab = (&minus;12)(4) = &minus;48.`
      },
      {
        number: 11,
        domain: 'Advanced Math',
        skill: 'Line Tangent to a Parabola',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In the <span class="math"><i>xy</i></span>-plane, the line <span class="math"><i>y</i> = 4<i>x</i> + <i>c</i></span> intersects the parabola <span class="math"><i>y</i> = 2<i>x</i><sup>2</sup> &minus; 8<i>x</i> + 15</span> at exactly one point. What is the value of the constant <span class="math"><i>c</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;3</span>' },
          { label: 'B', html: '<span class="math">3</span>' },
          { label: 'C', html: '<span class="math">15</span>' },
          { label: 'D', html: '<span class="math">33</span>' }
        ],
        key: 'A',
        explanation: `Set equations equal: 2x² &minus; 12x + (15 &minus; c) = 0. Exactly one intersection requires discriminant 0: (&minus;12)² &minus; 4(2)(15 &minus; c) = 0 → 144 = 8(15 &minus; c) → 18 = 15 &minus; c → c = &minus;3.`
      },
      {
        number: 12,
        domain: 'Algebra',
        skill: 'Slope with Symbolic Coordinates',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In the <span class="math"><i>xy</i></span>-plane, a line passes through the points <span class="math">(<i>a</i>, 2<i>a</i> + 3)</span> and <span class="math">(<i>a</i> + 5, 7<i>a</i> &minus; 2)</span>, where <span class="math"><i>a</i></span> is a constant. If the slope of the line is <span class="math">4</span>, what is the value of <span class="math"><i>a</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">3</span>' },
          { label: 'B', html: '<span class="math">4</span>' },
          { label: 'C', html: '<span class="math">5</span>' },
          { label: 'D', html: '<span class="math">6</span>' }
        ],
        key: 'C',
        explanation: `Compute slope: [(7a &minus; 2) &minus; (2a + 3)] / [(a + 5) &minus; a] = (5a &minus; 5) / 5 = a &minus; 1. Setting a &minus; 1 = 4 gives a = 5.`
      },
      {
        number: 13,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Optimization of Mean, Median, and Unique Mode',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `A list of 5 positive integers has a mean of <span class="math">14</span>, a median of <span class="math">12</span>, and a unique mode of <span class="math">12</span>. What is the greatest possible value of the largest integer in the list?`,
        key: '43',
        acceptedAnswers: ['43'],
        explanation: `The sum of all 5 integers is 5 × 14 = 70. Write the ordered list as a ≤ b ≤ 12 ≤ d ≤ e. To maximize e, minimize a + b + d while keeping 12 as the unique mode: set d = 12 (so 12 appears twice) and choose the smallest distinct positive integers for a and b: a = 1, b = 2 (if a = b = 1, then 1 would tie 12 as mode). Thus e = 70 &minus; (1 + 2 + 12 + 12) = 43. (List: {1, 2, 12, 12, 43}.)`
      },
      {
        number: 14,
        domain: 'Geometry and Trigonometry',
        skill: 'Circle Intercepts and Chord Length',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In the <span class="math"><i>xy</i></span>-plane, the circle <span class="math">(<i>x</i> &minus; 5)<sup>2</sup> + (<i>y</i> + 2)<sup>2</sup> = 100</span> intersects the <span class="math"><i>y</i></span>-axis at points <span class="math"><i>P</i></span> and <span class="math"><i>Q</i></span>. What is the length of segment <span class="math"><i>PQ</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">5<span class="rad"><span class="rad-inner">3</span></span></span>' },
          { label: 'B', html: '<span class="math">10<span class="rad"><span class="rad-inner">3</span></span></span>' },
          { label: 'C', html: '<span class="math">15</span>' },
          { label: 'D', html: '<span class="math">20</span>' }
        ],
        key: 'B',
        explanation: `Set x = 0: (&minus;5)² + (y + 2)² = 100 → (y + 2)² = 75 → y = &minus;2 ± 5√3. The distance between the two y-intercepts is (&minus;2 + 5√3) &minus; (&minus;2 &minus; 5√3) = 10√3.`
      },
      {
        number: 15,
        domain: 'Advanced Math',
        skill: 'Vertex Form with Unknown Parameters',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `The quadratic function <span class="math"><i>f</i>(<i>x</i>) = <i>a</i>(<i>x</i> &minus; 3)<sup>2</sup> + <i>k</i></span>, where <span class="math"><i>a</i></span> and <span class="math"><i>k</i></span> are constants, satisfies <span class="math"><i>f</i>(0) = 20</span> and <span class="math"><i>f</i>(5) = 5</span>. What is the minimum value of <span class="math"><i>f</i>(<i>x</i>)</span>?`,
        key: '-7',
        acceptedAnswers: ['-7'],
        explanation: `Substitute x = 0 and x = 5: 9a + k = 20 and 4a + k = 5. Subtracting gives 5a = 15 → a = 3 (> 0, so parabola opens upward). Then k = 5 &minus; 4(3) = &minus;7, which is the minimum value of f(x).`
      },
      {
        number: 16,
        domain: 'Algebra',
        skill: 'Area Bounded by Intersecting Lines',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `In the <span class="math"><i>xy</i></span>-plane, the lines <span class="math"><i>y</i> = <span class="frac"><span class="num">1</span><span class="den">2</span></span><i>x</i> + 4</span>, <span class="math"><i>y</i> = &minus;2<i>x</i> + 14</span>, and the <span class="math"><i>x</i></span>-axis enclose a triangular region. What is the area of this triangle?`,
        key: '45',
        acceptedAnswers: ['45'],
        explanation: `Find the x-intercepts: (&minus;8, 0) and (7, 0), giving base = 7 &minus; (&minus;8) = 15. Find the intersection: (1/2)x + 4 = &minus;2x + 14 → 2.5x = 10 → x = 4, y = 6 (height = 6). Area = (1/2)(15)(6) = 45.`
      },
      {
        number: 17,
        domain: 'Advanced Math',
        skill: 'Quartic Equations in Quadratic Form',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `What is the product of all real solutions to the equation <span class="math">(<i>x</i><sup>2</sup> &minus; 4<i>x</i>)<sup>2</sup> &minus; 2(<i>x</i><sup>2</sup> &minus; 4<i>x</i>) &minus; 15 = 0</span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;15</span>' },
          { label: 'B', html: '<span class="math">&minus;3</span>' },
          { label: 'C', html: '<span class="math">8</span>' },
          { label: 'D', html: '<span class="math">15</span>' }
        ],
        key: 'A',
        explanation: `Substitute u = x² &minus; 4x: u² &minus; 2u &minus; 15 = (u &minus; 5)(u + 3) = 0, so x² &minus; 4x &minus; 5 = 0 (roots 5, &minus;1; product &minus;5) or x² &minus; 4x + 3 = 0 (roots 3, 1; product 3). Product of all four real roots = (&minus;5)(3) = &minus;15.`
      },
      {
        number: 18,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Sampling vs. Random Assignment',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        stem: `Researchers surveyed a random sample of 1,200 high school seniors nationwide and found that students who slept at least 8 hours per night scored an average of 95 points higher on a standardized exam than students who slept fewer than 6 hours. Which conclusion is best supported by this study?`,
        choices: [
          { label: 'A', html: 'Sleeping at least 8 hours per night causes U.S. high school seniors to score 95 points higher on standardized exams.' },
          { label: 'B', html: 'Among U.S. high school seniors, sleeping at least 8 hours per night is positively associated with higher exam scores, though causation cannot be established from this study alone.' },
          { label: 'C', html: 'Because the sample was randomly selected, causation can be concluded for the 1,200 surveyed seniors but not for seniors nationwide.' },
          { label: 'D', html: 'No conclusions can be generalized to U.S. high school seniors because participants were not randomly assigned to sleep durations.' }
        ],
        key: 'B',
        explanation: `Random sampling from the national population supports generalizing the association to U.S. high school seniors, whereas the absence of random assignment to treatment groups prevents establishing causation.`
      },
      {
        number: 19,
        domain: 'Geometry and Trigonometry',
        skill: 'Trigonometric Ratios in Quadrants',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In the <span class="math"><i>xy</i></span>-plane, angle <span class="math">&theta;</span> is in standard position with its terminal side in Quadrant III, and <span class="math">cos &theta; = &minus;<span class="frac"><span class="num">8</span><span class="den">17</span></span></span>. What is the value of <span class="math">tan &theta;</span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;<span class="frac"><span class="num">15</span><span class="den">8</span></span></span>' },
          { label: 'B', html: '<span class="math">&minus;<span class="frac"><span class="num">8</span><span class="den">15</span></span></span>' },
          { label: 'C', html: '<span class="math"><span class="frac"><span class="num">8</span><span class="den">15</span></span></span>' },
          { label: 'D', html: '<span class="math"><span class="frac"><span class="num">15</span><span class="den">8</span></span></span>' }
        ],
        key: 'D',
        explanation: `Using the 8-15-17 Pythagorean triple in Quadrant III (where both x and y are negative), sin θ = &minus;15/17. Therefore tan θ = sin θ / cos θ = (&minus;15/17) / (&minus;8/17) = 15/8.`
      },
      {
        number: 20,
        domain: 'Algebra',
        skill: 'Isolating Quantities in Rational Equations',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The thin-lens equation <span class="math"><span class="frac"><span class="num">1</span><span class="den"><i>f</i></span></span> = <span class="frac"><span class="num">1</span><span class="den"><i>d</i><sub>o</sub></span></span> + <span class="frac"><span class="num">1</span><span class="den"><i>d</i><sub>i</sub></span></span></span> relates positive quantities <span class="math"><i>f</i></span>, <span class="math"><i>d</i><sub>o</sub></span>, and <span class="math"><i>d</i><sub>i</sub></span>, where <span class="math"><i>d</i><sub>o</sub> &gt; <i>f</i></span>. Which expression gives <span class="math"><i>d</i><sub>i</sub></span> in terms of <span class="math"><i>f</i></span> and <span class="math"><i>d</i><sub>o</sub></span>?`,
        choices: [
          { label: 'A', html: '<span class="math"><span class="frac"><span class="num"><i>f d</i><sub>o</sub></span><span class="den"><i>d</i><sub>o</sub> &minus; <i>f</i></span></span></span>' },
          { label: 'B', html: '<span class="math"><span class="frac"><span class="num"><i>f d</i><sub>o</sub></span><span class="den"><i>f</i> &minus; <i>d</i><sub>o</sub></span></span></span>' },
          { label: 'C', html: '<span class="math"><span class="frac"><span class="num"><i>d</i><sub>o</sub> &minus; <i>f</i></span><span class="den"><i>f d</i><sub>o</sub></span></span></span>' },
          { label: 'D', html: '<span class="math"><i>d</i><sub>o</sub> &minus; <i>f</i></span>' }
        ],
        key: 'A',
        explanation: `Isolate 1/d_i: 1/d_i = 1/f &minus; 1/d_o = (d_o &minus; f) / (f d_o). Taking the reciprocal yields d_i = (f d_o) / (d_o &minus; f).`
      },
      {
        number: 21,
        domain: 'Advanced Math',
        skill: 'Exponential Function Ratios',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `The exponential function <span class="math"><i>g</i></span> is defined by <span class="math"><i>g</i>(<i>x</i>) = <i>a</i> &middot; <i>b</i><sup><i>x</i></sup></span>, where <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are positive constants. If <span class="math"><i>g</i>(2) = 12</span> and <span class="math"><i>g</i>(5) = 324</span>, what is the value of <span class="math"><i>g</i>(4)</span>?`,
        key: '108',
        acceptedAnswers: ['108'],
        explanation: `Divide g(5) by g(2): b³ = 324 / 12 = 27, so b = 3. Therefore g(4) = g(5) / b = 324 / 3 = 108 (equivalently, g(2) · b² = 12 × 9 = 108).`
      },
      {
        number: 22,
        domain: 'Advanced Math',
        skill: 'Quadratic Parameters from Zeros and Vertex',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In the <span class="math"><i>xy</i></span>-plane, the graph of <span class="math"><i>y</i> = <i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i></span> intersects the <span class="math"><i>x</i></span>-axis at <span class="math">(1, 0)</span> and <span class="math">(5, 0)</span> and has a maximum value of <span class="math">12</span>. What is the value of <span class="math"><i>b</i> + <i>c</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;15</span>' },
          { label: 'B', html: '<span class="math">&minus;3</span>' },
          { label: 'C', html: '<span class="math">3</span>' },
          { label: 'D', html: '<span class="math">15</span>' }
        ],
        key: 'C',
        explanation: `By symmetry, the vertex is at x = (1 + 5)/2 = 3, so y = a(x &minus; 3)² + 12. Plugging (1, 0) gives 0 = 4a + 12 → a = &minus;3. Expanding yields y = &minus;3x² + 18x &minus; 15, so b + c = 18 + (&minus;15) = 3 (or directly via f(1) = a + b + c = 0 → b + c = &minus;a = 3).`
      }
    ]
  }
];

const SAT_MODULES = [...RW_MODULES, ...MATH_MODULES];
