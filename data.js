// Complete Digital SAT Bluebook Exam Data
// 4 Modules • 98 Questions Total (54 Reading & Writing, 44 Math)

const SAT_MODULES = [
  {
    id: 'rw-m1',
    section: 'Reading and Writing',
    sectionNumber: 1,
    moduleNumber: 1,
    tier: 'Baseline Routing Module',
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
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        passage: `The recent discovery of a well-preserved fossil in the Badlands region has provided paleontologists with unprecedented insights into the dietary habits of late Cretaceous herbivores. Because the specimen's teeth show minimal wear, researchers concluded that the dinosaur's diet consisted primarily of ______ vegetation rather than tough, fibrous plants.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'soft' },
          { label: 'B', html: 'decaying' },
          { label: 'C', html: 'aquatic' },
          { label: 'D', html: 'subterranean' }
        ],
        key: 'A',
        explanation: `Minimal tooth wear contrasted directly with "tough, fibrous plants" points to "soft" vegetation. Distractors: B is topic-associated but wrong meaning; C and D name plausible habitats while ignoring the texture clue.`
      },
      {
        number: 2,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        passage: `During the annual migration, monarch butterflies travel thousands of miles from Canada to Mexico. To navigate this vast distance, they rely on a biological compass that is ______ by the position of the sun, allowing them to maintain a consistent southwest trajectory even on cloudy days.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'obscured' },
          { label: 'B', html: 'calibrated' },
          { label: 'C', html: 'overshadowed' },
          { label: 'D', html: 'dismantled' }
        ],
        key: 'B',
        explanation: `Because the compass enables butterflies to maintain a consistent trajectory, it must be adjusted or "calibrated" by the sun's position. Distractors A, C, and D all carry negative polarity that contradicts successful navigation.`
      },
      {
        number: 3,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `Although the initial prototype of the new water filtration system was rudimentary and prone to clogging, the engineering team began to ______ its true value once they realized the underlying algorithm could be adapted for advanced medical diagnostics.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'assume' },
          { label: 'B', html: 'appreciate' },
          { label: 'C', html: 'compromise' },
          { label: 'D', html: 'qualify' }
        ],
        key: 'B',
        explanation: `"Appreciate" is used in its secondary meaning: to recognize or understand the full worth of something, contrasting with the initial "rudimentary prototype." Distractors A, C, and D fit grammatically but fail the logical contrast.`
      },
      {
        number: 4,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        passage: `The acclaimed novelist's prose is famously ______, characterized by labyrinthine sentences, nested clauses, and obscure vocabulary that demand intense concentration from even the most seasoned and erudite readers.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'innocuous' },
          { label: 'B', html: 'impenetrable' },
          { label: 'C', html: 'collaborative' },
          { label: 'D', html: 'prosaic' }
        ],
        key: 'B',
        explanation: `"Labyrinthine sentences, nested clauses, and obscure vocabulary" that demand intense concentration directly define "impenetrable" prose. Distractors: A has the wrong polarity; C ignores the clues; D ("prosaic" = ordinary/unimaginative) contradicts "labyrinthine."`
      },
      {
        number: 5,
        domain: 'Craft and Structure',
        skill: 'Text Structure and Purpose',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `Many assume that the Venus flytrap captures insects solely to consume them for energy. However, the plant actually derives most of its energy from photosynthesis. The insects instead provide essential nutrients, such as nitrogen and phosphorus, that are scarce in the plant's native bog environment.`,
        stem: `Which choice best describes the overall structure of the text?`,
        choices: [
          { label: 'A', html: 'It presents a common misconception, then clarifies the actual function of a phenomenon.' },
          { label: 'B', html: 'It outlines a scientific theory, then provides evidence that contradicts it.' },
          { label: 'C', html: 'It describes a biological process, then explains how it was discovered.' },
          { label: 'D', html: 'It compares two different species, then highlights their distinct survival strategies.' }
        ],
        key: 'A',
        explanation: `The passage opens with a widespread assumption ("Many assume...") and then uses "However" and "instead" to clarify the true biological function of insect capture. Distractors: B mislabels a popular assumption as a scientific theory; C adds an out-of-scope discovery narrative; D mentions two species when only one is discussed.`
      },
      {
        number: 6,
        domain: 'Craft and Structure',
        skill: 'Text Structure and Purpose',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        poem: [
          'The old clock ticks, a steady, measured pace,',
          'While shadows stretch and warp across the floor;',
          'It marks the hours with neither haste nor grace,',
          'Indifferent to the knocking at the door.'
        ],
        stem: `Which choice best states the main purpose of the text?`,
        choices: [
          { label: 'A', html: 'To express nostalgia for a childhood home that has fallen into disrepair' },
          { label: 'B', html: 'To contrast the relentless, objective passage of time with human urgency' },
          { label: 'C', html: 'To describe the mechanical inner workings of an antique timepiece' },
          { label: 'D', html: 'To personify a household object as a malevolent force' }
        ],
        key: 'B',
        explanation: `The poem contrasts the clock's "steady, measured pace" and indifference with the implied urgency of "the knocking at the door." Distractors: A invents childhood nostalgia; C is overly literal; D distorts "indifferent" into "malevolent."`
      },
      {
        number: 7,
        domain: 'Craft and Structure',
        skill: 'Cross-Text Connections',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        texts: [
          {
            label: 'Text 1',
            body: `The construction of the transcontinental railroad is often celebrated as a triumph of 19th-century engineering that unified a divided nation and accelerated economic growth by linking eastern markets with western resources.`
          },
          {
            label: 'Text 2',
            body: `While the transcontinental railroad undeniably transformed the American economy, historians increasingly emphasize its devastating impact on Indigenous populations, whose lands were bisected and whose primary food sources, like the bison, were systematically decimated to make way for the tracks.`
          }
        ],
        stem: `Based on the texts, how would the author of Text 2 most likely respond to the characterization of the railroad in Text 1?`,
        choices: [
          { label: 'A', html: 'By arguing that the economic benefits described in Text 1 were vastly overstated' },
          { label: 'B', html: 'By suggesting that the engineering achievements mentioned in Text 1 were largely dependent on Indigenous labor' },
          { label: 'C', html: "By pointing out that Text 1's perspective overlooks the severe cultural and ecological costs of the railroad's expansion" },
          { label: 'D', html: "By agreeing with Text 1 that national unity was the primary motivation for the railroad's construction" }
        ],
        key: 'C',
        explanation: `Text 2 concedes the economic transformation ("undeniably transformed") while adding the overlooked devastation to Indigenous lands and bison populations. Distractors: A overstates disagreement; B is out of scope; D misattributes stance.`
      },
      {
        number: 8,
        domain: 'Information and Ideas',
        skill: 'Central Ideas and Details',
        difficulty: 'Easy/Medium',
        type: 'mc',
        pretest: false,
        passage: `Recent studies on the "wood wide web" have revealed that trees in a forest are not isolated individuals competing for resources. Instead, they are connected by vast underground fungal networks that allow them to share nutrients and even send distress signals about insect attacks to neighboring trees.`,
        stem: `Which choice best states the main idea of the text?`,
        choices: [
          { label: 'A', html: 'Trees rely on fungi to protect them from insect attacks.' },
          { label: 'B', html: 'Forest ecosystems are characterized by intense competition for underground nutrients.' },
          { label: 'C', html: 'Trees in a forest communicate and share resources through subterranean fungal networks.' },
          { label: 'D', html: 'Fungal networks are the primary source of nutrients for most tree species.' }
        ],
        key: 'C',
        explanation: `Choice C captures both key functions described in the passage—sharing nutrients and sending distress signals via underground fungal networks. Distractors: A is too narrow; B reverses the text's claim; D distorts transfer into primary source.`
      },
      {
        number: 9,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Textual',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `Researchers hypothesize that the presence of a specific soil bacteria, <em>Mycobacterium vaccae</em>, enhances cognitive function in mice by reducing inflammation in the brain. If this hypothesis is correct, administering the bacteria should result in improved performance on memory tasks.`,
        stem: `Which finding, if true, would most directly support the researchers' hypothesis?`,
        choices: [
          { label: 'A', html: 'Mice given <em>M. vaccae</em> show lower levels of inflammatory markers in brain tissue and navigate mazes faster than untreated mice.' },
          { label: 'B', html: 'Mice given <em>M. vaccae</em> exhibit increased physical activity but show no difference in maze navigation compared to untreated mice.' },
          { label: 'C', html: 'Mice not given <em>M. vaccae</em> perform worse on memory tasks when exposed to high-stress environments.' },
          { label: 'D', html: '<em>M. vaccae</em> is naturally found in the soil of environments where mice typically forage for food.' }
        ],
        key: 'A',
        explanation: `Choice A confirms both parts of the causal mechanism: reduced brain inflammation and improved memory-task performance (maze navigation) compared to controls. Distractors: B weakens the claim; C tests stress instead; D merely states natural habitat.`
      },
      {
        number: 10,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Textual',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Literary scholars have long debated the ending of Charlotte Perkins Gilman's "The Yellow Wallpaper," with some arguing the protagonist's descent into madness represents a tragic defeat by patriarchal oppression, while others view it as a subversive act of liberation.`,
        stem: `Which quotation from "The Yellow Wallpaper" most effectively illustrates the claim that the protagonist's final state is a subversive act of liberation?`,
        choices: [
          { label: 'A', html: '"I am glad my case is not as bad as that," I said, as I watched her creep away.' },
          { label: 'B', html: '"I have got out at last," said I, "in spite of you and Jane. And I\'ve pulled off most of the paper, so you can\'t put me back!"' },
          { label: 'C', html: '"It is the strangest yellow, that wall-paper! It makes me think of all the yellow things I ever saw—not beautiful ones like buttercups, but old foul, bad yellow things."' },
          { label: 'D', html: '"But I tried it here, and I thought it was a very good place to write, but the paper is torn and peeling off in strips."' }
        ],
        key: 'B',
        explanation: `"I have got out at last ... in spite of you and Jane ... so you can't put me back!" directly embodies defiant escape and liberation. Distractors: A reflects dissociation; C shows revulsion/obsession; D does not depict the final state.`
      },
      {
        number: 11,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Quantitative',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `A marine biology team tracked the depth of a diving pod of sperm whales over a 24-hour period. They noted that the whales spend the majority of their time near the surface, but make deep dives primarily during daylight hours to hunt squid.`,
        table: {
          title: 'Sperm Whale Average Dive Depth by Time of Day',
          headers: ['Time of Day', 'Average Dive Depth (meters)'],
          rows: [
            ['00:00 – 06:00', '45'],
            ['06:00 – 12:00', '850'],
            ['12:00 – 18:00', '920'],
            ['18:00 – 24:00', '50']
          ]
        },
        stem: `Which choice most effectively uses data from the table to complete the statement?<br><br>The researchers' observation that sperm whales make deep dives primarily during daylight hours is supported by the data, which shows that average dive depths between 06:00 and 18:00 were ______`,
        choices: [
          { label: 'A', html: 'less than 100 meters.' },
          { label: 'B', html: 'approximately 45 meters.' },
          { label: 'C', html: 'over 800 meters.' },
          { label: 'D', html: 'roughly equal to the depths recorded between 18:00 and 24:00.' }
        ],
        key: 'C',
        explanation: `Between 06:00 and 18:00, average dive depths were 850 m and 920 m—both over 800 meters—supporting the deep daylight dive observation. Distractors A, B, and D describe nighttime rows.`
      },
      {
        number: 12,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Quantitative',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        passage: `A city planner is analyzing the impact of a new bicycle lane network on traffic congestion. The planner hypothesizes that while overall vehicle volume remains steady, the introduction of protected bike lanes reduces the number of cars using major arterial roads during peak commute times.`,
        table: {
          title: 'City-Wide Traffic Volume and Arterial Peak-Hour Traffic',
          headers: ['Year', 'Total Daily Vehicle Volume (City-wide)', 'Cars on Arterial Roads (Peak Hours)'],
          rows: [
            ['2021 (Pre-lane)', '1,250,000', '340,000'],
            ['2022 (Lanes built)', '1,265,000', '285,000'],
            ['2023', '1,270,000', '260,000']
          ]
        },
        stem: `Which choice most effectively uses data from the table to complete the example?<br><br>To demonstrate that the new bike lanes successfully diverted cars from major arteries without reducing overall city driving, the planner can point out that from 2021 to 2023, total vehicle volume slightly increased while ______`,
        choices: [
          { label: 'A', html: 'cars on arterial roads during peak hours decreased by over 20%.' },
          { label: 'B', html: 'the total daily vehicle volume remained exactly the same.' },
          { label: 'C', html: 'the number of cars on arterial roads increased significantly.' },
          { label: 'D', html: 'peak hour traffic on arterial roads reached 340,000 vehicles.' }
        ],
        key: 'A',
        explanation: `Arterial peak-hour cars dropped from 340,000 to 260,000—a decrease of 80,000, or roughly 23.5% (over 20%)—while total daily volume edged up from 1,250,000 to 1,270,000. Distractors: B misreads the table; C reverses the trend; D states only the 2021 baseline.`
      },
      {
        number: 13,
        domain: 'Information and Ideas',
        skill: 'Inferences',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `In the study of exoplanets, the "habitable zone" is defined as the region around a star where temperatures allow for liquid water to exist on a planet's surface. However, a planet's atmospheric composition can significantly alter its surface temperature through the greenhouse effect. Therefore, a planet located outside the traditional habitable zone ______`,
        stem: `Which choice most logically completes the text?`,
        choices: [
          { label: 'A', html: 'cannot possibly support any form of liquid water.' },
          { label: 'B', html: 'must have a thick atmosphere to maintain a stable orbit.' },
          { label: 'C', html: 'could still harbor liquid water if it possesses a strong greenhouse effect.' },
          { label: 'D', html: 'will inevitably experience extreme temperature fluctuations.' }
        ],
        key: 'C',
        explanation: `Because atmospheric greenhouse warming can raise surface temperatures beyond what orbital distance alone predicts, a planet outside the traditional zone could still sustain liquid water. Distractors: A ignores the greenhouse premise; B introduces orbital stability (out of scope); D is unsupported.`
      },
      {
        number: 14,
        domain: 'Information and Ideas',
        skill: 'Inferences',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `The "Mozart effect" initially suggested that listening to classical music temporarily improves spatial reasoning. Subsequent meta-analyses, however, found that the cognitive boost was not specific to Mozart or classical music, but rather occurred after listening to any audio that the participant found enjoyable. Thus, the apparent enhancement is likely driven by ______`,
        stem: `Which choice most logically completes the text?`,
        choices: [
          { label: 'A', html: 'the inherent mathematical complexity of classical compositions.' },
          { label: 'B', html: 'improved mood and arousal rather than the specific genre of music.' },
          { label: 'C', html: 'long-term neurological changes associated with musical training.' },
          { label: 'D', html: "the participant's prior familiarity with the auditory stimuli." }
        ],
        key: 'B',
        explanation: `Since any enjoyable audio produces the temporary boost, the effect stems from heightened mood and arousal rather than classical music itself. Distractors: A reverses the meta-analyses; C adds out-of-scope long-term training; D distorts "enjoyable" into "familiar."`
      },
      {
        number: 15,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        passage: `The Amazon rainforest, through the immense photosynthetic activity of its billions of trees, produces approximately 20% of the world's ______ referred to in popular media as the "lungs of the Earth."`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'oxygen, it is often' },
          { label: 'B', html: 'oxygen; consequently, it is often' },
          { label: 'C', html: 'oxygen, and often' },
          { label: 'D', html: 'oxygen being often' }
        ],
        key: 'B',
        explanation: `Two independent clauses require a semicolon (with the conjunctive adverb "consequently,") rather than a comma splice (A). Choices C and D create awkward or ungrammatical constructions.`
      },
      {
        number: 16,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        passage: `The intricate patterns woven into traditional Navajo rugs ______ not only aesthetic beauty but also deep cultural significance, often representing specific myths, historical events, or geographical landmarks.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'possess' },
          { label: 'B', html: 'possesses' },
          { label: 'C', html: 'possessing' },
          { label: 'D', html: 'to possess' }
        ],
        key: 'A',
        explanation: `The plural subject "patterns" requires the plural finite verb "possess." Distractors: B is singular; C and D are nonfinite verb forms that leave the sentence as a fragment.`
      },
      {
        number: 17,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `The discovery of penicillin by Alexander Fleming in 1928 was largely accidental; while working on a staphylococcus ______ that a mold had contaminated the petri dish and killed the surrounding bacteria.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'culture, he noticed' },
          { label: 'B', html: 'culture he noticed' },
          { label: 'C', html: 'culture; he noticed' },
          { label: 'D', html: 'culture, he, noticed' }
        ],
        key: 'A',
        explanation: `The introductory participial clause "while working on a staphylococcus culture" must be separated from the main clause "he noticed" by a single comma. Distractors: B omits the comma; C misuses a semicolon after a dependent phrase; D splits subject from verb.`
      },
      {
        number: 18,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `Neither the lead researcher nor her laboratory assistants ______ aware of the calibration error in the spectrometer until after the final data set had been collected and submitted for peer review.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'were' },
          { label: 'B', html: 'was' },
          { label: 'C', html: 'are' },
          { label: 'D', html: 'have been' }
        ],
        key: 'A',
        explanation: `With "neither...nor," the verb agrees with the nearer subject ("assistants," plural), and the past-perfect context ("had been collected") requires simple past tense "were." Distractors: B agrees with the farther singular noun; C and D mismatch tense/aspect.`
      },
      {
        number: 19,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        passage: `The architect's latest ______ a striking contrast to the brutalist concrete structures that dominate the city's financial district.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'design, which features a series of interconnected green roofs and sustainable rainwater collection systems, provides' },
          { label: 'B', html: 'design which features a series of interconnected green roofs and sustainable rainwater collection systems, provides' },
          { label: 'C', html: 'design, which features a series of interconnected green roofs and sustainable rainwater collection systems provides' },
          { label: 'D', html: 'design which features a series of interconnected green roofs and sustainable rainwater collection systems provides' }
        ],
        key: 'A',
        explanation: `The nonrestrictive relative clause "which features ... systems" must be enclosed by paired commas on both sides. Choices B, C, and D either omit one comma or omit both.`
      },
      {
        number: 20,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `A comprehensive review of the historical archives reveals that the total number of women employed in the textile mills during the 1840s ______ significantly higher than previously documented by early twentieth-century economists.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'are' },
          { label: 'B', html: 'were' },
          { label: 'C', html: 'was' },
          { label: 'D', html: 'being' }
        ],
        key: 'C',
        explanation: `The head noun of the clause subject is singular ("the total number"), not "women" or "mills," and "during the 1840s" calls for past tense—making "was" correct. Distractors A and B incorrectly match plural objects of prepositions; D creates a fragment.`
      },
      {
        number: 21,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `The museum curator faced a difficult dilemma regarding the restoration of a recently acquired Renaissance ______ could either carefully restore the artwork to its original vibrant colors or preserve the darkened patina that had accumulated over centuries.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'painting: she' },
          { label: 'B', html: 'painting; she' },
          { label: 'C', html: 'painting, she' },
          { label: 'D', html: 'painting, and she' }
        ],
        key: 'A',
        explanation: `A colon is the most precise punctuation here because the second independent clause directly defines and explains "a difficult dilemma." Distractors: B is less precise for an explanatory definition; C is a comma splice; D alters the explanatory relationship.`
      },
      {
        number: 22,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        passage: `The human brain consumes approximately 20% of the body's total energy, despite accounting for only about 2% of its total weight. ______, engaging in cognitively demanding tasks for extended periods can lead to a noticeable feeling of physical exhaustion.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'Consequently' },
          { label: 'B', html: 'Nevertheless' },
          { label: 'C', html: 'For example' },
          { label: 'D', html: 'Instead' }
        ],
        key: 'A',
        explanation: `The second sentence describes a direct result of the brain's high energy consumption, requiring a cause-and-effect transition ("Consequently"). Distractors B and D indicate contrast, and C introduces an example.`
      },
      {
        number: 23,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `Early maps of the Mariana Trench depicted it as a relatively uniform, featureless abyss devoid of complex life. Modern sonar imaging, however, has revealed a highly complex topography, including towering underwater mountains and deep, narrow canyons. ______, the trench is now recognized as one of the most geologically dynamic and biodiverse regions on Earth.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'Furthermore' },
          { label: 'B', html: 'For instance' },
          { label: 'C', html: 'As a result' },
          { label: 'D', html: 'Conversely' }
        ],
        key: 'C',
        explanation: `The updated scientific recognition of the trench directly follows from modern sonar discoveries, calling for "As a result." Distractors: A adds rather than shows consequence; B implies an example; D signals contrast.`
      },
      {
        number: 24,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        passage: `The author's early novels were widely celebrated for their fast-paced plots, thrilling action sequences, and cliffhanger endings. Her later works, ______, are characterized by introspective character studies, philosophical musings, and a deliberate, unhurried narrative pace.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'similarly' },
          { label: 'B', html: 'by contrast' },
          { label: 'C', html: 'in addition' },
          { label: 'D', html: 'consequently' }
        ],
        key: 'B',
        explanation: `Fast-paced action novels directly oppose introspective, unhurried later works, requiring the contrast transition "by contrast." Distractors A, C, and D signal similarity, addition, or cause-and-effect.`
      },
      {
        number: 25,
        domain: 'Expression of Ideas',
        skill: 'Rhetorical Synthesis',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        notesIntro: 'While researching a topic, a student has taken the following notes:',
        notes: [
          'The axolotl is a species of salamander native to Lake Xochimilco in Mexico.',
          'Unlike most amphibians, axolotls exhibit neoteny, meaning they retain their larval features (like external gills) throughout their entire lives.',
          'They possess an extraordinary ability to regenerate lost limbs, spinal cord, and even parts of their heart and brain.',
          'Due to habitat loss and pollution, the axolotl is considered critically endangered in the wild.'
        ],
        stem: `The student wants to emphasize a unique biological characteristic of the axolotl. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'The axolotl, a critically endangered salamander native to Mexico, retains larval features throughout its life.' },
          { label: 'B', html: 'Native to Lake Xochimilco, the axolotl is a unique amphibian that faces severe threats from habitat loss and pollution.' },
          { label: 'C', html: 'Unlike most amphibians, the axolotl exhibits neoteny, retaining external gills and other larval traits into adulthood.' },
          { label: 'D', html: 'The axolotl can regenerate its limbs and spinal cord, which is a trait shared with some other salamander species.' }
        ],
        key: 'C',
        explanation: `Choice C foregrounds both uniqueness ("Unlike most amphibians") and the specific biological trait (neoteny / retaining larval features). Distractors A and B shift focus to conservation status/threats; D adds an unsupported comparison.`
      },
      {
        number: 26,
        domain: 'Expression of Ideas',
        skill: 'Rhetorical Synthesis',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        notesIntro: 'While researching a topic, a student has taken the following notes:',
        notes: [
          'The James Webb Space Telescope (JWST) was launched on December 25, 2021.',
          'It is designed primarily to observe the universe in the infrared spectrum.',
          'Observing in infrared allows JWST to peer through dense cosmic dust clouds that obscure visible light.',
          'This capability enables astronomers to study the formation of the very first galaxies after the Big Bang.'
        ],
        stem: `The student wants to explain the significance of the telescope's infrared capabilities. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'Launched in late 2021, the James Webb Space Telescope is designed to observe the universe primarily in the infrared spectrum.' },
          { label: 'B', html: "Because it observes in the infrared spectrum, the JWST can peer through cosmic dust to study the formation of the universe's earliest galaxies." },
          { label: 'C', html: 'The JWST is able to observe the universe in infrared, which is a type of light that is invisible to the human eye.' },
          { label: 'D', html: 'Astronomers use the James Webb Space Telescope to look at dense cosmic dust clouds and the Big Bang.' }
        ],
        key: 'B',
        explanation: `Choice B explicitly links infrared observation to what it accomplishes (peering through cosmic dust to study the earliest galaxies). Distractors: A states the design without its significance; C adds info not in the notes; D distorts the notes.`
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
          'The Bauhaus school was founded in Germany in 1919 by architect Walter Gropius.',
          "The school's philosophy emphasized the unity of art, craft, and technology.",
          'Bauhaus designs are known for their functionalism, geometric simplicity, and lack of ornamentation.',
          'The school was forced to close in 1933 due to political pressure, but its faculty emigrated globally, spreading its influence.'
        ],
        stem: `The student wants to introduce the core design philosophy of the Bauhaus school to an audience unfamiliar with the movement. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'Founded by Walter Gropius in 1919, the Bauhaus school was forced to close in 1933, but its influence spread globally.' },
          { label: 'B', html: 'The Bauhaus movement is characterized by geometric simplicity and a lack of ornamentation, reflecting a philosophy that united art, craft, and technology.' },
          { label: 'C', html: "Although it was founded in Germany, the Bauhaus school's faculty emigrated globally after its closure in 1933." },
          { label: 'D', html: 'Walter Gropius founded the Bauhaus school in 1919 to teach students about functionalism and geometric simplicity.' }
        ],
        key: 'B',
        explanation: `Choice B cleanly introduces the movement's defining design principles and underlying philosophy in an accessible way for newcomers. Distractors A and C focus on history/closure; D centers on the founder rather than synthesizing the philosophy.`
      }
    ]
  },

  // =========================================================================
  // READING & WRITING — MODULE 2 (UPPER TIER)
  // =========================================================================
  {
    id: 'rw-m2',
    section: 'Reading and Writing',
    sectionNumber: 1,
    moduleNumber: 2,
    tier: 'Upper Tier Adaptive Module',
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
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        passage: `Medieval guilds are often portrayed as monopolistic bodies that stifled economic competition. Yet recent scholarship shows that many guilds standardized product quality, pooled tools, and established training routes that allowed lesser merchants to enter markets otherwise dominated by wealthy elites. Their institutional role was therefore more ______ than the older caricature suggests.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'punitive' },
          { label: 'B', html: 'clandestine' },
          { label: 'C', html: 'facilitative' },
          { label: 'D', html: 'vestigial' }
        ],
        key: 'C',
        explanation: `Clue: guilds "allowed lesser merchants to enter markets," showing a "facilitative" (enabling) institutional role. Traps: A has opposite polarity; B is unsupported; D means remnant/obsolete.`
      },
      {
        number: 2,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Although the biography is praised for its exhaustive use of primary sources, several reviewers have noted that its heavy reliance on the subject's self-congratulatory letters ______ its reliability, since such documents may conceal strategic self-presentation.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'corroborates' },
          { label: 'B', html: 'anticipates' },
          { label: 'C', html: 'amplifies' },
          { label: 'D', html: 'compromises' }
        ],
        key: 'D',
        explanation: `Secondary meaning of "compromise": to weaken or impair. Relying on biased, self-congratulatory letters impairs reliability. Traps: A and C move in the opposite direction; B ignores the context.`
      },
      {
        number: 3,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        passage: `Soil microbiologists expected the measured methane uptake in the restored wetland to remain stable across seasons. After an unseasonal drought, however, sensors recorded emissions several times higher than the site's historical baseline, suggesting that the readings were ______.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'anomalous' },
          { label: 'B', html: 'benign' },
          { label: 'C', html: 'cyclical' },
          { label: 'D', html: 'negligible' }
        ],
        key: 'A',
        explanation: `An unseasonal drought producing readings far above the historical baseline indicates "anomalous" (irregular/deviating) readings. Traps: C implies a regular repeating pattern unsupported here; B and D contradict the sharp spike.`
      },
      {
        number: 4,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `The poem's densely layered allusions to obscure mythological traditions, many of which would have been recognizable only to a small circle of classically trained readers, remain ______ to modern audiences encountering the work without scholarly annotations.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'salutary' },
          { label: 'B', html: 'opaque' },
          { label: 'C', html: 'limpid' },
          { label: 'D', html: 'didactic' }
        ],
        key: 'B',
        explanation: `Obscure allusions encountered without annotations remain "opaque" (hard to understand/impenetrable). Traps: C ("limpid" = crystal clear) is the opposite; A and D ignore the comprehension clue.`
      },
      {
        number: 5,
        domain: 'Craft and Structure',
        skill: 'Text Structure and Purpose',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        passage: `Victorian realist novels are frequently praised for their transparent narration, as though the narrator merely recorded social life without distortion. But such narration often manipulates distance, withholding characters' motives while lavishing attention on objects, thereby producing moral ambiguity rather than simple clarity.`,
        stem: `Which choice best states the main purpose of the text?`,
        choices: [
          { label: 'A', html: 'To argue that Victorian realist novels are less morally serious than critics have claimed' },
          { label: 'B', html: 'To explain how a particular narrative device originated in nineteenth-century fiction' },
          { label: 'C', html: 'To challenge a common assumption about a literary technique by describing its overlooked complexity' },
          { label: 'D', html: "To compare two critical schools' interpretations of Victorian realism" }
        ],
        key: 'C',
        explanation: `The passage complicates the common view that Victorian realist narration is merely transparent by showing how it manipulates distance and creates moral ambiguity. Traps: A distorts moral ambiguity into less seriousness; B invents origins; D invents two schools.`
      },
      {
        number: 6,
        domain: 'Craft and Structure',
        skill: 'Text Structure and Purpose',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        poem: [
          'The boulevard blazes with electric light,',
          'and shopwindows pour their wares onto the street;',
          'yet past the lamps, where older roofs press tight,',
          'the moon remembers lanes without a beat.'
        ],
        stem: `Which choice best states the main purpose of the text?`,
        choices: [
          { label: 'A', html: "To celebrate urban modernity's capacity to transform the night" },
          { label: 'B', html: 'To criticize consumers for crowding commercial streets at night' },
          { label: 'C', html: 'To describe how moonlight improves the appearance of old roofs' },
          { label: 'D', html: 'To juxtapose modern illumination with an older, quieter past' }
        ],
        key: 'D',
        explanation: `The pivot word "yet" shifts from blazing modern electric light and commercial activity to moonlit older roofs and remembered quiet lanes. Traps: A captures only the first two lines; B invents criticism of consumers; C misreads the final image.`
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
            body: `Archaeologists recently uncovered ceramic fragments at a high-altitude site. Because the fragments resemble pottery known from a distant lowland culture, the researchers claim that <span class="underlined-claim">long-distance trade networks existed earlier than previously thought</span>.`
          },
          {
            label: 'Text 2',
            body: `Similar ceramics, however, can result from local imitation of prestigious foreign styles or from later reuse of heirloom objects. Without chemical sourcing that identifies the clay's origin, such artifacts cannot securely demonstrate early exchange.`
          }
        ],
        stem: `Based on the texts, how would the author of Text 2 most likely respond to the underlined claim in Text 1?`,
        choices: [
          { label: 'A', html: 'By rejecting the possibility that the ceramics resemble lowland pottery' },
          { label: 'B', html: 'By arguing that the claim depends on evidence that has not yet been ruled out as locally produced' },
          { label: 'C', html: 'By asserting that chemical sourcing has already disproved the claim' },
          { label: 'D', html: "By agreeing that the ceramics prove early trade but questioning the site's dating" }
        ],
        key: 'B',
        explanation: `Text 2 withholds confirmation until chemical sourcing rules out local imitation or heirloom reuse. Traps: A overstates; C falsely claims chemical sourcing already disproved it; D falsely claims agreement.`
      },
      {
        number: 8,
        domain: 'Information and Ideas',
        skill: 'Central Ideas and Details',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `Although the term "urban desert" suggests that cities are ecologically barren, recent surveys show that vacant lots, roadside plantings, and private gardens can collectively support a surprising diversity of pollinators. These patchy habitats function less like a single reserve and more like a distributed network, allowing species to move and persist across the built environment.`,
        stem: `Which choice best states the main idea of the text?`,
        choices: [
          { label: 'A', html: 'Cities can support pollinator diversity through scattered habitats that form an ecological network.' },
          { label: 'B', html: 'Vacant lots are more valuable to pollinators than gardens or roadside plantings.' },
          { label: 'C', html: 'Urban areas should be converted into a single large nature reserve.' },
          { label: 'D', html: 'Pollinators cannot survive in cities without human-managed reserves.' }
        ],
        key: 'A',
        explanation: `Choice A accurately synthesizes the passage's central claim that scattered urban habitats function as a distributed ecological network supporting pollinators. Traps: B invents a comparison; C contradicts "distributed network"; D is overly absolute.`
      },
      {
        number: 9,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Textual',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `Researchers hypothesize that replacing dark rooftops with reflective surfaces reduces evening air-conditioning demand because reflective roofs lower heat transfer into buildings during the day. To test the hypothesis, they compared energy use in similar buildings with and without reflective coatings over several heat waves.`,
        stem: `Which finding, if true, would most directly support the researchers' hypothesis?`,
        choices: [
          { label: 'A', html: 'Buildings with reflective roofs used less energy for heating during winter mornings.' },
          { label: 'B', html: 'Buildings with reflective roofs were more likely to have installed solar panels.' },
          { label: 'C', html: 'Buildings with reflective roofs showed lower indoor temperatures and reduced air-conditioning use during late-afternoon heat waves.' },
          { label: 'D', html: 'Buildings with reflective roofs were located in neighborhoods with more tree cover.' }
        ],
        key: 'C',
        explanation: `Choice C directly connects reflective roofs to lower indoor temperatures and lower cooling load during heat waves. Traps: A tests winter heating; B and D introduce confounding variables.`
      },
      {
        number: 10,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Textual',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Historians have argued that the expansion of canals in the early nineteenth century directly caused regional markets to become more integrated, pointing to the sharp decline in grain price differences between towns connected by new canals. Critics object that the decline may instead reflect broader improvements in market information, such as the spread of newspapers.`,
        stem: `Which finding, if true, would most directly weaken the historians' claim?`,
        choices: [
          { label: 'A', html: 'Towns connected by canals had larger population growth than towns not connected by canals.' },
          { label: 'B', html: 'Canal construction costs declined after newspapers reported new engineering methods.' },
          { label: 'C', html: 'Grain price differences increased in some towns before any canals were constructed.' },
          { label: 'D', html: 'Towns not connected by canals but with comparable newspaper access showed similar declines in grain price differences.' }
        ],
        key: 'D',
        explanation: `If towns without canals but with comparable newspaper access experienced the same price convergence, then newspapers—not canals—explain the integration, directly weakening the historians' causal claim.`
      },
      {
        number: 11,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Quantitative',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `A water-quality team tested two filtration treatments on two ponds. They predicted that Treatment B would reduce turbidity more effectively than Treatment A in ponds with initially high turbidity.`,
        table: {
          title: 'Pond Turbidity Before and After Filtration Treatment',
          headers: ['Pond', 'Initial Turbidity (NTU)', 'Treatment', 'Final Turbidity (NTU)'],
          rows: [
            ['X', '80', 'A', '60'],
            ['Y', '80', 'B', '35'],
            ['Z', '20', 'B', '18']
          ]
        },
        stem: `Which choice most effectively uses data from the table to complete the statement?<br><br>The prediction is most directly supported by comparing Pond X and Pond Y, because both started with the same high turbidity and ______`,
        choices: [
          { label: 'A', html: 'Pond Y, using Treatment B, ended with a much lower final turbidity than Pond X.' },
          { label: 'B', html: 'Pond Z began with a much lower initial turbidity than Pond X.' },
          { label: 'C', html: 'Pond X used Treatment A while Pond Z used Treatment B.' },
          { label: 'D', html: 'all three ponds showed some reduction in turbidity.' }
        ],
        key: 'A',
        explanation: `Both Pond X and Pond Y started at 80 NTU, and Pond Y (Treatment B) dropped to 35 NTU compared to Pond X's 60 NTU—directly supporting the prediction.`
      },
      {
        number: 12,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Quantitative',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        passage: `An urban climatologist hypothesized that neighborhoods with higher tree canopy experience less variation in surface temperature across a summer day than neighborhoods with little canopy.`,
        table: {
          title: 'Tree Canopy Cover and Daily Surface-Temperature Range by District',
          headers: ['District', 'Tree Canopy Cover (%)', 'Daily Surface-Temperature Range (°C)'],
          rows: [
            ['A', '35', '6.2'],
            ['B', '30', '6.8'],
            ['C', '12', '10.4'],
            ['D', '8', '11.1']
          ]
        },
        stem: `Which choice most effectively uses data from the table to complete the statement?<br><br>The hypothesis is supported by the observation that districts with canopy cover above 25% ______`,
        choices: [
          { label: 'A', html: 'have higher daily temperature ranges than districts with low canopy cover.' },
          { label: 'B', html: 'have temperature ranges below 7°C, whereas districts below 15% canopy have ranges above 10°C.' },
          { label: 'C', html: 'include District C, which has a temperature range of 10.4°C.' },
          { label: 'D', html: 'have canopy cover percentages that are exactly twice their temperature ranges.' }
        ],
        key: 'B',
        explanation: `Districts A (35%) and B (30%) have temperature ranges of 6.2°C and 6.8°C (below 7°C), while Districts C (12%) and D (8%) have ranges of 10.4°C and 11.1°C (above 10°C).`
      },
      {
        number: 13,
        domain: 'Information and Ideas',
        skill: 'Inferences',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `Economists note that price ceilings on staple goods often reduce suppliers' incentive to produce those goods, especially when production costs rise. In Country T, the government has maintained a strict price ceiling on bread during a period of sharply increasing wheat prices. Unless the government subsidizes bakers, therefore, ______`,
        stem: `Which choice most logically completes the text?`,
        choices: [
          { label: 'A', html: 'the government will eliminate the price ceiling.' },
          { label: 'B', html: 'wheat prices will eventually fall below production costs.' },
          { label: 'C', html: 'the supply of bread in Country T is likely to decline.' },
          { label: 'D', html: 'consumers in Country T will stop buying bread.' }
        ],
        key: 'C',
        explanation: `Rising wheat costs under a strict price ceiling erode bakers' incentive to produce bread, making a decline in bread supply the minimal, directly supported inference.`
      },
      {
        number: 14,
        domain: 'Information and Ideas',
        skill: 'Inferences',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Most pollinating insects in Region X are active during daylight, but several native plants bloom only at night and rely on moths. A pesticide applied at dawn degrades by sunset, so it primarily affects day-active insects. If the pesticide is introduced throughout Region X, its effect on pollination will likely depend on whether the plants are ______`,
        stem: `Which choice most logically completes the text?`,
        choices: [
          { label: 'A', html: 'native to Region X rather than introduced.' },
          { label: 'B', html: 'located near agricultural fields rather than forests.' },
          { label: 'C', html: 'day-blooming rather than night-blooming.' },
          { label: 'D', html: 'pollinated by moths rather than by day-active insects.' }
        ],
        key: 'D',
        explanation: `Because the pesticide degrades before sunset and affects day-active insects rather than nocturnal moths, its pollination impact hinges directly on whether a plant relies on moths or day-active pollinators. Trap C is related but less precise than tracking the affected pollinator group.`
      },
      {
        number: 15,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        passage: `The composer's final symphony was performed only once during her ______ audiences found its ending too abrupt.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'lifetime; contemporary' },
          { label: 'B', html: 'lifetime, contemporary' },
          { label: 'C', html: 'lifetime contemporary' },
          { label: 'D', html: 'lifetime, contemporary,' }
        ],
        key: 'A',
        explanation: `A semicolon correctly joins two closely related independent clauses. Traps: B is a comma splice; C is a fused run-on; D adds an extraneous comma.`
      },
      {
        number: 16,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `The archive's collection of early radio scripts, including several unpublished drafts from the 1930s, ______ recently been made available to scholars.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'have' },
          { label: 'B', html: 'has' },
          { label: 'C', html: 'having' },
          { label: 'D', html: 'to have' }
        ],
        key: 'B',
        explanation: `The singular subject "collection" requires the singular auxiliary verb "has." Traps: A agrees with the nearer plural nouns ("scripts"/"drafts"); C and D produce fragments.`
      },
      {
        number: 17,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `The field team had expected the survey to take two ______ unexpected flooding extended the project to nearly a week.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'days but' },
          { label: 'B', html: 'days; but' },
          { label: 'C', html: 'days, but' },
          { label: 'D', html: 'days, but,' }
        ],
        key: 'C',
        explanation: `Two independent clauses joined by the coordinating conjunction "but" require a comma directly before "but." Traps: A omits the comma; B misuses a semicolon before a coordinating conjunction; D adds an unnecessary comma after "but."`
      },
      {
        number: 18,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        passage: `Neither the preliminary sketches nor the field note ______ sufficient evidence for the committee's conclusion about the site's age.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'provide' },
          { label: 'B', html: 'providing' },
          { label: 'C', html: 'to provide' },
          { label: 'D', html: 'provides' }
        ],
        key: 'D',
        explanation: `In a "neither...nor" subject, the verb agrees with the nearer noun—here, the singular "field note"—requiring "provides." Traps: A is plural; B and C create fragments.`
      },
      {
        number: 19,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `The journal's editorial, which had originally been drafted as a response to several anonymous ______ a far more cautious position than the one the author later defended in private correspondence.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'letters adopted' },
          { label: 'B', html: 'letters, adopted,' },
          { label: 'C', html: 'letters adopted,' },
          { label: 'D', html: 'letters, adopted' }
        ],
        key: 'D',
        explanation: `The nonrestrictive clause beginning ", which had originally been drafted..." must close with a matching comma after "letters" before the main verb "adopted." Traps: A omits the closing comma; B inserts an illegal comma between verb and object; C places the comma after the verb.`
      },
      {
        number: 20,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `______ for nearly a century, the manuscript was finally made accessible to researchers last spring.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'Suppressed' },
          { label: 'B', html: 'Having suppressed' },
          { label: 'C', html: 'The society suppressed it' },
          { label: 'D', html: 'It was suppressed' }
        ],
        key: 'A',
        explanation: `The passive past participle "Suppressed" logically modifies the subject immediately following the comma ("the manuscript"). Traps: B implies the manuscript did the suppressing; C and D create comma splices.`
      },
      {
        number: 21,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `The ______ is now being challenged by researchers studying regional food systems.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'assumption, that volcanic winters inevitably trigger widespread crop failure,' },
          { label: 'B', html: 'assumption that volcanic winters inevitably trigger widespread crop failure' },
          { label: 'C', html: 'assumption, that volcanic winters inevitably trigger widespread crop failure' },
          { label: 'D', html: 'assumption that volcanic winters inevitably trigger widespread crop failure,' }
        ],
        key: 'B',
        explanation: `The essential noun-complement clause ("that volcanic winters inevitably trigger widespread crop failure") specifies which assumption is meant and takes no commas before or after it.`
      },
      {
        number: 22,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        passage: `The excavation was scheduled to last only three weeks. ______, the discovery of an untouched burial chamber extended the project for several months.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'However' },
          { label: 'B', html: 'Therefore' },
          { label: 'C', html: 'For example' },
          { label: 'D', html: 'Likewise' }
        ],
        key: 'A',
        explanation: `The unexpected extension to several months contrasts with the original three-week schedule, requiring "However."`
      },
      {
        number: 23,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        passage: `Early critics dismissed the composer's symphonies as overly ornate. Later scholars, by contrast, have argued that their dense orchestration anticipates twentieth-century experimentation. ______, the composer's reputation has undergone a substantial reassessment.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'Nevertheless' },
          { label: 'B', html: 'Consequently' },
          { label: 'C', html: 'For instance' },
          { label: 'D', html: 'Previously' }
        ],
        key: 'B',
        explanation: `The reassessment of the composer's reputation is a direct result of later scholars' re-evaluation, calling for "Consequently."`
      },
      {
        number: 24,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Medium/Hard',
        type: 'mc',
        pretest: false,
        passage: `The archive's digitization project has made thousands of rare documents accessible to the public. ______, it has reduced the need for researchers to handle fragile originals, thereby helping preserve them.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'Conversely' },
          { label: 'B', html: 'Nevertheless' },
          { label: 'C', html: 'Indeed' },
          { label: 'D', html: 'Instead' }
        ],
        key: 'C',
        explanation: `The second sentence reinforces and extends the positive impact introduced in the first sentence, making "Indeed" the only fitting transition. Traps A, B, and D all signal contrast or replacement.`
      },
      {
        number: 25,
        domain: 'Expression of Ideas',
        skill: 'Rhetorical Synthesis',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        notesIntro: 'While researching a topic, a student has taken the following notes:',
        notes: [
          'The rioplatense tango developed in the late 1800s in Buenos Aires and Montevideo.',
          'It blended African rhythmic patterns, European melodies, and local poetic forms.',
          'Early tango was performed in working-class venues such as warehouses and courtyards.',
          'By the 1910s, tango had become fashionable in Parisian salons, where it was adapted for elite audiences.'
        ],
        stem: `The student wants to emphasize a difference between tango's early and later performance settings. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'Although early tango was performed in working-class venues, by the 1910s it had been adapted for fashionable Parisian salons.' },
          { label: 'B', html: 'Tango developed in the late 1800s in Buenos Aires and Montevideo and blended African, European, and local influences.' },
          { label: 'C', html: "Tango's blend of African rhythmic patterns and European melodies helped it become popular in Paris by the 1910s." },
          { label: 'D', html: 'The rioplatense tango originated in the late 1800s and included local poetic forms.' }
        ],
        key: 'A',
        explanation: `Choice A directly contrasts working-class early venues with fashionable Parisian salons in the 1910s. Traps B and D include no contrast; C addresses popularity rather than comparing settings.`
      },
      {
        number: 26,
        domain: 'Expression of Ideas',
        skill: 'Rhetorical Synthesis',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        notesIntro: 'While researching a topic, a student has taken the following notes:',
        notes: [
          'In 1923, astronomer Edwin Hubble measured the distance to the Andromeda Nebula using Cepheid variable stars.',
          'His measurement showed that Andromeda lay far outside the Milky Way.',
          "Before Hubble's result, many astronomers thought the Milky Way comprised the entire universe.",
          'The finding transformed astronomical estimates of the scale of the cosmos.'
        ],
        stem: `The student wants to explain the significance of Hubble's measurement. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'Hubble measured the distance to Andromeda using Cepheid variable stars in 1923.' },
          { label: 'B', html: "Hubble's 1923 measurement showed that Andromeda was far outside the Milky Way, transforming estimates of the universe's scale." },
          { label: 'C', html: "Before Hubble's result, many astronomers believed the Milky Way comprised the entire universe." },
          { label: 'D', html: 'Cepheid variable stars allowed Hubble to measure astronomical distances more accurately.' }
        ],
        key: 'B',
        explanation: `Choice B presents both the finding and its transformative significance for understanding the universe's scale. Traps A and D focus only on method; C gives only background.`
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
          'The Arts and Crafts movement emerged in Britain in the late 19th century.',
          'It reacted against industrial mass production by emphasizing handcraft, honest materials, and visible construction.',
          'The movement influenced architecture, furniture, textiles, and book design.',
          'Although it criticized industrial capitalism, its handmade objects were often too expensive for most workers.'
        ],
        stem: `The student wants to introduce the movement's central contradiction to an audience unfamiliar with it. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'The Arts and Crafts movement emerged in late 19th-century Britain and influenced architecture, furniture, textiles, and book design.' },
          { label: 'B', html: 'The Arts and Crafts movement criticized industrial capitalism and emphasized handcraft, honest materials, and visible construction.' },
          { label: 'C', html: 'Emphasizing handcraft and honest materials in reaction against industrial mass production, the Arts and Crafts movement nonetheless produced objects that many workers could not afford.' },
          { label: 'D', html: 'Reacting against industrial mass production, the Arts and Crafts movement influenced architecture, furniture, textiles, and book design.' }
        ],
        key: 'C',
        explanation: `Choice C introduces the movement's defining stance against industrial mass production and pairs it with the central contradiction—its handmade goods were unaffordable for most workers.`
      }
    ]
  },

  // =========================================================================
  // MATH — MODULE 1
  // =========================================================================
  {
    id: 'math-m1',
    section: 'Math',
    sectionNumber: 2,
    moduleNumber: 1,
    tier: 'Baseline Routing Module',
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
        skill: 'Linear Equations in One Variable',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        stem: `If <span class="math">3<i>x</i> &minus; 7 = 14</span>, what is the value of <span class="math"><i>x</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">3</span>' },
          { label: 'B', html: '<span class="math">7</span>' },
          { label: 'C', html: '<span class="math">21</span>' },
          { label: 'D', html: '<span class="math">63</span>' }
        ],
        key: 'B',
        explanation: `Add 7 to both sides to get 3x = 21, then divide by 3 to get x = 7. Error models: A divides incorrectly; C stops at 3x = 21; D multiplies 21 by 3.`
      },
      {
        number: 2,
        domain: 'Algebra',
        skill: 'Equivalent Linear Expressions',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        stem: `Which of the following is equivalent to <span class="math">2(<i>x</i> + 4) &minus; 3<i>x</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;<i>x</i> + 8</span>' },
          { label: 'B', html: '<span class="math">&minus;<i>x</i> + 4</span>' },
          { label: 'C', html: '<span class="math"><i>x</i> + 8</span>' },
          { label: 'D', html: '<span class="math">5<i>x</i> + 8</span>' }
        ],
        key: 'A',
        explanation: `Distribute 2 to obtain 2x + 8 &minus; 3x, then combine like terms to get &minus;x + 8. Error models: B forgets to distribute 2 to 4; C makes a sign error on 2x &minus; 3x; D adds 3x instead of subtracting.`
      },
      {
        number: 3,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Rates and Proportions',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        stem: `A car travels at a constant speed of 60 miles per hour. How many miles does the car travel in 2.5 hours?`,
        choices: [
          { label: 'A', html: '<span class="math">120</span>' },
          { label: 'B', html: '<span class="math">150</span>' },
          { label: 'C', html: '<span class="math">180</span>' },
          { label: 'D', html: '<span class="math">240</span>' }
        ],
        key: 'B',
        explanation: `Distance = rate × time = 60 × 2.5 = 150 miles. Error models: A uses 2 hours; C uses 3 hours; D uses 4 hours.`
      },
      {
        number: 4,
        domain: 'Geometry and Trigonometry',
        skill: 'Right Triangles and Pythagorean Theorem',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        stem: `In a right triangle, the lengths of the two legs are 5 and 12. What is the length of the hypotenuse?`,
        choices: [
          { label: 'A', html: '<span class="math">13</span>' },
          { label: 'B', html: '<span class="math">17</span>' },
          { label: 'C', html: '<span class="math">60</span>' },
          { label: 'D', html: '<span class="math">169</span>' }
        ],
        key: 'A',
        explanation: `By the Pythagorean theorem, c² = 5² + 12² = 25 + 144 = 169, so c = 13. Error models: B adds 5 + 12; C multiplies 5 × 12; D forgets to take the square root of 169.`
      },
      {
        number: 5,
        domain: 'Algebra',
        skill: 'Linear Equations in One Variable',
        difficulty: 'Easy',
        type: 'spr',
        pretest: false,
        stem: `If <span class="math"><span class="frac"><span class="num">1</span><span class="den">2</span></span><i>x</i> + 4 = 10</span>, what is the value of <span class="math"><i>x</i></span>?`,
        key: '12',
        acceptedAnswers: ['12'],
        explanation: `Subtract 4 from both sides to get (1/2)x = 6, then multiply both sides by 2 to get x = 12. Error model: stopping at 6 without multiplying by 2.`
      },
      {
        number: 6,
        domain: 'Advanced Math',
        skill: 'Equivalent Expressions and Exponents',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        stem: `Which of the following is equivalent to <span class="math">(<i>x</i><sup>3</sup>)<sup>2</sup> &middot; <i>x</i><sup>4</sup></span>?`,
        choices: [
          { label: 'A', html: '<span class="math"><i>x</i><sup>9</sup></span>' },
          { label: 'B', html: '<span class="math"><i>x</i><sup>10</sup></span>' },
          { label: 'C', html: '<span class="math"><i>x</i><sup>14</sup></span>' },
          { label: 'D', html: '<span class="math"><i>x</i><sup>24</sup></span>' }
        ],
        key: 'B',
        explanation: `(x³)² = x⁶, and x⁶ · x⁴ = x^(6+4) = x¹⁰. Error models: A adds 3+2+4=9; C computes (3+4)×2=14; D multiplies 3×2×4=24.`
      },
      {
        number: 7,
        domain: 'Algebra',
        skill: 'Linear Functions and Slope',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        stem: `The line graphed in the <span class="math"><i>xy</i></span>-plane passes through the points <span class="math">(0, 5)</span> and <span class="math">(2, 9)</span>. What is the slope of the line?`,
        choices: [
          { label: 'A', html: '<span class="math">2</span>' },
          { label: 'B', html: '<span class="math">3</span>' },
          { label: 'C', html: '<span class="math">4</span>' },
          { label: 'D', html: '<span class="math">5</span>' }
        ],
        key: 'A',
        explanation: `Slope m = (9 &minus; 5) / (2 &minus; 0) = 4 / 2 = 2. Error models: C uses rise without dividing by run; D confuses slope with the y-intercept 5.`
      },
      {
        number: 8,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Percentages',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        stem: `A survey of 200 students found that 40% prefer online classes, while the rest prefer in-person classes. How many students prefer in-person classes?`,
        choices: [
          { label: 'A', html: '<span class="math">80</span>' },
          { label: 'B', html: '<span class="math">120</span>' },
          { label: 'C', html: '<span class="math">140</span>' },
          { label: 'D', html: '<span class="math">160</span>' }
        ],
        key: 'B',
        explanation: `If 40% prefer online, then 60% prefer in-person: 0.60 × 200 = 120 students. Error model: A computes the 40% who prefer online classes (80).`
      },
      {
        number: 9,
        domain: 'Algebra',
        skill: 'Systems of Two Linear Equations',
        difficulty: 'Medium',
        type: 'spr',
        pretest: false,
        stem: `If the system of equations <span class="math">2<i>x</i> + 3<i>y</i> = 12</span> and <span class="math">4<i>x</i> + 6<i>y</i> = <i>k</i></span> has infinitely many solutions, what is the value of <span class="math"><i>k</i></span>?`,
        key: '24',
        acceptedAnswers: ['24'],
        explanation: `For infinitely many solutions, the two equations must be equivalent. Since 4x + 6y = 2(2x + 3y), k must equal 2(12) = 24. Error model: setting k = 12 without scaling the constant.`
      },
      {
        number: 10,
        domain: 'Advanced Math',
        skill: 'Quadratic Functions in Vertex Form',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        stem: `The function <span class="math"><i>f</i>(<i>x</i>) = (<i>x</i> &minus; 3)<sup>2</sup> + 4</span> is defined for all real numbers <span class="math"><i>x</i></span>. What is the minimum value of <span class="math"><i>f</i>(<i>x</i>)</span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;4</span>' },
          { label: 'B', html: '<span class="math">&minus;3</span>' },
          { label: 'C', html: '<span class="math">3</span>' },
          { label: 'D', html: '<span class="math">4</span>' }
        ],
        key: 'D',
        explanation: `In vertex form a(x &minus; h)² + k with a = 1 > 0, the vertex is (3, 4), so the minimum value of f(x) is k = 4. Error models: A flips the sign of k; B and C use the x-coordinate of the vertex.`
      },
      {
        number: 11,
        domain: 'Geometry and Trigonometry',
        skill: 'Circles in the Coordinate Plane',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        stem: `A circle in the <span class="math"><i>xy</i></span>-plane has its center at <span class="math">(2, &minus;3)</span> and a radius of <span class="math">5</span>. Which of the following represents the equation of this circle?`,
        choices: [
          { label: 'A', html: '<span class="math">(<i>x</i> &minus; 2)<sup>2</sup> + (<i>y</i> + 3)<sup>2</sup> = 5</span>' },
          { label: 'B', html: '<span class="math">(<i>x</i> + 2)<sup>2</sup> + (<i>y</i> &minus; 3)<sup>2</sup> = 5</span>' },
          { label: 'C', html: '<span class="math">(<i>x</i> &minus; 2)<sup>2</sup> + (<i>y</i> + 3)<sup>2</sup> = 25</span>' },
          { label: 'D', html: '<span class="math">(<i>x</i> + 2)<sup>2</sup> + (<i>y</i> &minus; 3)<sup>2</sup> = 25</span>' }
        ],
        key: 'C',
        explanation: `Standard circle form is (x &minus; h)² + (y &minus; k)² = r². Substituting (h, k) = (2, &minus;3) and r = 5 yields (x &minus; 2)² + (y + 3)² = 25. Error models: A and B forget to square r; B and D invert signs.`
      },
      {
        number: 12,
        domain: 'Algebra',
        skill: 'Linear Inequalities',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        stem: `If <span class="math">5 &minus; 2<i>x</i> &gt; 15</span>, which of the following represents the solution set?`,
        choices: [
          { label: 'A', html: '<span class="math"><i>x</i> &gt; &minus;5</span>' },
          { label: 'B', html: '<span class="math"><i>x</i> &lt; &minus;5</span>' },
          { label: 'C', html: '<span class="math"><i>x</i> &gt; 5</span>' },
          { label: 'D', html: '<span class="math"><i>x</i> &lt; 5</span>' }
        ],
        key: 'B',
        explanation: `Subtract 5 to get &minus;2x > 10, then divide by &minus;2 and reverse the inequality sign to get x < &minus;5. Error model: A forgets to flip the inequality sign when dividing by a negative number.`
      },
      {
        number: 13,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Scatterplots and Lines of Best Fit',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        stem: `A scatterplot shows the relationship between the number of hours studied and the score on a math test. The line of best fit is <span class="math"><i>y</i> = 5<i>x</i> + 60</span>. Based on the line of best fit, what is the predicted score for a student who studied for 8 hours?`,
        choices: [
          { label: 'A', html: '<span class="math">40</span>' },
          { label: 'B', html: '<span class="math">65</span>' },
          { label: 'C', html: '<span class="math">100</span>' },
          { label: 'D', html: '<span class="math">140</span>' }
        ],
        key: 'C',
        explanation: `Substitute x = 8 into y = 5x + 60: y = 5(8) + 60 = 40 + 60 = 100. Error models: A omits the y-intercept 60; B computes 5 + 60.`
      },
      {
        number: 14,
        domain: 'Advanced Math',
        skill: 'Quadratic Equations',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        stem: `If <span class="math"><i>x</i><sup>2</sup> &minus; 5<i>x</i> + 6 = 0</span>, what is the sum of the solutions?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;5</span>' },
          { label: 'B', html: '<span class="math">&minus;2</span>' },
          { label: 'C', html: '<span class="math">2</span>' },
          { label: 'D', html: '<span class="math">5</span>' }
        ],
        key: 'D',
        explanation: `Factor as (x &minus; 2)(x &minus; 3) = 0, giving roots 2 and 3 whose sum is 5 (or directly via &minus;b/a = 5/1 = 5). Error models: A forgets the negative sign in &minus;b/a; C chooses a single root instead of their sum.`
      },
      {
        number: 15,
        domain: 'Algebra',
        skill: 'Linear Models in Context',
        difficulty: 'Medium',
        type: 'spr',
        pretest: false,
        stem: `A plumber charges a flat fee of $50 plus $40 per hour of work. If the total bill was $210, how many hours did the plumber work?`,
        key: '4',
        acceptedAnswers: ['4'],
        explanation: `Set up 50 + 40h = 210. Subtract 50 to get 40h = 160, then divide by 40 to obtain h = 4 hours. Error model: dividing 210 directly by 40 without subtracting the flat fee.`
      },
      {
        number: 16,
        domain: 'Advanced Math',
        skill: 'Discriminant of Quadratics',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The function <span class="math"><i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> + <i>kx</i> + 9</span>, where <span class="math"><i>k</i></span> is a constant, has exactly one real zero. Which of the following could be the value of <span class="math"><i>k</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">2</span>' },
          { label: 'B', html: '<span class="math">3</span>' },
          { label: 'C', html: '<span class="math">6</span>' },
          { label: 'D', html: '<span class="math">9</span>' }
        ],
        key: 'C',
        explanation: `A quadratic has exactly one real zero when its discriminant b² &minus; 4ac = 0. Here k² &minus; 4(1)(9) = 0, so k² = 36 and k = ±6. Among the choices, 6 is correct.`
      },
      {
        number: 17,
        domain: 'Geometry and Trigonometry',
        skill: 'Special Right Triangles',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In triangle <span class="math"><i>ABC</i></span>, the measure of angle <span class="math"><i>A</i></span> is <span class="math">30&deg;</span> and the measure of angle <span class="math"><i>B</i></span> is <span class="math">60&deg;</span>. If the length of side <span class="math"><i>BC</i></span> is <span class="math">4</span>, what is the length of side <span class="math"><i>AB</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">8</span>' },
          { label: 'B', html: '<span class="math">4<span class="rad"><span class="rad-inner">3</span></span></span>' },
          { label: 'C', html: '<span class="math">4<span class="rad"><span class="rad-inner">2</span></span></span>' },
          { label: 'D', html: '<span class="math">4</span>' }
        ],
        key: 'A',
        explanation: `Angle C = 180° &minus; 30° &minus; 60° = 90°, forming a 30°-60°-90° triangle. Side BC is opposite 30° (length x = 4), and hypotenuse AB is opposite 90° (length 2x = 8). Error model: B gives side AC (4√3).`
      },
      {
        number: 18,
        domain: 'Advanced Math',
        skill: 'Equivalent Algebraic Equations',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The equation <span class="math"><i>ax</i> + 3 = 2<i>x</i> + <i>b</i></span> has infinitely many solutions. If <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are constants, what is the value of <span class="math"><i>a</i> + <i>b</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">2</span>' },
          { label: 'B', html: '<span class="math">3</span>' },
          { label: 'C', html: '<span class="math">5</span>' },
          { label: 'D', html: 'It cannot be determined from the information given.' }
        ],
        key: 'C',
        explanation: `For infinitely many solutions, matching coefficients and constants requires a = 2 and b = 3, so a + b = 5. Error model: D mistakes infinitely many x-solutions for indeterminable constants.`
      },
      {
        number: 19,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Inference and Margin of Error',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        stem: `A researcher surveyed a random sample of 500 residents in a city of 50,000 to determine support for a new public transit initiative. The survey found that 60% of the sampled residents supported the initiative, with a margin of error of 4%. Which of the following is the most appropriate conclusion?`,
        choices: [
          { label: 'A', html: 'Exactly 60% of all residents in the city support the initiative.' },
          { label: 'B', html: 'Between 56% and 64% of all residents in the city support the initiative.' },
          { label: 'C', html: 'It is plausible that between 56% and 64% of all residents in the city support the initiative.' },
          { label: 'D', html: 'Between 28,000 and 32,000 residents in the city support the initiative.' }
        ],
        key: 'C',
        explanation: `Margin of error defines a plausible interval (60% ± 4% = 56% to 64%) for the population parameter, never an absolute certainty. Distractors A, B, and D overstate statistical certainty.`
      },
      {
        number: 20,
        domain: 'Advanced Math',
        skill: 'Radical Equations and Extraneous Solutions',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `If <span class="math"><span class="rad"><span class="rad-inner"><i>x</i> + 5</span></span> = <i>x</i> &minus; 1</span>, what is the value of <span class="math"><i>x</i></span>?`,
        key: '4',
        acceptedAnswers: ['4'],
        explanation: `Square both sides: x + 5 = x² &minus; 2x + 1, so x² &minus; 3x &minus; 4 = 0, giving (x &minus; 4)(x + 1) = 0 → x = 4 or x = &minus;1. Checking x = &minus;1 yields √4 = &minus;2 (false, extraneous). Checking x = 4 yields √9 = 3 (true). Thus x = 4.`
      },
      {
        number: 21,
        domain: 'Geometry and Trigonometry',
        skill: 'Sector Area and Radians',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        stem: `A sector of a circle has a central angle of <span class="math"><span class="frac"><span class="num">&pi;</span><span class="den">3</span></span></span> radians and an area of <span class="math">12&pi;</span>. What is the radius of the circle?`,
        choices: [
          { label: 'A', html: '<span class="math">6</span>' },
          { label: 'B', html: '<span class="math">6<span class="rad"><span class="rad-inner">2</span></span></span>' },
          { label: 'C', html: '<span class="math">12</span>' },
          { label: 'D', html: '<span class="math">12<span class="rad"><span class="rad-inner">2</span></span></span>' }
        ],
        key: 'B',
        explanation: `Sector area A = (1/2)r²θ. Substituting gives 12π = (1/2)r²(π/3) = r²π/6, so r² = 72 and r = √72 = 6√2. Error model: A forgets the factor of 2 and solves r² = 36.`
      },
      {
        number: 22,
        domain: 'Algebra',
        skill: 'Function Evaluation and Linear Equations',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `Let the function <span class="math"><i>g</i></span> be defined by <span class="math"><i>g</i>(<i>x</i>) = 4<i>x</i> &minus; 3</span>. If <span class="math"><i>g</i>(2<i>a</i>) = 3<i>g</i>(<i>a</i>) + 2</span>, what is the value of <span class="math"><i>a</i></span>?`,
        key: '1',
        acceptedAnswers: ['1'],
        explanation: `g(2a) = 4(2a) &minus; 3 = 8a &minus; 3, and 3g(a) + 2 = 3(4a &minus; 3) + 2 = 12a &minus; 7. Setting 8a &minus; 3 = 12a &minus; 7 gives 4 = 4a, so a = 1. Error model: assuming g(2a) = 2g(a).`
      }
    ]
  },

  // =========================================================================
  // MATH — MODULE 2 (UPPER TIER)
  // =========================================================================
  {
    id: 'math-m2',
    section: 'Math',
    sectionNumber: 2,
    moduleNumber: 2,
    tier: 'Upper Tier Adaptive Module',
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
        skill: 'Linear Equations in One Variable',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        stem: `If <span class="math">4<i>x</i> + 9 = 2<i>x</i> + 17</span>, what is the value of <span class="math"><i>x</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">4</span>' },
          { label: 'B', html: '<span class="math">8</span>' },
          { label: 'C', html: '<span class="math">13</span>' },
          { label: 'D', html: '<span class="math">21</span>' }
        ],
        key: 'A',
        explanation: `Subtract 2x and 9 from both sides to get 2x = 8, so x = 4. Error model: B stops at 2x = 8.`
      },
      {
        number: 2,
        domain: 'Algebra',
        skill: 'Linear Functions',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        stem: `The graph of the linear function <span class="math"><i>h</i></span> has a slope of <span class="math">3</span>, and <span class="math"><i>h</i>(2) = 7</span>. What is the value of <span class="math"><i>h</i>(5)</span>?`,
        choices: [
          { label: 'A', html: '<span class="math">13</span>' },
          { label: 'B', html: '<span class="math">16</span>' },
          { label: 'C', html: '<span class="math">19</span>' },
          { label: 'D', html: '<span class="math">22</span>' }
        ],
        key: 'B',
        explanation: `From x = 2 to x = 5, Δx = 3. With slope 3, Δy = 3 × 3 = 9, so h(5) = 7 + 9 = 16. Error models: A adds only 2 slope steps; C and D overextend.`
      },
      {
        number: 3,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Rates and Proportional Reasoning',
        difficulty: 'Easy',
        type: 'mc',
        pretest: false,
        stem: `A machine fills 240 bottles in 8 minutes. At the same rate, how many minutes will it take to fill 900 bottles?`,
        choices: [
          { label: 'A', html: '<span class="math">30</span>' },
          { label: 'B', html: '<span class="math">36</span>' },
          { label: 'C', html: '<span class="math">40</span>' },
          { label: 'D', html: '<span class="math">45</span>' }
        ],
        key: 'A',
        explanation: `The rate is 240 / 8 = 30 bottles per minute. To fill 900 bottles takes 900 / 30 = 30 minutes.`
      },
      {
        number: 4,
        domain: 'Advanced Math',
        skill: 'Laws of Exponents',
        difficulty: 'Easy/Medium',
        type: 'mc',
        pretest: false,
        stem: `Which expression is equivalent to <span class="math"><span class="frac"><span class="num">(2<i>x</i><sup>2</sup><i>y</i><sup>3</sup>)<sup>3</sup></span><span class="den">4<i>xy</i><sup>2</sup></span></span></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">2<i>x</i><sup>5</sup><i>y</i><sup>6</sup></span>' },
          { label: 'B', html: '<span class="math">2<i>x</i><sup>6</sup><i>y</i><sup>7</sup></span>' },
          { label: 'C', html: '<span class="math">4<i>x</i><sup>5</sup><i>y</i><sup>7</sup></span>' },
          { label: 'D', html: '<span class="math">2<i>x</i><sup>5</sup><i>y</i><sup>7</sup></span>' }
        ],
        key: 'D',
        explanation: `Numerator: (2x²y³)³ = 8x⁶y⁹. Dividing by 4xy² gives (8/4)x^(6&minus;1)y^(9&minus;2) = 2x⁵y⁷. Error models: A mis-subtracts y exponent; B forgets to subtract x¹; C miscalculates 8/4.`
      },
      {
        number: 5,
        domain: 'Geometry and Trigonometry',
        skill: 'Right Triangle Trigonometry',
        difficulty: 'Easy/Medium',
        type: 'mc',
        pretest: false,
        stem: `In right triangle <span class="math"><i>ABC</i></span>, angle <span class="math"><i>C</i></span> is <span class="math">90&deg;</span>, and <span class="math">cos <i>A</i> = <span class="frac"><span class="num">24</span><span class="den">25</span></span></span>. What is <span class="math">sin <i>A</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math"><span class="frac"><span class="num">7</span><span class="den">25</span></span></span>' },
          { label: 'B', html: '<span class="math"><span class="frac"><span class="num">24</span><span class="den">25</span></span></span>' },
          { label: 'C', html: '<span class="math"><span class="frac"><span class="num">25</span><span class="den">24</span></span></span>' },
          { label: 'D', html: '<span class="math"><span class="frac"><span class="num">25</span><span class="den">7</span></span></span>' }
        ],
        key: 'A',
        explanation: `Using the 7-24-25 Pythagorean triple (or sin²A + cos²A = 1), opposite leg = √(25² &minus; 24²) = 7, so sin A = 7/25. Error models: B repeats cosine; C and D take reciprocals.`
      },
      {
        number: 6,
        domain: 'Algebra',
        skill: 'Systems of Linear Equations in Context',
        difficulty: 'Medium',
        type: 'spr',
        pretest: false,
        stem: `At a caf&eacute;, 3 teas and 2 coffees cost $18. A tea costs $1 more than a coffee. What is the total cost, in dollars, of 5 teas and 1 coffee?`,
        key: '23',
        acceptedAnswers: ['23'],
        explanation: `Let c = coffee price and t = c + 1. Then 3(c + 1) + 2c = 18 → 5c + 3 = 18 → c = 3 and t = 4. Thus 5 teas and 1 coffee cost 5(4) + 1(3) = 23 dollars.`
      },
      {
        number: 7,
        domain: 'Advanced Math',
        skill: 'Exponential Growth Models',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        stem: `A population model is <span class="math"><i>P</i>(<i>t</i>) = 1200(1.04)<sup><i>t</i></sup></span>, where <span class="math"><i>t</i></span> is years. Which statement best interprets the factor <span class="math">1.04</span>?`,
        choices: [
          { label: 'A', html: 'The population decreases by 4% each year.' },
          { label: 'B', html: 'The population increases by 4% each year.' },
          { label: 'C', html: 'The population increases by 1.04 people each year.' },
          { label: 'D', html: 'The population is multiplied by 0.04 each year.' }
        ],
        key: 'B',
        explanation: `A growth factor of 1.04 = 1 + 0.04 indicates a 4% annual increase. Error models: A flips direction; C confuses factor with linear increment; D confuses growth rate with multiplier.`
      },
      {
        number: 8,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Conditional Probability from Two-Way Tables',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        table: {
          title: 'Preferred Elective by Grade (200 Students)',
          headers: ['Grade', 'Music', 'Art'],
          rows: [
            ['Grade 9', '40', '60'],
            ['Grade 12', '70', '30']
          ]
        },
        stem: `A survey of 200 students recorded preferred elective, by grade, as shown in the table. If a student who prefers Art is selected at random from this survey, what is the probability that the student is in Grade 9?`,
        choices: [
          { label: 'A', html: '<span class="math"><span class="frac"><span class="num">3</span><span class="den">10</span></span></span>' },
          { label: 'B', html: '<span class="math"><span class="frac"><span class="num">1</span><span class="den">3</span></span></span>' },
          { label: 'C', html: '<span class="math"><span class="frac"><span class="num">2</span><span class="den">3</span></span></span>' },
          { label: 'D', html: '<span class="math"><span class="frac"><span class="num">3</span><span class="den">4</span></span></span>' }
        ],
        key: 'C',
        explanation: `Restrict the denominator to students who prefer Art: 60 + 30 = 90. Of those, 60 are in Grade 9, giving 60/90 = 2/3. Error models: A uses 200 as denominator (60/200 = 3/10); B finds Grade 12 given Art.`
      },
      {
        number: 9,
        domain: 'Geometry and Trigonometry',
        skill: 'Sector Area and Radians',
        difficulty: 'Medium',
        type: 'spr',
        pretest: true,
        stem: `A sector of a circle has central angle <span class="math"><span class="frac"><span class="num">&pi;</span><span class="den">3</span></span></span> radians and area <span class="math">6&pi;</span>. What is the radius of the circle?`,
        key: '6',
        acceptedAnswers: ['6'],
        explanation: `Using A = (1/2)r²θ: 6π = (1/2)r²(π/3) = r²π/6, so r² = 36 and r = 6. Error model: giving diameter (12) or forgetting the 1/2 factor.`
      },
      {
        number: 10,
        domain: 'Algebra',
        skill: 'Linear Equations with Infinitely Many Solutions',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        stem: `If <span class="math">2(<i>ax</i> + 3) = 6<i>x</i> + <i>b</i></span> has infinitely many solutions, where <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are constants, what is the value of <span class="math"><i>b</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">2</span>' },
          { label: 'B', html: '<span class="math">3</span>' },
          { label: 'C', html: '<span class="math">4</span>' },
          { label: 'D', html: '<span class="math">6</span>' }
        ],
        key: 'D',
        explanation: `Expanding the left side gives 2ax + 6 = 6x + b. Matching constant terms yields b = 6 (and matching x-terms gives a = 3). Error model: B solves for a instead of b.`
      },
      {
        number: 11,
        domain: 'Advanced Math',
        skill: 'Vertex and Minimum of a Quadratic',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        stem: `The function <span class="math"><i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> &minus; 8<i>x</i> + <i>k</i></span>, where <span class="math"><i>k</i></span> is a constant, has a minimum value of <span class="math">5</span>. What is the value of <span class="math"><i>k</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">5</span>' },
          { label: 'B', html: '<span class="math">13</span>' },
          { label: 'C', html: '<span class="math">21</span>' },
          { label: 'D', html: '<span class="math">37</span>' }
        ],
        key: 'C',
        explanation: `Complete the square: f(x) = (x &minus; 4)² &minus; 16 + k. The minimum value occurs at x = 4 and equals k &minus; 16 = 5, so k = 21. Error models: A repeats 5; B uses &minus;8 instead of &minus;16.`
      },
      {
        number: 12,
        domain: 'Algebra',
        skill: 'Linear Combinations of Systems',
        difficulty: 'Medium',
        type: 'mc',
        pretest: false,
        stem: `If <span class="math">5<i>x</i> &minus; 2<i>y</i> = 9</span> and <span class="math">2<i>x</i> + <i>y</i> = 12</span>, what is the value of <span class="math">7<i>x</i> &minus; <i>y</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">9</span>' },
          { label: 'B', html: '<span class="math">21</span>' },
          { label: 'C', html: '<span class="math">33</span>' },
          { label: 'D', html: '<span class="math">45</span>' }
        ],
        key: 'B',
        explanation: `Add the two equations directly: (5x &minus; 2y) + (2x + y) = 9 + 12 → 7x &minus; y = 21.`
      },
      {
        number: 13,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Mean and Median',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `The mean of five test scores is 12. Four scores are 8, 10, 14, and 16, and the median of all five scores is 12. What is the fifth score?`,
        key: '12',
        acceptedAnswers: ['12'],
        explanation: `Total sum of all five scores is 5 × 12 = 60. The four known scores sum to 8 + 10 + 14 + 16 = 48, so the fifth score is 60 &minus; 48 = 12, which also places 12 squarely in the middle as the median.`
      },
      {
        number: 14,
        domain: 'Geometry and Trigonometry',
        skill: 'Completing the Square for Circles',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `Which equation represents the circle <span class="math"><i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> &minus; 6<i>x</i> + 4<i>y</i> = 3</span> in standard form?`,
        choices: [
          { label: 'A', html: '<span class="math">(<i>x</i> + 3)<sup>2</sup> + (<i>y</i> &minus; 2)<sup>2</sup> = 4</span>' },
          { label: 'B', html: '<span class="math">(<i>x</i> + 3)<sup>2</sup> + (<i>y</i> &minus; 2)<sup>2</sup> = 16</span>' },
          { label: 'C', html: '<span class="math">(<i>x</i> &minus; 3)<sup>2</sup> + (<i>y</i> + 2)<sup>2</sup> = 4</span>' },
          { label: 'D', html: '<span class="math">(<i>x</i> &minus; 3)<sup>2</sup> + (<i>y</i> + 2)<sup>2</sup> = 16</span>' }
        ],
        key: 'D',
        explanation: `Complete the square: (x² &minus; 6x + 9) + (y² + 4y + 4) = 3 + 9 + 4 = 16 → (x &minus; 3)² + (y + 2)² = 16. Error models: A and B invert center signs; C takes the square root of 16.`
      },
      {
        number: 15,
        domain: 'Advanced Math',
        skill: 'Discriminant of Quadratics',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `The equation <span class="math"><i>x</i><sup>2</sup> + <i>kx</i> + 16 = 0</span>, where <span class="math"><i>k</i></span> is a positive constant, has exactly one real solution. What is the value of <span class="math"><i>k</i></span>?`,
        key: '8',
        acceptedAnswers: ['8'],
        explanation: `Set the discriminant to zero: k² &minus; 4(1)(16) = 0 → k² = 64. Since k is positive, k = 8.`
      },
      {
        number: 16,
        domain: 'Algebra',
        skill: 'Linear Models and Extrapolation',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `A delivery service charges a linear fee <span class="math"><i>f</i>(<i>x</i>) = <i>ax</i> + <i>b</i></span> dollars for <span class="math"><i>x</i></span> miles. If <span class="math"><i>f</i>(2) = 7</span> and <span class="math"><i>f</i>(5) = 19</span>, what is <span class="math"><i>f</i>(8)</span>?`,
        key: '31',
        acceptedAnswers: ['31'],
        explanation: `Slope a = (19 &minus; 7) / (5 &minus; 2) = 12 / 3 = 4. Since x increases by another 3 miles from 5 to 8, f(8) = 19 + 4(3) = 31 (or f(x) = 4x &minus; 1 → 4(8) &minus; 1 = 31).`
      },
      {
        number: 17,
        domain: 'Advanced Math',
        skill: 'Absolute Value and Quadratic Graphs',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `For which value of <span class="math"><i>k</i></span> does <span class="math">|<i>x</i><sup>2</sup> &minus; 4| = <i>k</i></span> have exactly three real solutions?`,
        choices: [
          { label: 'A', html: '<span class="math">0</span>' },
          { label: 'B', html: '<span class="math">2</span>' },
          { label: 'C', html: '<span class="math">4</span>' },
          { label: 'D', html: '<span class="math">8</span>' }
        ],
        key: 'C',
        explanation: `The graph of y = |x² &minus; 4| bounces upward at x = ±2 with a local maximum at (0, 4). A horizontal line y = k intersects it twice for k = 0 or k > 4, four times for 0 < k < 4, and exactly three times at the peak k = 4 (x = 0, ±√8).`
      },
      {
        number: 18,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Experimental Design and Causation',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        stem: `A study randomly assigned 300 students to receive a new tutoring program or standard instruction. The tutoring group's mean score was 12 points higher. Which conclusion is best supported?`,
        choices: [
          { label: 'A', html: 'The program causes higher scores for all students in the district.' },
          { label: 'B', html: 'The program likely caused the higher scores observed among students in the study.' },
          { label: 'C', html: 'The program is associated with higher scores, but causation cannot be inferred.' },
          { label: 'D', html: 'Students who chose tutoring would have scored higher even without the program.' }
        ],
        key: 'B',
        explanation: `Random assignment supports causal inference within the study group, while lack of random sampling from the entire district prevents generalizing to all district students (eliminating A). C ignores random assignment; D assumes self-selection.`
      },
      {
        number: 19,
        domain: 'Geometry and Trigonometry',
        skill: 'Unit Circle and Radians',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `On the unit circle, what is the <span class="math"><i>y</i></span>-coordinate of the point corresponding to angle <span class="math"><span class="frac"><span class="num">&pi;</span><span class="den">3</span></span></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;<span class="frac"><span class="num"><span class="rad"><span class="rad-inner">3</span></span></span><span class="den">2</span></span></span>' },
          { label: 'B', html: '<span class="math">&minus;<span class="frac"><span class="num">1</span><span class="den">2</span></span></span>' },
          { label: 'C', html: '<span class="math"><span class="frac"><span class="num">1</span><span class="den">2</span></span></span>' },
          { label: 'D', html: '<span class="math"><span class="frac"><span class="num"><span class="rad"><span class="rad-inner">3</span></span></span><span class="den">2</span></span></span>' }
        ],
        key: 'D',
        explanation: `On the unit circle, y = sin(θ). For θ = π/3 (60°), sin(π/3) = √3 / 2. Error models: A and B have wrong quadrant signs; C gives cos(π/3) = 1/2.`
      },
      {
        number: 20,
        domain: 'Algebra',
        skill: 'Isolating Quantities',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `If <span class="math"><i>y</i> = <span class="frac"><span class="num">3<i>x</i> + 2</span><span class="den"><i>x</i> &minus; 1</span></span></span>, <span class="math"><i>x</i> &ne; 1</span>, which expression gives <span class="math"><i>x</i></span> in terms of <span class="math"><i>y</i></span>, <span class="math"><i>y</i> &ne; 3</span>?`,
        choices: [
          { label: 'A', html: '<span class="math"><span class="frac"><span class="num"><i>y</i> + 2</span><span class="den"><i>y</i> &minus; 3</span></span></span>' },
          { label: 'B', html: '<span class="math"><span class="frac"><span class="num"><i>y</i> &minus; 2</span><span class="den"><i>y</i> + 3</span></span></span>' },
          { label: 'C', html: '<span class="math"><span class="frac"><span class="num">3<i>y</i> + 2</span><span class="den"><i>y</i> &minus; 1</span></span></span>' },
          { label: 'D', html: '<span class="math"><span class="frac"><span class="num"><i>y</i> + 2</span><span class="den">3 &minus; <i>y</i></span></span></span>' }
        ],
        key: 'A',
        explanation: `Multiply by (x &minus; 1): yx &minus; y = 3x + 2 → x(y &minus; 3) = y + 2 → x = (y + 2) / (y &minus; 3). Error models: B flips signs; C merely swaps x and y; D reverses the denominator.`
      },
      {
        number: 21,
        domain: 'Advanced Math',
        skill: 'Exponential Functions and Properties',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `If <span class="math"><i>f</i>(<i>x</i>) = 3<sup><i>x</i></sup></span> and <span class="math"><i>f</i>(<i>a</i>) = 2</span>, what is <span class="math"><i>f</i>(<i>a</i> + 2)</span>?`,
        key: '18',
        acceptedAnswers: ['18'],
        explanation: `f(a + 2) = 3^(a+2) = 3^a · 3² = f(a) · 9 = 2 · 9 = 18. Error model: adding 2 to the output instead of multiplying by 3².`
      },
      {
        number: 22,
        domain: 'Advanced Math',
        skill: 'Zeros and Factored Form of Polynomials',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The polynomial <span class="math"><i>p</i>(<i>x</i>) = <i>x</i><sup>2</sup> + <i>bx</i> + <i>c</i></span> has zeros at <span class="math"><i>x</i> = 2</span> and <span class="math"><i>x</i> = 5</span>. What is <span class="math"><i>p</i>(&minus;1)</span>?`,
        choices: [
          { label: 'A', html: '<span class="math">0</span>' },
          { label: 'B', html: '<span class="math">10</span>' },
          { label: 'C', html: '<span class="math">18</span>' },
          { label: 'D', html: '<span class="math">24</span>' }
        ],
        key: 'C',
        explanation: `With leading coefficient 1 and zeros at 2 and 5, p(x) = (x &minus; 2)(x &minus; 5). Evaluating at x = &minus;1 gives (&minus;1 &minus; 2)(&minus;1 &minus; 5) = (&minus;3)(&minus;6) = 18.`
      }
    ]
  }
];
