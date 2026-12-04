(function () {
// Complete Digital SAT Bluebook Exam Data — OFFICIAL BAND-7 HARD MOCK
// Calibrated directly to College Board SAT Question Bank Hard-Tier mechanics
// 4 Modules • 98 Questions Total (54 Reading & Writing, 44 Math)

const RW_MODULES = [
  // =========================================================================
  // READING & WRITING — MODULE 1 (BAND 6–7 HARD ROUTING MODULE)
  // =========================================================================
  {
    id: 'rw-m1',
    section: 'Reading and Writing',
    sectionNumber: 1,
    moduleNumber: 1,
    tier: 'Band 7 Hard • Module 1',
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
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Rejecting the expectation that her 1934 architectural quarterly should enforce a single modernist orthodoxy, editor Sofia Lindqvist invited essays from preservationists, regional craftspeople, and industrial designers alike. Her pluralistic editorial policy stood in sharp contrast to that of rivals whose journals were far more ______.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'proficient' },
          { label: 'B', html: 'doctrinaire' },
          { label: 'C', html: 'ambiguous' },
          { label: 'D', html: 'unassuming' }
        ],
        key: 'B',
        explanation: `Lindqvist rejected enforcing "a single modernist orthodoxy" in favor of pluralism; rivals who contrasted sharply with her were therefore "doctrinaire" (rigidly committed to one set of principles). Distractors: A ("proficient" = skilled) invents a competence contrast; C ("ambiguous") misaligns—pluralism invites multiple views, whereas orthodoxy is rigid; D ("unassuming") invents a modesty contrast.`
      },
      {
        number: 2,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Some maritime historians ______ that eighteenth-century whaling crews on larger vessels experienced lower per-person provisioning costs than crews on smaller sloops—they assumed bulk buying generated automatic savings. Economic historian Nora Alvarez showed, however, that archival port ledgers contradict this supposition.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'surmised' },
          { label: 'B', html: 'contrived' },
          { label: 'C', html: 'contested' },
          { label: 'D', html: 'lamented' }
        ],
        key: 'A',
        explanation: `"Surmised" means inferred or assumed without definitive proof, directly paralleling "they assumed" and "this supposition." Distractors: B ("contrived") implies deliberate trickery; C ("contested") reverses roles (Alvarez, not the earlier historians, contested the claim); D ("lamented") introduces an unsupported emotional stance.`
      },
      {
        number: 3,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Although paleogeneticists hoped that extracting ancient DNA from tropical cave sediments would finally resolve the migratory timeline of early Southeast Asian foragers, rapid molecular degradation in warm, humid soils has ______ efforts to recover intact nuclear genomes from sites older than ten thousand years.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'stymied' },
          { label: 'B', html: 'corroborated' },
          { label: 'C', html: 'catalyzed' },
          { label: 'D', html: 'exonerated' }
        ],
        key: 'A',
        explanation: `Rapid degradation in warm, humid soils obstructs ("stymied") genome recovery, creating the contrast signaled by "Although paleogeneticists hoped..." Choices B, C, and D all carry positive/enabling polarity.`
      },
      {
        number: 4,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `While theater reviewers praised the stage designer's sparse set for its austere discipline, the playwright worried that removing all period furnishings rendered the historical setting too ______ for audiences unfamiliar with nineteenth-century Viennese politics to grasp the play's social satire.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'ornate' },
          { label: 'B', html: 'amorphous' },
          { label: 'C', html: 'didactic' },
          { label: 'D', html: 'pervasive' }
        ],
        key: 'B',
        explanation: `Stripping away all period furnishings makes the historical setting vague and lacking distinct form ("amorphous"), impeding audience recognition. A is the opposite of sparse; C ("didactic" = overly instructional) and D ("pervasive") ignore the clue about removing period detail.`
      },
      {
        number: 5,
        domain: 'Craft and Structure',
        skill: 'Text Structure and Purpose',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `<span class="underlined-claim">"How faithful is the acoustics to the original hall?"</span> Acoustic engineers restoring nineteenth-century opera houses routinely prioritize this question as they attempt to replicate historical reverberation times down to the millisecond. Generally, while seating and ventilation are modernized for safety, wall plaster and timber shells are engineered to reproduce antique sound. Yet some acousticians, such as Henrik Solberg, begin with a different question: rather than asking first whether a hall mimics its 1880s sound profile, they ask whether the acoustics serve the broader repertoire performed by contemporary orchestras.`,
        stem: `Which choice best describes the function of the underlined question in the text as a whole?`,
        choices: [
          { label: 'A', html: 'It reflects a guiding objective that many acoustic engineers prioritize for specific aspects of restoration projects.' },
          { label: 'B', html: 'It represents a priority held by acousticians who favor adapting historic halls for contemporary orchestral repertoires.' },
          { label: 'C', html: 'It conveys technical uncertainty among acoustic engineers about whether modern materials can replicate antique timber.' },
          { label: 'D', html: 'It illustrates a complaint frequently voiced by audiences attending performances in modernized opera houses.' }
        ],
        key: 'A',
        explanation: `The underlined question frames the primary objective ("routinely prioritize this question") guiding conventional engineers' treatment of wall plaster and timber shells before the text pivots to Solberg's alternative priority. B attributes the question to the opposing group (Solberg); C invents technical uncertainty; D shifts agency to audiences.`
      },
      {
        number: 6,
        domain: 'Craft and Structure',
        skill: 'Text Structure and Purpose',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Comparative neurobiology investigates conserved biochemical pathways underlying decision-making across animal phyla. Because flexible reward learning depends on specific neuromodulators—such as octopamine and serotonin signaling shifts in expected payoff—researchers long studied these circuits primarily in vertebrate brains. Recently, however, biologist Amara Osei and colleagues documented remarkably parallel serotonin-mediated reversal learning in cuttlefish navigating shifting foraging mazes.`,
        stem: `Which choice best describes the main purpose of the text?`,
        choices: [
          { label: 'A', html: 'It details an experimental protocol for measuring serotonin concentrations in vertebrate brains.' },
          { label: 'B', html: 'It explains how cuttlefish communicate changing foraging routes to other members of their species.' },
          { label: 'C', html: 'It summarizes research indicating that certain neural signaling mechanisms in an invertebrate resemble mechanisms previously studied primarily in vertebrates.' },
          { label: 'D', html: 'It argues that cuttlefish outperform vertebrates when adapting to shifting foraging environments.' }
        ],
        key: 'C',
        explanation: `The text introduces neuromodulator-driven reward learning studied largely in vertebrates, then summarizes Osei et al.'s finding of parallel serotonin-mediated reversal learning in cuttlefish. A invents an experimental protocol; B invents intraspecies communication; D invents a performance comparison.`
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
            body: `Rapid deployment of composite aerogels—ultralight insulators formed by fusing silica matrices with polymer fibers—has outpaced ecological lifecycle assessments. Unfortunately, <span class="underlined-claim">safety ratings based on individual ingredients are unreliable: cross-linking can alter surface chemistry so that benign precursors yield a composite that poses unexpected inhalation hazards</span>.`
          },
          {
            label: 'Text 2',
            body: `Concerns that composite aerogels might prove more hazardous than their starting components are well founded, yet the toxicological effects of cross-linking depend heavily on formulation. For example, researchers recently demonstrated that bonding cellulose nanofibers with clay platelets retained the flame retardancy of industrial additives while neutralizing their tendency to leach toxic residues into groundwater.`
          }
        ],
        stem: `Based on the texts, how would the author of Text 2 most likely respond to the assertion in the underlined portion of Text 1?`,
        choices: [
          { label: 'A', html: 'By concurring that the hazard raised in Text 1 warrants study but emphasizing that the commercial benefits of aerogels outweigh that hazard' },
          { label: 'B', html: 'By suggesting that the outcome described in Text 1 is rare while conceding that cross-linking chemistry is less predictable than materials scientists had assumed' },
          { label: 'C', html: 'By rejecting the possibility that cross-linking can increase toxicity while acknowledging that groundwater leaching remains poorly understood' },
          { label: 'D', html: 'By acknowledging that the risk described in Text 1 merits attention while pointing out that cross-linking does not inevitably lead to that outcome' }
        ],
        key: 'D',
        explanation: `Text 2 agrees that concerns are "well founded" (merit attention) but counters that effects "depend heavily on formulation," giving a case where cross-linking reduced toxicity rather than increasing it. A invents a cost-benefit claim; B invents scientists' prior expectations; C falsely denies the risk.`
      },
      {
        number: 8,
        domain: 'Information and Ideas',
        skill: 'Central Ideas and Details',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Many architectural theorists distinguish between <em>tectonics</em>, a building's visible structural logic, and <em>scenography</em>, its decorative surface appearance. In Tokyo's Nakagin Capsule Tower, the tectonics lay in its concrete service shafts and bolted steel modules, whereas the scenography lay in its sleek, porthole-windowed exterior panels. Yet critic Reyner Banham argued that this binary inadequately captures modern buildings—he contended that rigid typological categories overlook how mechanical climate systems, electrical conduits, and occupant habits continually reshape architectural meaning.`,
        stem: `Which choice best states the main idea of the text?`,
        choices: [
          { label: 'A', html: 'Critic Reyner Banham contended that important dimensions of modern architecture are not fully accounted for by a pair of concepts widely used by other theorists.' },
          { label: 'B', html: 'Critic Reyner Banham argued that architectural meaning is determined exclusively by how occupants modify mechanical climate systems over time.' },
          { label: 'C', html: 'The structural design of the Nakagin Capsule Tower appears complex but can be fully understood by applying two standard architectural categories.' },
          { label: 'D', html: 'Buildings that conceal their mechanical conduits behind decorative panels are less structurally coherent than those that expose their service shafts.' }
        ],
        key: 'A',
        explanation: `Just like official SAT abstract-main-idea items, Choice A accurately abstracts the text's arc: other theorists rely on two categories (tectonics/scenography, illustrated via Nakagin Capsule Tower), whereas Banham argued those two categories fail to capture vital dimensions of modern buildings. B narrows to "exclusively occupants"; C treats the illustrative example as the main point and contradicts Banham; D invents a value judgment.`
      },
      {
        number: 9,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Textual',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Although most retrotransposons—mobile genetic elements that copy and paste themselves across chromosomes—become mutated and dormant over evolutionary time, members of the <em>Gypsy</em>-like family remain transcriptionally active in some animal brains. In fruit flies, these active elements help regulate synaptic remodeling in the mushroom body, a neural center governing associative memory. When genomic sequencing of two corvid bird species renowned for complex tool use—<em>Corvus moneduloides</em> and <em>Corvus hawaiiensis</em>—revealed intact, active <em>Gypsy</em>-like elements, researchers hypothesized that this retrotransposon family contributes broadly to advanced associative learning across distantly related taxa.`,
        stem: `Which finding, if true, would most directly support the researchers' hypothesis?`,
        choices: [
          { label: 'A', html: 'The <em>Gypsy</em>-like elements in <em>C. moneduloides</em> and <em>C. hawaiiensis</em> are transcriptionally active specifically within a forebrain region functionally analogous to the fruit-fly mushroom body.' },
          { label: 'B', html: 'Fruit flies carry several distinct retrotransposon families that remain transcriptionally active within the mushroom body throughout adulthood.' },
          { label: 'C', html: 'Most corvid species share nearly identical copy numbers of intact <em>Gypsy</em>-like elements across non-coding chromosomal regions.' },
          { label: 'D', html: '<em>C. moneduloides</em> and <em>C. hawaiiensis</em> possess higher neuron densities than other songbirds, alongside a wider assortment of dormant retrotransposon families.' }
        ],
        key: 'A',
        explanation: `To link the corvid elements to advanced associative learning across taxa, the elements must be active in a corvid brain region serving the analogous memory function—just as they are in the fruit-fly mushroom body. B addresses only fruit flies; C confirms presence/copy number without cognitive activity; D discusses dormant elements.`
      },
      {
        number: 10,
        domain: 'Information and Ideas',
        skill: 'Central Ideas and Details',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `To investigate how warming alters fungal decomposition of woody debris in boreal forests, ecologist Linnea Bergström and colleagues excavated intact spruce-log cores at subarctic sites around 67°N latitude and relocated them to southern boreal sites at 61°N, where mean summer soil temperature was 2.5°C higher. Decomposition rates rose sharply in the relocated cores; critically, DNA metabarcoding showed that the relative abundances of fungal species inside the wood remained unchanged, enabling Bergström et al. to attribute the faster decay to temperature-driven increases in per-cell metabolic rate.`,
        stem: `It can most reasonably be inferred from the text that the DNA metabarcoding finding was important for which reason?`,
        choices: [
          { label: 'A', html: 'It furnished initial evidence that spruce logs decompose more rapidly at 61°N than at 67°N.' },
          { label: 'B', html: 'It indicated that warming-induced shifts in fungal metabolism are already accelerating across latitudes above 67°N.' },
          { label: 'C', html: 'It eliminated a plausible rival explanation for the observed acceleration in wood decomposition.' },
          { label: 'D', html: 'It demonstrated that different boreal fungal species decompose spruce wood at identical metabolic rates.' }
        ],
        key: 'C',
        explanation: `Because fungal community composition remained unchanged, the faster decomposition could not be blamed on colonization by faster-decomposing southern fungal species—ruling out a rival explanation and isolating per-cell metabolic acceleration. A confuses decay measurement with metabarcoding; B extrapolates over time at 67°N; D misstates "unchanged composition" as identical rates across species.`
      },
      {
        number: 11,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Quantitative',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `In regional transit planning, agencies frequently evaluate whether granting real-time arrival displays to commuters increases off-peak ridership. A transportation research team hypothesized that transit systems are substantially more likely to experience ridership growth and higher rider satisfaction when real-time displays are installed at suburban bus stops than when they are installed at downtown stops. The team tracked outcomes across 2,400 newly equipped stops split evenly between suburban and downtown corridors.`,
        table: {
          title: 'Twelve-Month Outcomes at 2,400 Transit Stops Equipped with Real-Time Displays',
          headers: ['Observed Outcome', 'Suburban Stops (n = 1,200)', 'Downtown Stops (n = 1,200)'],
          rows: [
            ['No Measurable Change', '890', '880'],
            ['Higher Rider Satisfaction Only', '215', '220'],
            ['Ridership Growth & Higher Satisfaction', '95', '100']
          ]
        },
        stem: `Which choice best describes data from the table that weaken the research team's hypothesis?`,
        choices: [
          { label: 'A', html: 'A substantial majority of the suburban stops equipped with real-time displays (890 of 1,200) showed no measurable change over twelve months.' },
          { label: 'B', html: 'The proportions of stops showing higher rider satisfaction or ridership growth did not meaningfully differ between the suburban and downtown stop groups.' },
          { label: 'C', html: 'Among suburban stops that showed any positive outcome, fewer than one-third experienced ridership growth.' },
          { label: 'D', html: 'Among downtown stops equipped with real-time displays, 880 showed no measurable change and only 100 recorded ridership growth.' }
        ],
        key: 'B',
        explanation: `Classic Band-7 SAT quantitative trap: Choices A, C, and D are all mathematically TRUE about the table, yet each cites only ONE location group. Because the hypothesis is explicitly comparative (suburban vs. downtown), only Choice B—comparing both groups and showing virtually identical proportions (215/95 vs. 220/100)—weakens the hypothesis.`
      },
      {
        number: 12,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Quantitative',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `An atmospheric chemist hypothesized that urban air-quality monitors located within 100 meters of freight rail yards record larger winter-to-summer swings in fine particulate matter (PM2.5) than monitors located in residential parks, even when annual mean concentrations are comparable.`,
        table: {
          title: 'Seasonal PM2.5 Concentrations (µg/m³) Across Four Municipal Monitoring Sites',
          headers: ['Site Type', 'Winter Mean', 'Summer Mean', 'Annual Mean'],
          rows: [
            ['Rail Yard North', '18.4', '9.2', '13.8'],
            ['Rail Yard South', '17.6', '9.6', '13.6'],
            ['Residential Park East', '14.5', '12.9', '13.7'],
            ['Residential Park West', '14.1', '12.7', '13.4']
          ]
        },
        stem: `Which choice most effectively uses data from the table to support the chemist's hypothesis?`,
        choices: [
          { label: 'A', html: 'Although all four sites had annual means between 13.4 and 13.8 µg/m³, the two rail-yard sites experienced winter-to-summer drops of 8.0 to 9.2 µg/m³, compared with drops of under 2.0 µg/m³ at the residential parks.' },
          { label: 'B', html: 'Both Residential Park East and Residential Park West recorded higher summer PM2.5 means than either rail-yard site.' },
          { label: 'C', html: 'Rail Yard North had the highest annual PM2.5 mean of all four sites at 18.4 µg/m³.' },
          { label: 'D', html: 'Across all four monitoring sites, winter PM2.5 concentrations exceeded summer concentrations by at least 8.0 µg/m³.' }
        ],
        key: 'A',
        explanation: `Choice A addresses BOTH elements of the hypothesis: comparable annual means (13.4–13.8) paired with much larger seasonal swings at rail yards (9.2 and 8.0 µg/m³) than at parks (1.6 and 1.4 µg/m³). B notes a true detail but misses seasonal swing and annual comparability; C and D misread the table.`
      },
      {
        number: 13,
        domain: 'Information and Ideas',
        skill: 'Inferences',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Marine ecologist Clara Morales and colleagues' 2018 Baltic Sea biodiversity inventory documented roughly 6,400 species, nearly twice the count reported in Anders Lindqvist and Eva Holm's 2006 inventory—a discrepancy only partly explained by newly discovered benthic crustaceans in the intervening years. A second factor is that genetic boundaries among marine protists are far less settled than those among fish, mollusks, and macroalgae, leaving taxonomists considerable discretion when deciding whether morphologically distinct protist lineages constitute separate species. Indeed, the two inventories reported nearly identical totals for fish, mollusks, and macroalgae, suggesting that ______`,
        stem: `Which choice most logically completes the text?`,
        choices: [
          { label: 'A', html: 'Morales and colleagues\' higher total stemmed primarily from documenting benthic crustacean species that had not yet been discovered in 2006.' },
          { label: 'B', html: 'certain morphological differences among marine protists may have been categorized as intraspecific variation by Lindqvist and Holm but treated as evidence of distinct species by Morales and colleagues.' },
          { label: 'C', html: 'Lindqvist and Holm were likely less attentive to the degree of variation occurring within individual protist species than Morales and colleagues were.' },
          { label: 'D', html: 'unresolved taxonomic criteria for marine protists probably caused Morales and colleagues to undercount the number of protist species in the Baltic Sea.' }
        ],
        key: 'B',
        explanation: `Mirroring official Band-7 inference logic: since fish/mollusks/macroalgae matched and new crustaceans explain only part of the near-doubling, the excess must arise from protist classification—Lindqvist & Holm lumping differences as within-species variation while Morales et al. split them into separate species. Trap C inverts direction: being *less* attentive to within-species variation causes a team to split *more* species, which would make Lindqvist & Holm's count higher, not lower. Trap A contradicts "only partly"; Trap D contradicts Morales's higher count.`
      },
      {
        number: 14,
        domain: 'Information and Ideas',
        skill: 'Inferences',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `A widely documented social convention in workplace recognition holds that the visible personal sacrifice a manager makes to arrange an award signals how genuinely the employee is valued. Organizational psychologists Mei-Ling Zhou and David Koster examined this norm in studies of employee bonuses, finding that while employees consistently rated flexible cash transfers (deposited instantaneously with zero administrative steps) as more useful than framed commemorative plaques (which require custom engraving and formal presentation ceremonies), 91 percent of managers surveyed judged that presenting a commemorative plaque was more socially appropriate for major milestones. This pattern suggests that ______`,
        stem: `Which choice most logically completes the text?`,
        choices: [
          { label: 'A', html: 'managers likely overestimate the administrative hassle employees face in spending cash transfers and thus assume plaques are easier to use.' },
          { label: 'B', html: 'employees likely value commemorative plaques more than cash transfers because physical awards foster stronger workplace identity.' },
          { label: 'C', html: 'commemorative plaques are likely less appealing to employees than cash transfers because employees view custom engraving as wasted effort.' },
          { label: 'D', html: 'managers likely view instantaneous cash transfers as requiring too little visible effort to arrange and thus mistakenly assume employees will feel less valued by them than by plaques.' }
        ],
        key: 'D',
        explanation: `Combine premise 1 (visible effort signals genuine appreciation) with premise 2 (cash transfers require zero administrative effort vs. custom-engraved plaques) and the 91% manager preference despite employee utility preference → managers equate low arrangement effort with lower perceived appreciation. Trap A swaps arrangement effort for usage effort; B contradicts employee ratings; C misattributes why employees prefer cash.`
      },
      {
        number: 15,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `A decade-long ecological survey monitored wild pollinator richness across thirty-four Michigan cherry orchards. ______ determined that whenever unmowed hedgerows bordering an orchard were removed, native solitary bee diversity declined by more than a third.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'Ecologist Hannah Sato:' },
          { label: 'B', html: 'Ecologist, Hannah Sato,' },
          { label: 'C', html: 'Ecologist Hannah Sato' },
          { label: 'D', html: 'Ecologist Hannah Sato,' }
        ],
        key: 'C',
        explanation: `Official Band-7 zero-punctuation trap: no punctuation belongs between a descriptive title ("Ecologist") and proper name ("Hannah Sato"), nor between the subject ("Ecologist Hannah Sato") and its main verb ("determined").`
      },
      {
        number: 16,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Despite being lightweight, corrosion-resistant, and inexpensive to mold at scale, ______ they are synthesized from petrochemical feedstocks, and most persist intact in marine sediments for centuries.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'there are two drawbacks associated with synthetic polymers:' },
          { label: 'B', html: 'two drawbacks are associated with synthetic polymers:' },
          { label: 'C', html: 'synthetic polymers\' two principal drawbacks are that' },
          { label: 'D', html: 'synthetic polymers carry two principal drawbacks:' }
        ],
        key: 'D',
        explanation: `Classic Band-7 possessive dangling-modifier trap: the introductory phrase "Despite being lightweight, corrosion-resistant, and inexpensive to mold at scale" must immediately modify the grammatical subject "synthetic polymers." Choice C fails because its subject is "drawbacks" (modified by possessive "synthetic polymers'"), illogically claiming that *drawbacks* are lightweight and inexpensive to mold.`
      },
      {
        number: 17,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `When an animal adjusts its foraging strategy after watching a conspecific fail at a puzzle box, ethologists classify the response as observational learning. In a 2024 experiment, biologists ______ for evidence of observational learning in octopuses, solitary cephalopods traditionally assumed to ignore peers, redesigned the apparatus around tactile rather than visual cues.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'tested' },
          { label: 'B', html: 'testing' },
          { label: 'C', html: 'were testing' },
          { label: 'D', html: 'have tested' }
        ],
        key: 'B',
        explanation: `The sentence's main finite verb ("redesigned") appears 19 words after the subject ("biologists"). The blank must therefore take the nonfinite present participle "testing" to form a modifying participial phrase ("biologists testing for evidence..., redesigned..."). Choices A, C, and D all insert finite verbs that create ungrammatical fused predicates.`
      },
      {
        number: 18,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `The Bharatanatyam repertoire, codified in southern India over centuries of temple and court performance, is renowned for its intricate geometric footwork and subtle interplay of stillness and ______ performers may freeze mid-gesture, for instance, to accentuate a sudden silence in the percussion cycle.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'motion' },
          { label: 'B', html: 'motion which' },
          { label: 'C', html: 'motion,' },
          { label: 'D', html: 'motion;' }
        ],
        key: 'D',
        explanation: `Two independent clauses ("The Bharatanatyam repertoire... stillness and motion" and "performers may freeze mid-gesture, for instance, ...") must be joined by a semicolon. Choice A creates a fused run-on; B misuses "which"; C creates a comma splice.`
      },
      {
        number: 19,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Among the archival holdings transferred to the maritime institute last spring—alongside three brass sextants, two logbooks from the 1840s, and a folded bathymetric chart—______ a water-damaged chronometer whose escapement mechanism remains remarkably intact.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'were' },
          { label: 'B', html: 'are' },
          { label: 'C', html: 'was' },
          { label: 'D', html: 'having been' }
        ],
        key: 'C',
        explanation: `In this inverted sentence, everything before the blank is a prepositional phrase plus parenthetical aside; the true grammatical subject follows the verb: "a water-damaged chronometer" (singular), paired with past context ("transferred ... last spring"), requiring "was."`
      },
      {
        number: 20,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `The paleobotanist's monograph challenges the ______ during the late Permian extinction, citing newly dated fossil fern beds from eastern Siberia.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'hypothesis, that terrestrial flora collapsed simultaneously across all latitudes,' },
          { label: 'B', html: 'hypothesis that terrestrial flora collapsed simultaneously across all latitudes' },
          { label: 'C', html: 'hypothesis: that terrestrial flora collapsed simultaneously across all latitudes,' },
          { label: 'D', html: 'hypothesis that terrestrial flora collapsed simultaneously across all latitudes,' }
        ],
        key: 'B',
        explanation: `Notice the sentence already has a comma before "citing..."! Wait—read the passage carefully: "challenges the ______ during the late Permian extinction, citing...". The essential noun-complement clause ("that terrestrial flora collapsed simultaneously across all latitudes during the late Permian extinction") takes NO opening comma after "hypothesis" and NO internal comma before "during", making B the only clean, unpunctuated fit.`
      },
      {
        number: 21,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Although acoustic records from nineteenth-century concert halls cannot be replayed directly, physicists reconstruct their reverberation profiles from architectural blueprints, comparing the simulated decay curves with ______ of surviving auditoriums built by the same firms.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'that' },
          { label: 'B', html: 'those' },
          { label: 'C', html: 'it' },
          { label: 'D', html: 'ones' }
        ],
        key: 'B',
        explanation: `The comparison pairs plural "simulated decay curves" with the decay curves of surviving auditoriums, requiring the plural demonstrative pronoun "those."`
      },
      {
        number: 22,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `The International Prototype of the Kilogram, a platinum-iridium cylinder cast in 1889, served for over a century as the physical standard of mass. ______ as decades passed, periodic comparisons revealed tiny, unexplained mass drifts between the prototype and its official copies; only in 2019 was the kilogram finally redefined in terms of Planck's constant.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'Specifically,' },
          { label: 'B', html: 'To that end,' },
          { label: 'C', html: 'Again and again,' },
          { label: 'D', html: 'Granted,' }
        ],
        key: 'C',
        explanation: `"Again and again," accurately conveys that periodic comparisons repeatedly uncovered mass drifts across decades. A ("Specifically") signals elaboration of the 1889 casting; B ("To that end") implies purposeful goal pursuit; D ("Granted") signals concession.`
      },
      {
        number: 23,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `In evolutionary biology, Lynn Margulis's theory of endosymbiosis—which proposed that mitochondria and chloroplasts originated as free-living bacteria engulfed by ancestral host cells—posed a fundamental challenge to strictly gradualist accounts of cellular evolution. ______ Margulis's framework initiated a lasting paradigm shift in how biologists conceptualize the origin of complex eukaryotic life.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'That said,' },
          { label: 'B', html: 'As such,' },
          { label: 'C', html: 'By contrast,' },
          { label: 'D', html: 'For instance,' }
        ],
        key: 'B',
        explanation: `"As such," means "in that capacity / consequently from its very nature": precisely as a fundamental challenge to gradualist orthodoxy, the framework initiated a paradigm shift. A and C signal contrast/qualification; D signals an example.`
      },
      {
        number: 24,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Hydrologists evaluating permeable asphalt pavements found that newly laid lots absorbed nearly 90 percent of storm runoff during heavy downpours. ______ without biannual vacuum sweeping to clear fine silt from surface pores, infiltration capacity fell by more than half within four winters.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'To that end,' },
          { label: 'B', html: 'That said,' },
          { label: 'C', html: 'By the same token,' },
          { label: 'D', html: 'Consequently,' }
        ],
        key: 'B',
        explanation: `"That said," introduces an essential practical qualification/caveat (rapid clogging without vacuum maintenance) tempering the strong initial performance in sentence 1. A signals goal-oriented action; C signals similarity; D signals direct effect.`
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
          '<em>The Crisis</em> magazine was founded in 1910 as the official publication of the NAACP.',
          'The magazine published essays, investigative journalism, poetry, and fiction.',
          'In 2021, literary historian Miriam Okafor published the book <em>Voices on the Margin of "The Crisis."</em>',
          'The book examines lesser-known regional poets whose verse appeared in the magazine during the 1920s.',
          'One of the poets profiled is Georgia Douglas Johnson.'
        ],
        stem: `The student wants to introduce Miriam Okafor's book to an audience already familiar with <em>The Crisis</em>. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'Miriam Okafor\'s <em>Voices on the Margin of "The Crisis"</em> examines lesser-known regional poets whose verse appeared in the magazine during the 1920s.' },
          { label: 'B', html: 'A publication called <em>The Crisis</em>, referenced in Miriam Okafor\'s book title, was founded in 1910 as the official magazine of the NAACP.' },
          { label: 'C', html: '<em>Voices on the Margin of "The Crisis"</em> profiles poets published in <em>The Crisis</em>, an NAACP magazine founded in 1910 that featured essays, journalism, and fiction.' },
          { label: 'D', html: 'One poet profiled by Miriam Okafor is Georgia Douglas Johnson, whose verse appeared in <em>The Crisis</em> during the 1920s.' }
        ],
        key: 'A',
        explanation: `Official Band-7 audience-familiarity constraint: because the audience is *already familiar* with The Crisis, Choice C fails by unnecessarily defining the magazine ("an NAACP magazine founded in 1910..."), Choice B introduces the magazine instead of the book, and Choice D introduces only one poet rather than the book as a whole.`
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
          'In 1867, Meiji reformers in Japan dismantled the Tokugawa shogunate and launched rapid institutional modernization.',
          'Scholar Fukuzawa Yukichi authored the influential 1872 treatise <em>An Encouragement of Learning</em>.',
          'During the 1850s, Fukuzawa had trained as a traditional samurai retainer skeptical of foreign political institutions.',
          'In 1860 and 1862, he joined diplomatic missions to San Francisco and Europe, observing public schools, printing presses, and parliamentary debates.',
          'Those diplomatic voyages convinced him that Japan\'s survival depended on adopting practical Western scientific and civic education.'
        ],
        stem: `The student wants to place the 1872 treatise in the context of Fukuzawa Yukichi's evolving intellectual outlook. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'Diplomatic voyages to San Francisco and Europe in 1860 and 1862 convinced Fukuzawa Yukichi, once a skeptical samurai retainer, of the value of Western civic education.' },
          { label: 'B', html: 'Originally a samurai retainer skeptical of foreign institutions, Fukuzawa Yukichi revised his views after diplomatic voyages in the 1860s and wrote the 1872 treatise <em>An Encouragement of Learning</em>.' },
          { label: 'C', html: 'A shift in Fukuzawa Yukichi\'s outlook triggered by the 1867 dismantling of the Tokugawa shogunate prompted him to author <em>An Encouragement of Learning</em>.' },
          { label: 'D', html: 'The 1872 treatise <em>An Encouragement of Learning</em> might never have been written had Japan not dispatched diplomatic missions to Europe in 1862.' }
        ],
        key: 'B',
        explanation: `Choice B connects the 1872 treatise directly to Fukuzawa's documented shift in beliefs (skeptical retainer → 1860s diplomatic voyages → 1872 treatise). Trap A omits the 1872 treatise; Trap C misattributes the catalyst to 1867 instead of the 1860/1862 voyages; Trap D omits his evolving beliefs.`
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
          'The Maya city of Tikal thrived in a limestone karst region of northern Guatemala lacking permanent rivers or lakes.',
          'During the dry season (January through May), rainfall virtually ceases.',
          'Archaeologists mapped a network of engineered plazas, paved causeways, and ten large reservoirs capable of storing over 900,000 cubic meters of rainwater.',
          'Mineral analyses in 2020 showed that Tikal\'s builders lined the Corriental reservoir with imported quartz sand and zeolite crystals to filter microbes and heavy metals.'
        ],
        stem: `The student wants to emphasize how Tikal's engineers solved both water-storage and water-purification challenges in an arid seasonal climate. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'Located in a karst region of Guatemala with no permanent rivers, Tikal experienced virtually no rainfall between January and May.' },
          { label: 'B', html: 'To sustain a city without permanent rivers through five-month dry seasons, Tikal\'s engineers channeled rainwater into reservoirs holding over 900,000 cubic meters and lined the Corriental reservoir with quartz and zeolite to filter contaminants.' },
          { label: 'C', html: 'In 2020, mineral analyses revealed that ancient Maya builders imported quartz sand and zeolite crystals to remove microbes and heavy metals from drinking water.' },
          { label: 'D', html: 'Tikal\'s paved causeways and ten reservoirs stored rainwater during Guatemala\'s wet season, preventing flooding across the city\'s central plazas.' }
        ],
        key: 'B',
        explanation: `Only Choice B satisfies BOTH halves of the prompt (storage via 900,000 m³ reservoir network + purification via quartz/zeolite filtration) framed in the arid seasonal climate. A omits engineering solutions; C omits storage; D invents flood prevention.`
      }
    ]
  },

  // =========================================================================
  // READING & WRITING — MODULE 2 (BAND 7 UPPER TIER • BRUTAL OFFICIAL DEPTH)
  // =========================================================================
  {
    id: 'rw-m2',
    section: 'Reading and Writing',
    sectionNumber: 1,
    moduleNumber: 2,
    tier: 'Band 7 Upper Tier • Module 2',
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
        passage: `Because legal scholar Amartya Sen's capability approach resists reducing human welfare to any single monetary metric such as gross domestic product, economists seeking a straightforward ranking of national prosperity have occasionally faulted the framework as operationally ______, even while admiring its philosophical richness.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'unwieldy' },
          { label: 'B', html: 'reductive' },
          { label: 'C', html: 'trenchant' },
          { label: 'D', html: 'ephemeral' }
        ],
        key: 'A',
        explanation: `A multidimensional approach that resists a single straightforward ranking is faulted by ranking-focused economists as difficult to handle operationally ("unwieldy"). Trap B ("reductive") describes GDP, the exact opposite of Sen's framework; C is positive; D ("short-lived") is irrelevant.`
      },
      {
        number: 2,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `In her biography of nineteenth-century astronomer Maria Mitchell, historian Renée Cho argues that surviving newspaper profiles of Mitchell are deeply ______: celebrating her as a quaint, self-taught island curiosity while quietly omitting her sharp public critiques of academic exclusion.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'tendentious' },
          { label: 'B', html: 'abstruse' },
          { label: 'C', html: 'impartial' },
          { label: 'D', html: 'desultory' }
        ],
        key: 'A',
        explanation: `"Tendentious" means promoting a biased, selective angle rather than neutral reporting—precisely matching profiles that frame Mitchell as a quaint curiosity while suppressing her sharp political critiques. B ("hard to understand"), C ("unbiased"), and D ("aimless/unfocused") fail the clue.`
      },
      {
        number: 3,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        passage: `When municipal archivists digitized over four thousand nineteenth-century patent drawings, they expected the delicate iron-gall ink annotations in the margins to be illegible; instead, multispectral imaging rendered even the faintest pencil calculations remarkably ______.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'perspicuous' },
          { label: 'B', html: 'inscrutable' },
          { label: 'C', html: 'superfluous' },
          { label: 'D', html: 'tenuous' }
        ],
        key: 'A',
        explanation: `Contrasting directly with "illegible," multispectral imaging made the faint calculations clearly legible/discernible ("perspicuous"). B ("impossible to interpret") and D ("flimsy/weak") repeat illegibility; C ("unnecessary") misses the visual-clarity clue.`
      },
      {
        number: 4,
        domain: 'Craft and Structure',
        skill: 'Words in Context',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Although the playwright's early farces relied on broad physical comedy that delighted packed matinees, her final trilogy deliberately ______ audience gratification, ending each act on unresolved ethical dilemmas that left theatergoers arguing long after the curtain fell.`,
        stem: `Which choice completes the text with the most logical and precise word or phrase?`,
        choices: [
          { label: 'A', html: 'deferred' },
          { label: 'B', html: 'forestalled' },
          { label: 'C', html: 'solicited' },
          { label: 'D', html: 'ratified' }
        ],
        key: 'B',
        explanation: `"Forestalled" means prevented or blocked in advance. Leaving every act permanently unresolved prevents easy audience gratification (unlike "deferred," which implies gratification is merely postponed and later delivered). C and D reverse the contrast with early crowd-pleasing farces.`
      },
      {
        number: 5,
        domain: 'Craft and Structure',
        skill: 'Text Structure and Purpose',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `The immersive gallery installation <em>Meridian Hall</em>, staged in an abandoned nineteenth-century railway depot in Milan, divides visitors along diverging iron catwalks suspended above twenty-four synchronized sound chambers. Spectators, who choose their own turns at unmarked junctions while musicians perform overlapping, non-repeating scores below, inevitably miss more than three-quarters of the live composition. The work's critique of omniscient historical narrative thus depends on the perceptual partiality enforced by the depot's sprawling, bifurcated architecture.`,
        stem: `What does the text most strongly suggest about <em>Meridian Hall</em>'s relationship to its physical setting?`,
        choices: [
          { label: 'A', html: 'Staging the work in Milan allowed its creators to incorporate historical musical traditions that venues in other cities could not accommodate.' },
          { label: 'B', html: 'Visitors generally leave the installation frustrated because the unmarked junctions prevent them from hearing the complete composition.' },
          { label: 'C', html: 'The installation\'s reliance on a specific architectural layout would likely make it difficult to replicate faithfully in a conventional performance space.' },
          { label: 'D', html: 'Visitors who follow a planned route across the catwalks are likely to hear a substantially more coherent score than visitors who choose turns at random.' }
        ],
        key: 'C',
        explanation: `Modeled on official Band-7 reasoning (cf. Sleep No More): because the work's central thematic effect ("perceptual partiality") depends directly on the depot's sprawling, bifurcated catwalks and twenty-four chambers, faithful reproduction in a conventional space would be difficult. A misattributes the effect to Milan; B invents visitor frustration; D invents a planned route.`
      },
      {
        number: 6,
        domain: 'Craft and Structure',
        skill: 'Text Structure and Purpose',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        poem: [
          'The surveyor drives his oak stake through the loam,',
          'And names the ridge by chain and azimuth;',
          'Beneath his boot the blind mole tunnels home,',
          'Unbound by border, deed, or monolith.'
        ],
        stem: `Which choice best states the main purpose of the text?`,
        choices: [
          { label: 'A', html: 'To criticize modern land surveying for disturbing subterranean wildlife habitats' },
          { label: 'B', html: 'To contrast human attempts to impose abstract boundaries on land with an animal\'s obliviousness to those divisions' },
          { label: 'C', html: 'To illustrate how surveying instruments determine elevation along wooded ridges' },
          { label: 'D', html: 'To argue that written property deeds outlast physical landmarks such as oak stakes' }
        ],
        key: 'B',
        explanation: `Lines 1–2 depict geometric human boundary-making ("chain and azimuth"), whereas lines 3–4 juxtapose the underground mole living "Unbound by border, deed, or monolith." A invents ecological protest; C is overly literal; D misreads line 4.`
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
            body: `Several reef-dwelling parrotfish species exhibit protandry or protogyny—sequential sex change across a lifetime. According to the size-advantage model of protogyny, when body size has minimal effect on female egg output but only relatively large males can monopolize spawning harems, an individual maximizes lifetime reproductive fitness by reproducing as a female while small and transitioning to male only once it exceeds a competitive size threshold relative to rival males.`
          },
          {
            label: 'Text 2',
            body: `To test sex-change triggers in bluehead wrasses, marine biologists placed wild-caught fish reflecting natural reef size distributions into two identical mixed-sex enclosures. At the onset of spawning, the team removed every male from Enclosure A while leaving Enclosure B untouched. Within three weeks, 78 percent of the largest females in Enclosure A initiated transition into breeding males, whereas zero females transitioned in Enclosure B.`
          }
        ],
        stem: `Based on the texts, which choice best explains the difference between the outcomes in Enclosure A and Enclosure B (Text 2) using the model presented in Text 1?`,
        choices: [
          { label: 'A', html: 'Removing males from Enclosure A left spawning territories vacant so even the smallest females could gain an advantage by becoming male, whereas only the largest females in Enclosure B could successfully claim harems.' },
          { label: 'B', html: 'With rival males removed from Enclosure A, larger females met the relative size threshold needed to monopolize harems as males, whereas females in Enclosure B remained smaller than resident males and therefore achieved higher fitness by staying female.' },
          { label: 'C', html: 'Body size ceased to matter for reproductive fitness in Enclosure A once males were removed, eliminating any incentive to change sex, whereas resident males in Enclosure B made body size decisive for female egg output.' },
          { label: 'D', html: 'Because Enclosure A contained no males, females could not fertilize their eggs unless some became male, whereas the presence of males in Enclosure B allowed females to spawn without undergoing sex change.' }
        ],
        key: 'B',
        explanation: `Modeled directly on official Band-7 Cross-Text Model Application (1917ba9a): Text 1 defines a *relative* competitive size threshold against rival males. Removing males in Enclosure A lowered that relative threshold so larger females gained fitness by switching, whereas resident males in Enclosure B kept switching disadvantageous. Trap D is biological common sense (needing males to fertilize eggs) yet WRONG because it ignores Text 1's individual size-advantage model! Trap A contradicts "zero females transitioned in Enclosure B" and "even the smallest"; Trap C flatly contradicts both texts.`
      },
      {
        number: 8,
        domain: 'Information and Ideas',
        skill: 'Central Ideas and Details',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Historians of early printing once assumed that the spread of movable-type presses across fifteenth-century Europe swiftly displaced hand-copied manuscripts. Yet inventories from Renaissance monastery and university libraries reveal that scribal production actually expanded for decades alongside print: scholars routinely hired scribes to copy specialized Greek commentaries whose narrow readership could not justify the high upfront cost of setting type, and even printed volumes were frequently bound together with handwritten marginal treatises.`,
        stem: `Which choice best states the main idea of the text?`,
        choices: [
          { label: 'A', html: 'Fifteenth-century printers lacked the technical ability to cast movable type for Greek texts.' },
          { label: 'B', html: 'Library inventories show that rather than immediately eliminating manuscript copying, early print coexisted with—and in specialized niches even coincided with growth in—scribal production.' },
          { label: 'C', html: 'Renaissance scholars preferred handwritten manuscripts to printed books because manuscripts were cheaper to produce in large editions.' },
          { label: 'D', html: 'Monastery libraries refused to acquire printed books until scribes stopped producing handwritten marginal treatises.' }
        ],
        key: 'B',
        explanation: `Choice B accurately synthesizes the revisionist evidence: scribal production expanded alongside print for niche works where type-setting was uneconomical. A misinterprets economic cost as technical inability; C reverses the economics of large editions; D contradicts "printed volumes were frequently bound together with handwritten marginal treatises."`
      },
      {
        number: 9,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Textual',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Cognitive scientists studying mental imagery distinguish between "vivid visualizers" and individuals with congenital aphantasia, who report no conscious visual imagery when recalling familiar scenes. One hypothesis holds that aphantasic individuals still store visual information in early visual cortex during memory tasks, but lack the top-down frontoparietal feedback signal needed to bring that stored representation into conscious awareness.`,
        stem: `Which finding from a neuroimaging study would most directly support this hypothesis?`,
        choices: [
          { label: 'A', html: 'When asked to recall a previously viewed geometric shape, aphantasic participants show shape-specific neural patterns in early visual cortex comparable to those of vivid visualizers, yet display markedly weaker functional connectivity between frontoparietal regions and early visual cortex.' },
          { label: 'B', html: 'Aphantasic participants score identically to vivid visualizers on verbal trivia tests that do not require recalling visual details.' },
          { label: 'C', html: 'When viewing photographs directly with their eyes open, aphantasic participants exhibit normal neural activation in early visual cortex.' },
          { label: 'D', html: 'Vivid visualizers show higher overall brain metabolism during sleep than aphantasic participants do.' }
        ],
        key: 'A',
        explanation: `Choice A confirms BOTH halves of the mechanistic hypothesis during *memory recall*: intact visual-cortex representation PLUS weakened frontoparietal-to-visual-cortex feedback connectivity. B tests non-visual trivia; C tests direct perception rather than memory recall; D tests sleep metabolism.`
      },
      {
        number: 10,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Textual',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Paleoclimatologists studying the abrupt cooling event known as the Younger Dryas (roughly 12,900 years ago) have long argued that a massive outburst of glacial meltwater from North America's Lake Agassiz flooded the North Atlantic, diluting surface salinity and shutting down warm ocean overturning currents. Critics object that the cooling may instead have been triggered by a cluster of high-latitude volcanic eruptions whose sulfate aerosols reflected incoming sunlight.`,
        stem: `Which finding, if true, would most directly weaken the critics' alternative explanation?`,
        choices: [
          { label: 'A', html: 'Greenland ice cores spanning the onset of the Younger Dryas show no anomalous volcanic sulfate spikes during the century immediately preceding or accompanying the initial temperature plunge.' },
          { label: 'B', html: 'Marine sediment cores from the South Atlantic show modest warming during the middle of the Younger Dryas.' },
          { label: 'C', html: 'Geological mapping confirms that Lake Agassiz drained several times during later millennia when global temperatures remained stable.' },
          { label: 'D', html: 'Modern climate models indicate that large tropical volcanic eruptions can cool global temperatures for two to three years.' }
        ],
        key: 'A',
        explanation: `The critics' hypothesis depends on sulfate aerosols from high-latitude volcanic eruptions triggering the onset of cooling. An absence of volcanic sulfate spikes in Greenland ice cores across the onset window directly undercuts that trigger. C actually weakens the *meltwater* hypothesis instead!`
      },
      {
        number: 11,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Quantitative',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Political economists hypothesized that when municipal bond ratings are downgraded, cities governed by elected mayors raise local property taxes at a substantially higher rate than cities governed by appointed city managers, because elected mayors face stronger pressure to avoid cutting visible public services. The researchers analyzed 600 downgraded municipalities over a five-year window.`,
        table: {
          title: 'Fiscal Responses Among 600 Municipalities After a Bond Downgrade',
          headers: ['Primary Fiscal Response', 'Mayor-Council Cities (n = 300)', 'Council-Manager Cities (n = 300)'],
          rows: [
            ['No Tax Increase or Major Service Cut', '174', '168'],
            ['Raised Property Taxes', '69', '72'],
            ['Cut Capital Projects / Services', '57', '60']
          ]
        },
        stem: `Which choice best describes data from the table that weaken the political economists' hypothesis?`,
        choices: [
          { label: 'A', html: 'More than half of the mayor-council cities (174 of 300) responded to a bond downgrade without raising property taxes or cutting major services.' },
          { label: 'B', html: 'Only 69 of the 300 mayor-council cities raised property taxes following a bond downgrade.' },
          { label: 'C', html: 'The share of cities that raised property taxes was virtually indistinguishable across mayor-council cities (23%) and council-manager cities (24%).' },
          { label: 'D', html: 'Among council-manager cities, more municipalities raised property taxes (72) than cut capital projects or services (60).' }
        ],
        key: 'C',
        explanation: `Every choice cites accurate numbers, yet A, B, and D examine only a single governance type. Only Choice C directly tests—and refutes—the comparative hypothesis by showing that property-tax hikes occurred at nearly identical rates (69/300 = 23% vs. 72/300 = 24%) regardless of governance structure.`
      },
      {
        number: 12,
        domain: 'Information and Ideas',
        skill: 'Command of Evidence: Quantitative',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        passage: `An agronomist studying intercropping hypothesized that pairing nitrogen-fixing legumes with cereal crops increases total combined calorie yield per hectare over monoculture plots only when synthetic nitrogen fertilizer is withheld; under heavy fertilization, competition for light should erase the intercropping advantage.`,
        table: {
          title: 'Combined Grain Energy Yield (Mcal/ha) by Cropping System and Fertilizer Regime',
          headers: ['Cropping System', 'Zero Synthetic N', 'Moderate Synthetic N', 'Heavy Synthetic N'],
          rows: [
            ['Wheat Monoculture', '14,200', '21,500', '26,400'],
            ['Faba Bean Monoculture', '11,800', '12,600', '12,900'],
            ['Wheat + Faba Bean Intercrop', '17,900', '22,100', '24,100']
          ]
        },
        stem: `Which choice most effectively uses data from the table to support BOTH parts of the agronomist's hypothesis?`,
        choices: [
          { label: 'A', html: 'Under zero synthetic nitrogen, the Wheat + Faba Bean Intercrop outperformed both monocultures (17,900 vs. 14,200 and 11,800 Mcal/ha), whereas under heavy nitrogen, Wheat Monoculture surpassed the intercrop (26,400 vs. 24,100 Mcal/ha).' },
          { label: 'B', html: 'Faba Bean Monoculture produced the lowest energy yield across all three fertilizer regimes, peaking at 12,900 Mcal/ha under heavy nitrogen.' },
          { label: 'C', html: 'The Wheat + Faba Bean Intercrop increased its yield from 17,900 Mcal/ha at zero nitrogen to 24,100 Mcal/ha at heavy nitrogen.' },
          { label: 'D', html: 'Under moderate nitrogen, Wheat Monoculture produced 21,500 Mcal/ha, which was higher than Faba Bean Monoculture but lower than the intercrop.' }
        ],
        key: 'A',
        explanation: `Choice A supplies exact numbers proving BOTH clauses of the hypothesis: intercrop leads at zero N (17,900 > 14,200 & 11,800) AND loses its advantage to wheat monoculture under heavy N (24,100 < 26,400).`
      },
      {
        number: 13,
        domain: 'Information and Ideas',
        skill: 'Inferences',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `In an influential 2012 survey of North American songbird declines, ornithologists calculated population trends exclusively from Breeding Bird Survey routes located along paved secondary roads. A subsequent 2023 acoustic study deployed autonomous microphones both along those exact roadside routes and deep inside roadless forest interiors across the same counties. For forest-interior warblers, roadside routes showed a 38 percent drop over the decade, whereas interior microphones recorded a decline of only 9 percent—even though overall regional traffic density doubled during that span. Taken together, these findings suggest that ______`,
        stem: `Which choice most logically completes the text?`,
        choices: [
          { label: 'A', html: 'forest-interior warblers have largely adapted to highway noise and no longer avoid nesting near paved secondary roads.' },
          { label: 'B', html: 'the steep warbler decline inferred from roadside survey routes likely conflated true regional population loss with birds relocating away from increasingly noisy roadsides.' },
          { label: 'C', html: 'autonomous microphones are less sensitive to warbler vocalizations inside dense forest interiors than human observers are along open roads.' },
          { label: 'D', html: 'overall songbird populations across North America increased during the decade despite doubling regional traffic density.' }
        ],
        key: 'B',
        explanation: `Because traffic doubled while interior populations dropped only 9% versus 38% along roadsides, birds moving away from noisier roadsides into interiors would inflate the apparent decline measured by roadside-only surveys—conflating local redistribution with regional population collapse. A reverses the avoidance effect; C would make interior counts artificially *lower*, not higher; D contradicts even the 9% interior decline.`
      },
      {
        number: 14,
        domain: 'Information and Ideas',
        skill: 'Inferences',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Archaeometallurgists analyzing Bronze Age tin ingots recovered from shipwrecks off the coast of Israel found tin isotope ratios matching ore deposits in Cornwall, England, more than 4,000 kilometers away. Yet tin mines in Central Asia also exhibit overlapping isotope signatures, and chemical trace-element impurities alone cannot separate the two regions when ingots were remelted and blended in Mediterranean entrepôts. Because several shipwrecked ingots carry engraved Cypro-Minoan marks applied at eastern Mediterranean transshipment ports, determining the original geological source of blended Bronze Age tin requires researchers to ______`,
        stem: `Which choice most logically completes the text?`,
        choices: [
          { label: 'A', html: 'conclude that all ingots bearing Cypro-Minoan marks were mined exclusively in Cornwall rather than Central Asia.' },
          { label: 'B', html: 'recognize that isotope ratios and port markings on remelted ingots are insufficient on their own to distinguish Cornish from Central Asian tin without unblended smelting evidence.' },
          { label: 'C', html: 'dismiss shipwreck cargoes as forged artifacts created after the end of the Bronze Age.' },
          { label: 'D', html: 'rely solely on trace-element impurities rather than tin isotope ratios when analyzing remelted ingots.' }
        ],
        key: 'B',
        explanation: `Isotopes overlap between Cornwall and Central Asia, trace elements fail after remelting/blending, and Cypro-Minoan marks reflect *transshipment* rather than original mining—so those indicators alone cannot separate the two sources. A and D directly contradict the passage; C is unsupported.`
      },
      {
        number: 15,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `In 1974, paleoanthropologist Donald Johanson's team unearthed forty percent of an early hominin skeleton in Ethiopia's Afar ______ the fossil, formally cataloged as AL 288-1 and nicknamed "Lucy," revealed that habitual bipedalism evolved well before substantial brain expansion.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'Triangle,' },
          { label: 'B', html: 'Triangle' },
          { label: 'C', html: 'Triangle;' },
          { label: 'D', html: 'Triangle, which' }
        ],
        key: 'C',
        explanation: `Two independent clauses ("In 1974, ... Afar Triangle" and "the fossil, ... revealed that...") require a semicolon. A is a comma splice; B is a run-on; D leaves "the fossil" stranded grammatically.`
      },
      {
        number: 16,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Although prized by collectors for their iridescent glazes, ______ because lead oxides used in eighteenth-century kilns gradually leach into acidic liquids.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'curators advise against serving food in antique majolica bowls' },
          { label: 'B', html: 'antique majolica bowls\' decorative glazes make them unsafe for serving food' },
          { label: 'C', html: 'antique majolica bowls are unsafe for serving food' },
          { label: 'D', html: 'serving food in antique majolica bowls is strongly discouraged' }
        ],
        key: 'C',
        explanation: `"Although prized by collectors for their iridescent glazes" must directly modify "antique majolica bowls" (not "curators", not possessive "glazes", and not the gerund "serving food").`
      },
      {
        number: 17,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `When reconstructing extinct vocal tracts from fossilized hyoid bones, paleobiologists must account for soft cartilage that rarely fossilizes. In a recent study, anatomists ______ CT scans of thirty-two primate larynges, structures whose ligament geometry strongly predicts vocal range, built a three-dimensional model of Neanderthal vowel acoustics.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'analyzed' },
          { label: 'B', html: 'analyzing' },
          { label: 'C', html: 'were analyzing' },
          { label: 'D', html: 'had analyzed' }
        ],
        key: 'B',
        explanation: `The subject "anatomists" already has its finite main verb "built" later in the sentence; therefore the blank requires the nonfinite participle "analyzing" to open the modifying phrase.`
      },
      {
        number: 18,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `A five-year acoustic study recorded nocturnal frog calls across forty-two wetlands in Costa Rica. ______ concluded that artificial highway lighting disrupted mating choruses even in ponds shielded from traffic noise by earthen berms.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'Herpetologist Diego Navarro' },
          { label: 'B', html: 'Herpetologist, Diego Navarro,' },
          { label: 'C', html: 'Herpetologist Diego Navarro,' },
          { label: 'D', html: 'Herpetologist: Diego Navarro' }
        ],
        key: 'A',
        explanation: `No punctuation separates the title "Herpetologist" from the proper noun "Diego Navarro," and no comma separates the subject from its verb "concluded."`
      },
      {
        number: 19,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `During the 1930s, composer Florence Price wove African American spiritual motifs into classical symphonic ______ her <em>Symphony in E Minor</em>, premiered by the Chicago Symphony Orchestra in 1933, became the first symphony by a Black woman performed by a major American orchestra.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'forms, in fact,' },
          { label: 'B', html: 'forms; in fact,' },
          { label: 'C', html: 'forms in fact,' },
          { label: 'D', html: 'forms, and; in fact,' }
        ],
        key: 'B',
        explanation: `Two independent clauses linked by the transitional phrase "in fact" require a semicolon before "in fact" and a comma after it ("forms; in fact, her Symphony...").`
      },
      {
        number: 20,
        domain: 'Standard English Conventions',
        skill: 'Form, Structure, and Sense',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Neither the thermal expansion of deep ocean water nor the accelerated calving of West Antarctic ice shelves ______ fully captured in the first-generation sea-level projections published in 1990.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'was' },
          { label: 'B', html: 'were' },
          { label: 'C', html: 'is' },
          { label: 'D', html: 'has been' }
        ],
        key: 'A',
        explanation: `Careful! Look at the head noun of the nearer subject: "the accelerated *calving* of West Antarctic ice shelves"—the head noun is singular "calving" (NOT the object of the preposition "shelves")! Paired with the 1990 past context, singular past-tense "was" is required. Trap B falls for nearest-noun plural "shelves."`
      },
      {
        number: 21,
        domain: 'Standard English Conventions',
        skill: 'Boundaries',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `To calibrate radiocarbon dates beyond ten thousand years, geochronologists cross-check tree-ring chronologies against three independent ______ stalagmites from Hulu Cave in China, whose uranium-thorium ratios anchor atmospheric carbon levels; laminated lake sediments from Lake Suigetsu in Japan; and fossilized coral reefs off Barbados.`,
        stem: `Which choice completes the text so that it conforms to the conventions of Standard English?`,
        choices: [
          { label: 'A', html: 'archives, calcite' },
          { label: 'B', html: 'archives; calcite' },
          { label: 'C', html: 'archives: calcite' },
          { label: 'D', html: 'archives calcite' }
        ],
        key: 'C',
        explanation: `A colon correctly introduces the three-part complex list whose items contain internal commas and are therefore delimited by semicolons.`
      },
      {
        number: 22,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Historian Natalie Zemon Davis reconstructed sixteenth-century French peasant life from courtroom transcripts that officials had recorded primarily to prosecute property disputes. ______ those dry legal depositions inadvertently preserved vivid vernacular dialogue, household inventories, and neighborhood alliances rarely documented in formal chronicles.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'Even so,' },
          { label: 'B', html: 'In other words,' },
          { label: 'C', html: 'To that end,' },
          { label: 'D', html: 'Fittingly,' }
        ],
        key: 'A',
        explanation: `Despite being recorded strictly to prosecute dry property disputes, the transcripts unexpectedly preserved rich social and vernacular detail—calling for the concessive transition "Even so,".`
      },
      {
        number: 23,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Urban foresters sought to cool heat-trapping asphalt corridors without planting shallow-rooted tree species whose roots buckle concrete sidewalks. ______ municipal crews began installing structural soil cells beneath new street trees to channel root growth deep underground while supporting pavement loads above.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'To that end,' },
          { label: 'B', html: 'Granted,' },
          { label: 'C', html: 'Conversely,' },
          { label: 'D', html: 'Again and again,' }
        ],
        key: 'A',
        explanation: `"To that end," means "in order to achieve that goal," directly linking the foresters' objective in sentence 1 to the engineering measure adopted in sentence 2.`
      },
      {
        number: 24,
        domain: 'Expression of Ideas',
        skill: 'Transitions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        passage: `Early twentieth-century astronomers initially cataloged the Andromeda Nebula as a swirling cloud of dust lying within the Milky Way. ______ in 1923, Edwin Hubble identified pulsating Cepheid variable stars inside Andromeda whose faintness placed the object millions of light-years away, proving it to be an independent galaxy.`,
        stem: `Which choice completes the text with the most logical transition?`,
        choices: [
          { label: 'A', html: 'As such,' },
          { label: 'B', html: 'Moreover,' },
          { label: 'C', html: 'Then,' },
          { label: 'D', html: 'For example,' }
        ],
        key: 'C',
        explanation: `"Then," marks the chronological turning point from the initial assumption to Hubble's 1923 breakthrough. A ("As such"), B ("Moreover"), and D ("For example") all misrepresent a reversal/chronological shift as logical continuation or illustration.`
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
          'The <em>Philosophical Transactions of the Royal Society</em> began publication in London in 1665.',
          'It is the world\'s oldest continuously published scientific journal.',
          'In 2022, historian of science Tessa Lindholm published the study <em>Letters from the Margins of the "Philosophical Transactions."</em>',
          'Lindholm\'s study tracks amateur provincial naturalists whose weather diaries and botanical sketches were excerpted in the journal during the 1700s.',
          'One contributor examined is Yorkshire apothecary Richard Richardson.'
        ],
        stem: `The student wants to introduce Tessa Lindholm's study to an audience already familiar with the <em>Philosophical Transactions of the Royal Society</em>. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'Tessa Lindholm\'s <em>Letters from the Margins of the "Philosophical Transactions"</em> tracks amateur provincial naturalists whose observations were excerpted in the journal during the 1700s.' },
          { label: 'B', html: '<em>Letters from the Margins of the "Philosophical Transactions"</em> examines contributors to the world\'s oldest continuously published scientific journal, launched in London in 1665.' },
          { label: 'C', html: 'First published in London in 1665, the <em>Philosophical Transactions of the Royal Society</em> is referenced in the title of Tessa Lindholm\'s 2022 study.' },
          { label: 'D', html: 'Yorkshire apothecary Richard Richardson is one amateur naturalist whose observations appeared in the <em>Philosophical Transactions</em> and are examined by Tessa Lindholm.' }
        ],
        key: 'A',
        explanation: `Choice A cleanly introduces Lindholm's study and its focus without wasting words explaining the journal's 1665 founding to an audience already familiar with it (eliminating B and C). Choice D foregrounds a single contributor instead of introducing the study.`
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
          'In 1962, marine biologist Rachel Carson published <em>Silent Spring</em>, documenting ecological harms caused by indiscriminate pesticide spraying.',
          'During the 1940s, while editing U.S. Fish and Wildlife Service bulletins, Carson had initially viewed synthetic pesticides like DDT as promising public-health tools when carefully targeted.',
          'In 1958, a friend in Duxbury, Massachusetts, sent Carson a letter describing dozens of dead songbirds found after aerial DDT spraying for mosquitoes.',
          'Subsequent field reports of collapsing raptor populations convinced Carson that broad-spectrum synthetic chemicals posed systemic risks to food webs.'
        ],
        stem: `The student wants to place the publication of <em>Silent Spring</em> in the context of Rachel Carson's changing perspective on synthetic pesticides. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'A 1958 letter reporting dead songbirds in Massachusetts prompted Rachel Carson, who had once viewed targeted pesticides as promising tools, to reconsider synthetic chemicals.' },
          { label: 'B', html: 'Having initially regarded targeted synthetic pesticides as promising public-health tools in the 1940s, Rachel Carson grew alarmed by late-1950s reports of songbird and raptor die-offs and published <em>Silent Spring</em> in 1962.' },
          { label: 'C', html: 'Rachel Carson\'s skepticism toward synthetic pesticides began while she edited U.S. Fish and Wildlife Service bulletins in the 1940s, culminating in <em>Silent Spring</em>.' },
          { label: 'D', html: '<em>Silent Spring</em> might not have documented the dangers of DDT had Massachusetts officials not conducted aerial mosquito spraying in 1958.' }
        ],
        key: 'B',
        explanation: `Choice B accurately links her 1940s initial view, the late-1950s catalyst, and the 1962 publication of Silent Spring. Trap A omits Silent Spring; Trap C falsifies her 1940s stance; Trap D omits her evolving perspective.`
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
          'Astronomers classify star clusters in the Milky Way into two main types: open clusters and globular clusters.',
          'Open clusters contain hundreds to a few thousand young stars, lie mainly within the galaxy\'s spiral disk, and disperse within a few hundred million years.',
          'Globular clusters contain hundreds of thousands to millions of ancient stars, orbit in the galaxy\'s outer halo, and remain gravitationally bound for over ten billion years.',
          'The Pleiades is a well-known open cluster, whereas Omega Centauri is the largest globular cluster in the Milky Way.'
        ],
        stem: `The student wants to contrast the structural longevity and galactic location of open clusters with those of globular clusters. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
        choices: [
          { label: 'A', html: 'The Pleiades is an open cluster containing young stars, whereas Omega Centauri is the Milky Way\'s largest globular cluster.' },
          { label: 'B', html: 'Unlike open clusters, which reside in the Milky Way\'s spiral disk and disperse within a few hundred million years, globular clusters orbit in the outer halo and remain gravitationally bound for over ten billion years.' },
          { label: 'C', html: 'Open clusters contain far fewer stars than globular clusters, which hold hundreds of thousands to millions of ancient stars in the galaxy\'s outer halo.' },
          { label: 'D', html: 'Both open clusters and globular clusters belong to the Milky Way, though globular clusters contain ancient stars that remain bound for billions of years.' }
        ],
        key: 'B',
        explanation: `Only Choice B explicitly contrasts BOTH requested dimensions—location (spiral disk vs. outer halo) and structural longevity (disperse in a few hundred million years vs. remain bound for over ten billion years)—for both cluster types.`
      }
    ]
  }
];

const MATH_MODULES = [
  // =========================================================================
  // MATH — MODULE 1 (BAND 6–7 HARD ROUTING MODULE)
  // =========================================================================
  {
    id: 'math-m1',
    section: 'Math',
    sectionNumber: 2,
    moduleNumber: 1,
    tier: 'Band 7 Hard • Module 1',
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
        skill: 'Systems of Linear Equations with No Solution',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In the system of equations below, <span class="math"><i>p</i></span> and <span class="math"><i>q</i></span> are constants:<br><div style="margin:10px 0 10px 18px;"><span class="math"><span class="frac"><span class="num">2</span><span class="den">5</span></span><i>x</i> &minus; <span class="frac"><span class="num">3</span><span class="den">4</span></span><i>y</i> = 7</span><br><span class="math"><i>px</i> &minus; 15<i>y</i> = <i>q</i></span></div>If the system has no solution, which of the following must be true?`,
        choices: [
          { label: 'A', html: '<span class="math"><i>p</i> = 8</span> and <span class="math"><i>q</i> = 140</span>' },
          { label: 'B', html: '<span class="math"><i>p</i> = 8</span> and <span class="math"><i>q</i> &ne; 140</span>' },
          { label: 'C', html: '<span class="math"><i>p</i> = &minus;8</span> and <span class="math"><i>q</i> &ne; 140</span>' },
          { label: 'D', html: '<span class="math"><i>p</i> &ne; 8</span> and <span class="math"><i>q</i> = 140</span>' }
        ],
        key: 'B',
        explanation: `Multiply the first equation by 20 to match the y-coefficient (&minus;15): 8x &minus; 15y = 140. For parallel distinct lines (no solution), the x-coefficients must match (p = 8) while the constant terms differ (q ≠ 140).`
      },
      {
        number: 2,
        domain: 'Advanced Math',
        skill: 'Quadratic Structure and Sum of Solutions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In the equation <span class="math">(<i>x</i> &minus; <i>k</i>)<sup>2</sup> = 4<i>x</i> &minus; 4<i>k</i> + 21</span>, where <span class="math"><i>k</i></span> is a positive constant, what is the sum of the solutions to the equation in terms of <span class="math"><i>k</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">4</span>' },
          { label: 'B', html: '<span class="math">2<i>k</i> &minus; 4</span>' },
          { label: 'C', html: '<span class="math">2<i>k</i> + 4</span>' },
          { label: 'D', html: '<span class="math"><i>k</i><sup>2</sup> + 4<i>k</i> &minus; 21</span>' }
        ],
        key: 'C',
        explanation: `Let u = x &minus; k: u² = 4u + 21 → u² &minus; 4u &minus; 21 = (u &minus; 7)(u + 3) = 0, so x &minus; k = 7 (x = k + 7) or x &minus; k = &minus;3 (x = k &minus; 3). Their sum is (k + 7) + (k &minus; 3) = 2k + 4.`
      },
      {
        number: 3,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Chained Percentage Relationships',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The positive number <span class="math"><i>a</i></span> is <span class="math">240%</span> of the positive number <span class="math"><i>b</i></span>, and <span class="math"><i>b</i></span> is <span class="math">35%</span> of the positive number <span class="math"><i>c</i></span>. If <span class="math"><i>a</i></span> is <span class="math"><i>p</i>%</span> of <span class="math"><i>c</i></span>, what is the value of <span class="math"><i>p</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">84</span>' },
          { label: 'B', html: '<span class="math">119</span>' },
          { label: 'C', html: '<span class="math">205</span>' },
          { label: 'D', html: '<span class="math">275</span>' }
        ],
        key: 'A',
        explanation: `Translate directly: a = 2.40b and b = 0.35c, so a = 2.40(0.35c) = 0.84c, which means a is 84% of c (p = 84). Trap B misreads "240% of" as "240% more than" (3.40 × 35 = 119).`
      },
      {
        number: 4,
        domain: 'Geometry and Trigonometry',
        skill: 'Right Triangles and Trigonometry',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        figure: {
          svg: `<svg viewBox="0 0 260 225" width="240" aria-label="Right triangle DEF with right angle at F and hypotenuse DE of length 34">
            <polygon points="40,192 212,192 212,32" fill="none" stroke="#0c2340" stroke-width="2.2" stroke-linejoin="round"/>
            <rect x="196" y="176" width="16" height="16" fill="none" stroke="#0c2340" stroke-width="1.6"/>
            <text x="20" y="200" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">D</text>
            <text x="219" y="200" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">F</text>
            <text x="214" y="24" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">E</text>
            <text x="102" y="102" font-family="Georgia,serif" font-size="15" font-weight="600" fill="#0c2340">34</text>
          </svg>`,
          note: 'Note: Figure not drawn to scale.'
        },
        stem: `Triangle <span class="math"><i>DEF</i></span> shown is a right triangle with right angle <span class="math"><i>F</i></span>, hypotenuse <span class="math"><i>DE</i> = 34</span>, and <span class="math">sin(&ang;<i>E</i>) = <span class="frac"><span class="num">8</span><span class="den">17</span></span></span>. What is the length of side <span class="math"><i>EF</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">15</span>' },
          { label: 'B', html: '<span class="math">16</span>' },
          { label: 'C', html: '<span class="math">30</span>' },
          { label: 'D', html: '<span class="math">32</span>' }
        ],
        key: 'C',
        explanation: `Because sin(∠E) = DF / DE = 8/17 and DE = 34, DF = (8/17)(34) = 16. By the Pythagorean theorem, EF = √(34² &minus; 16²) = √(1156 &minus; 256) = √900 = 30. Trap B gives opposite leg DF instead of adjacent leg EF.`
      },
      {
        number: 5,
        domain: 'Algebra',
        skill: 'Transformations of Linear Functions',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `In the <span class="math"><i>xy</i></span>-plane, the graph of the linear function <span class="math"><i>y</i> = <i>f</i>(<i>x</i>)</span> passes through <span class="math">(3, &minus;8)</span> and <span class="math">(9, 10)</span>. If <span class="math"><i>g</i>(<i>x</i>) = <i>f</i>(<i>x</i> + 4) &minus; 7</span>, what is the <span class="math"><i>x</i></span>-coordinate of the <span class="math"><i>x</i></span>-intercept of the graph of <span class="math"><i>y</i> = <i>g</i>(<i>x</i>)</span>?`,
        key: '4',
        acceptedAnswers: ['4'],
        explanation: `Slope of f is (10 &minus; (&minus;8)) / (9 &minus; 3) = 18/6 = 3, giving f(x) = 3(x &minus; 3) &minus; 8 = 3x &minus; 17. Then g(x) = 3(x + 4) &minus; 17 &minus; 7 = 3x &minus; 12. Setting g(x) = 0 gives x = 4.`
      },
      {
        number: 6,
        domain: 'Advanced Math',
        skill: 'Rational Exponents',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `If <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are positive real numbers such that <span class="math"><span class="frac"><span class="num"><i>a</i><sup>3/4</sup><i>b</i><sup>&minus;1/2</sup></span><span class="den"><i>a</i><sup>&minus;1/4</sup><i>b</i><sup>3/2</sup></span></span> = 8</span> and <span class="math"><i>b</i> = <span class="frac"><span class="num">1</span><span class="den">4</span></span></span>, what is the value of <span class="math"><i>a</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math"><span class="frac"><span class="num">1</span><span class="den">2</span></span></span>' },
          { label: 'B', html: '<span class="math">2</span>' },
          { label: 'C', html: '<span class="math">32</span>' },
          { label: 'D', html: '<span class="math">128</span>' }
        ],
        key: 'A',
        explanation: `Subtract exponents: a^(3/4 &minus; (&minus;1/4)) · b^(&minus;1/2 &minus; 3/2) = a¹ · b^(&minus;2) = a / b² = 8. Substituting b = 1/4 gives a / (1/16) = 16a = 8, so a = 1/2.`
      },
      {
        number: 7,
        domain: 'Algebra',
        skill: 'Systems of Linear Inequalities',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `If real numbers <span class="math"><i>x</i></span> and <span class="math"><i>y</i></span> satisfy the system of inequalities <span class="math">2<i>x</i> + 3<i>y</i> &ge; 19</span> and <span class="math">4<i>x</i> &minus; <i>y</i> &ge; 3</span>, what is the minimum possible value of <span class="math"><i>x</i> + <i>y</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">5</span>' },
          { label: 'B', html: '<span class="math">7</span>' },
          { label: 'C', html: '<span class="math">9</span>' },
          { label: 'D', html: '<span class="math">11</span>' }
        ],
        key: 'B',
        explanation: `Form the positive linear combination (5/14)(2x + 3y) + (1/14)(4x &minus; y) ≥ (5/14)(19) + (1/14)(3) → x + y ≥ 98/14 = 7. Equality is attained at the boundary intersection (x, y) = (2, 5), giving x + y = 7.`
      },
      {
        number: 8,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Linear Transformations of Mean and Standard Deviation',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `Dataset <span class="math"><i>X</i></span> consists of 25 measurements with a mean of <span class="math">18</span> and a standard deviation of <span class="math">4.2</span>. Dataset <span class="math"><i>Y</i></span> is created by multiplying each value in Dataset <span class="math"><i>X</i></span> by <span class="math">3</span> and then subtracting <span class="math">10</span>. What are the mean and standard deviation of Dataset <span class="math"><i>Y</i></span>?`,
        choices: [
          { label: 'A', html: 'Mean = 44, standard deviation = 2.6' },
          { label: 'B', html: 'Mean = 44, standard deviation = 12.6' },
          { label: 'C', html: 'Mean = 54, standard deviation = 12.6' },
          { label: 'D', html: 'Mean = 44, standard deviation = 4.2' }
        ],
        key: 'B',
        explanation: `Under the linear transformation Y = 3X &minus; 10, the mean transforms to 3(18) &minus; 10 = 44, while standard deviation scales only by the multiplier |3| (unaffected by shifting by &minus;10): 3 × 4.2 = 12.6.`
      },
      {
        number: 9,
        domain: 'Algebra',
        skill: 'Infinitely Many Solutions with Parameters',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `In the system of equations <span class="math"><i>ax</i> + <i>by</i> = 18</span> and <span class="math">6<i>x</i> &minus; 9<i>y</i> = 27</span>, <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are constants. If the system has infinitely many solutions, what is the value of <span class="math"><i>a</i> &minus; <i>b</i></span>?`,
        key: '10',
        acceptedAnswers: ['10'],
        explanation: `Scaling 6x &minus; 9y = 27 by 18/27 = 2/3 produces 4x &minus; 6y = 18, so a = 4 and b = &minus;6. Therefore a &minus; b = 4 &minus; (&minus;6) = 10.`
      },
      {
        number: 10,
        domain: 'Advanced Math',
        skill: 'Integer Factorability of Quadratics',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The expression <span class="math">6<i>x</i><sup>2</sup> + <i>kx</i> &minus; 15</span> can be written in the form <span class="math">(<i>px</i> + <i>r</i>)(<i>qx</i> + <i>s</i>)</span>, where <span class="math"><i>p</i></span>, <span class="math"><i>q</i></span>, <span class="math"><i>r</i></span>, and <span class="math"><i>s</i></span> are integers. Which of the following CANNOT be the value of <span class="math"><i>k</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;1</span>' },
          { label: 'B', html: '<span class="math">11</span>' },
          { label: 'C', html: '<span class="math">13</span>' },
          { label: 'D', html: '<span class="math">27</span>' }
        ],
        key: 'B',
        explanation: `Checking all integer factorizations with pq = 6 and rs = &minus;15: (2x+3)(3x&minus;5) gives k = &minus;1; (x+3)(6x&minus;5) gives k = 13; (x+5)(6x&minus;3) or (2x+1)(3x&minus;15) gives k = ±27. The complete set of possible |k| values is {1, 9, 13, 27, 43, 89}, so 11 is impossible.`
      },
      {
        number: 11,
        domain: 'Geometry and Trigonometry',
        skill: 'Circles and Arc Length Ratios',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        figure: {
          svg: `<svg viewBox="0 0 260 240" width="245" aria-label="Circle with center O, central angle x degrees subtending minor arc PSQ, and point R on major arc PRQ">
            <circle cx="130" cy="120" r="85" fill="none" stroke="#0c2340" stroke-width="2.1"/>
            <line x1="130" y1="120" x2="172.5" y2="46.4" stroke="#0c2340" stroke-width="1.9"/>
            <line x1="130" y1="120" x2="209.9" y2="149.1" stroke="#0c2340" stroke-width="1.9"/>
            <path d="M 144,95.8 A 28,28 0 0 1 156.3,129.6" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
            <circle cx="130" cy="120" r="3.5" fill="#0c2340"/>
            <circle cx="172.5" cy="46.4" r="3.5" fill="#0c2340"/>
            <circle cx="209.9" cy="149.1" r="3.5" fill="#0c2340"/>
            <circle cx="209.9" cy="90.9" r="3.5" fill="#0c2340"/>
            <circle cx="50.1" cy="149.1" r="3.5" fill="#0c2340"/>
            <text x="112" y="132" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">O</text>
            <text x="176" y="38" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">Q</text>
            <text x="219" y="160" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">P</text>
            <text x="220" y="92" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">S</text>
            <text x="30" y="160" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#0c2340">R</text>
            <text x="163" y="114" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#1d4ed8">x&deg;</text>
          </svg>`
        },
        stem: `The circle shown has center <span class="math"><i>O</i></span>, the length of minor arc <span class="math"><i>PSQ</i></span> is <span class="math">6&pi;</span>, and <span class="math"><i>x</i> = 80</span>. What is the length of major arc <span class="math"><i>PRQ</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">13.5&pi;</span>' },
          { label: 'B', html: '<span class="math">21&pi;</span>' },
          { label: 'C', html: '<span class="math">24&pi;</span>' },
          { label: 'D', html: '<span class="math">27&pi;</span>' }
        ],
        key: 'B',
        explanation: `Major arc PRQ is subtended by central angle 360° &minus; 80° = 280°. By proportionality of arc lengths to central angles, s / (6π) = 280 / 80 = 7/2, so s = 6π × (7/2) = 21π. Trap A is half the circumference; Trap D is the full circumference.`
      },
      {
        number: 12,
        domain: 'Algebra',
        skill: 'Relative Rate Linear Models',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `Two trains depart simultaneously from stations 455 miles apart and travel toward each other on parallel tracks. Train A travels 14 miles per hour faster than Train B. If the two trains pass each other after 3.5 hours, what is the speed of Train A, in miles per hour?`,
        choices: [
          { label: 'A', html: '<span class="math">58</span>' },
          { label: 'B', html: '<span class="math">65</span>' },
          { label: 'C', html: '<span class="math">72</span>' },
          { label: 'D', html: '<span class="math">79</span>' }
        ],
        key: 'C',
        explanation: `Combined closing speed is 455 / 3.5 = 130 mph. If Train A's speed is v, then Train B's speed is v &minus; 14, so v + (v &minus; 14) = 130 → 2v = 144 → v = 72 mph.`
      },
      {
        number: 13,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Median of Frequency Distributions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        table: {
          title: 'Quiz Scores for 40 Students',
          headers: ['Score', 'Frequency'],
          rows: [
            ['6', '7'],
            ['7', '9'],
            ['8', 'm'],
            ['9', 'n'],
            ['10', '6']
          ]
        },
        stem: `The frequency table summarizes the integer scores of 40 students, where <span class="math"><i>m</i></span> and <span class="math"><i>n</i></span> are positive integers. If the median score of the 40 students is <span class="math">8.5</span>, what is the value of <span class="math"><i>m</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">4</span>' },
          { label: 'B', html: '<span class="math">5</span>' },
          { label: 'C', html: '<span class="math">14</span>' },
          { label: 'D', html: '<span class="math">18</span>' }
        ],
        key: 'A',
        explanation: `For 40 ordered integer values, the median is the average of the 20th and 21st scores. A median of 8.5 requires the 20th score to be 8 and the 21st score to be 9. Since scores 6 and 7 account for 7 + 9 = 16 students, score 8 must occupy exactly positions 17 through 20, giving m = 4.`
      },
      {
        number: 14,
        domain: 'Advanced Math',
        skill: 'Polynomial Division and Equivalent Rational Forms',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The expression <span class="math"><span class="frac"><span class="num">4<i>x</i><sup>2</sup> &minus; 7<i>x</i> + 11</span><span class="den"><i>x</i> &minus; 2</span></span></span> is equivalent to <span class="math">4<i>x</i> + 1 + <span class="frac"><span class="num"><i>r</i></span><span class="den"><i>x</i> &minus; 2</span></span></span> for all <span class="math"><i>x</i> &ne; 2</span>, where <span class="math"><i>r</i></span> is a constant. What is the value of <span class="math"><i>r</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">9</span>' },
          { label: 'B', html: '<span class="math">11</span>' },
          { label: 'C', html: '<span class="math">13</span>' },
          { label: 'D', html: '<span class="math">25</span>' }
        ],
        key: 'C',
        explanation: `By the Remainder Theorem, r equals the numerator evaluated at x = 2: 4(2)² &minus; 7(2) + 11 = 16 &minus; 14 + 11 = 13. Equivalently, (4x + 1)(x &minus; 2) + r = 4x² &minus; 7x &minus; 2 + r = 4x² &minus; 7x + 11 → r = 13.`
      },
      {
        number: 15,
        domain: 'Algebra',
        skill: 'Piecewise Linear Cost Models',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `A print shop charges a flat setup fee of $120 plus $0.45 per booklet for the first 500 booklets, and $0.30 per booklet for each additional booklet beyond 500. If a customer's total bill was $450, how many total booklets did the customer order?`,
        key: '850',
        acceptedAnswers: ['850'],
        explanation: `The first 500 booklets cost 120 + 0.45(500) = $345. The remaining $450 &minus; $345 = $105 pays for 105 / 0.30 = 350 additional booklets, for a total of 500 + 350 = 850 booklets.`
      },
      {
        number: 16,
        domain: 'Advanced Math',
        skill: 'Discriminant Bounds for No Real Solutions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The equation <span class="math">3<i>x</i><sup>2</sup> + <i>kx</i> + 27 = 0</span> has no real solutions. What is the greatest possible integer value of the constant <span class="math"><i>k</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">16</span>' },
          { label: 'B', html: '<span class="math">17</span>' },
          { label: 'C', html: '<span class="math">18</span>' },
          { label: 'D', html: '<span class="math">19</span>' }
        ],
        key: 'B',
        explanation: `No real solutions require discriminant k² &minus; 4(3)(27) < 0 → k² < 324 → &minus;18 < k < 18. The greatest integer strictly less than 18 is 17 (k = 18 yields one real solution).`
      },
      {
        number: 17,
        domain: 'Geometry and Trigonometry',
        skill: 'Triangle Congruence Sufficiency',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In triangles <span class="math"><i>PQR</i></span> and <span class="math"><i>STU</i></span>, angles <span class="math"><i>Q</i></span> and <span class="math"><i>T</i></span> each have measure <span class="math">34&deg;</span>, and angles <span class="math"><i>R</i></span> and <span class="math"><i>U</i></span> each have measure <span class="math">52&deg;</span>. Which additional piece of information is sufficient to determine whether triangle <span class="math"><i>PQR</i></span> is congruent to triangle <span class="math"><i>STU</i></span>?`,
        choices: [
          { label: 'A', html: 'The measure of angle <span class="math"><i>P</i></span>' },
          { label: 'B', html: 'The length of side <span class="math"><i>PQ</i></span>' },
          { label: 'C', html: 'The lengths of sides <span class="math"><i>QR</i></span> and <span class="math"><i>TU</i></span>' },
          { label: 'D', html: 'No additional information is necessary.' }
        ],
        key: 'C',
        explanation: `Two pairs of congruent angles already establish that △PQR ~ △STU (AA similarity), where side QR corresponds to side TU. To determine whether two similar triangles are congruent (scale factor = 1), knowing the lengths of one pair of corresponding sides (QR and TU) is sufficient. Choice A is already determined (94°); Choice B gives only one triangle's side; Choice D confuses similarity with congruence.`
      },
      {
        number: 18,
        domain: 'Advanced Math',
        skill: 'Shifted Exponential Functions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The function <span class="math"><i>f</i></span> is defined by <span class="math"><i>f</i>(<i>x</i>) = <i>a</i>(0.5)<sup><i>x</i>/4</sup> + <i>c</i></span>, where <span class="math"><i>a</i></span> and <span class="math"><i>c</i></span> are constants. If <span class="math"><i>f</i>(0) = 52</span> and <span class="math"><i>f</i>(8) = 16</span>, what is the value of <span class="math"><i>c</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">4</span>' },
          { label: 'B', html: '<span class="math">8</span>' },
          { label: 'C', html: '<span class="math">12</span>' },
          { label: 'D', html: '<span class="math">16</span>' }
        ],
        key: 'A',
        explanation: `From f(0) = 52 we get a + c = 52. From f(8) = 16 we get a(0.5)² + c = 0.25a + c = 16. Subtracting gives 0.75a = 36 → a = 48, so c = 52 &minus; 48 = 4.`
      },
      {
        number: 19,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Subgroup Margin of Error',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        stem: `A random sample of 900 adults in a city of 400,000 found that 62% supported building a new municipal library, with a margin of error of 3.2%. A follow-up question on the same survey was answered only by the 225 parents in the sample, of whom 74% supported the library. Which statement is most accurate?`,
        choices: [
          { label: 'A', html: 'The margin of error for the parents subgroup estimate (74%) is larger than 3.2% because it is based on a smaller sample size.' },
          { label: 'B', html: 'The margin of error for the parents subgroup estimate is smaller than 3.2% because 74% is greater than 62%.' },
          { label: 'C', html: 'Exactly 248,000 adults in the city support building the new municipal library.' },
          { label: 'D', html: 'Because only 225 parents answered the follow-up question, the 62% city-wide estimate is statistically invalid.' }
        ],
        key: 'A',
        explanation: `Because margin of error is inversely proportional to √n, narrowing the estimate to a subgroup of 225 respondents (one-fourth the full sample size) roughly doubles the margin of error compared to the full 900-adult sample.`
      },
      {
        number: 20,
        domain: 'Advanced Math',
        skill: 'Nonlinear Systems and Vieta Shortcuts',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `In the <span class="math"><i>xy</i></span>-plane, the system of equations <span class="math"><i>y</i> = <i>x</i><sup>2</sup> &minus; 6<i>x</i> + 11</span> and <span class="math"><i>y</i> = 2<i>x</i> &minus; 1</span> has two solutions, <span class="math">(<i>x</i><sub>1</sub>, <i>y</i><sub>1</sub>)</span> and <span class="math">(<i>x</i><sub>2</sub>, <i>y</i><sub>2</sub>)</span>. What is the value of <span class="math"><i>y</i><sub>1</sub> + <i>y</i><sub>2</sub></span>?`,
        key: '14',
        acceptedAnswers: ['14'],
        explanation: `Set equations equal: x² &minus; 8x + 12 = (x &minus; 2)(x &minus; 6) = 0, giving x = 2 (y = 3) and x = 6 (y = 11). Thus y₁ + y₂ = 3 + 11 = 14 (or directly: 2(x₁ + x₂) &minus; 2 = 2(8) &minus; 2 = 14).`
      },
      {
        number: 21,
        domain: 'Geometry and Trigonometry',
        skill: 'Area and Volume of Cylinders',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        stem: `The circumference of the base of a right circular cylinder is <span class="math">16&pi;</span> meters, and the height of the cylinder is <span class="math">9</span> meters. What is the volume, in cubic meters, of the cylinder?`,
        choices: [
          { label: 'A', html: '<span class="math">72&pi;</span>' },
          { label: 'B', html: '<span class="math">144&pi;</span>' },
          { label: 'C', html: '<span class="math">576&pi;</span>' },
          { label: 'D', html: '<span class="math">2,304&pi;</span>' }
        ],
        key: 'C',
        explanation: `From C = 2πr = 16π, the radius is r = 8 meters. Volume V = πr²h = π(8²)(9) = 576π cubic meters. Trap B computes lateral surface area (16π × 9); Trap D squares the diameter (16² × 9).`
      },
      {
        number: 22,
        domain: 'Geometry and Trigonometry',
        skill: 'Right Triangle Area via Trigonometry',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `In triangle <span class="math"><i>KLM</i></span>, angle <span class="math"><i>L</i></span> is a right angle, the measure of angle <span class="math"><i>M</i></span> is <span class="math">29&deg;</span>, and the length of <span class="math"><i>LM</i></span> is <span class="math">24</span> units. If the area, in square units, of triangle <span class="math"><i>KLM</i></span> can be represented by the expression <span class="math"><i>k</i> tan 29&deg;</span>, where <span class="math"><i>k</i></span> is a constant, what is the value of <span class="math"><i>k</i></span>?`,
        key: '288',
        acceptedAnswers: ['288'],
        explanation: `Since ∠L = 90°, leg KL is opposite ∠M and leg LM = 24 is adjacent to ∠M. Thus tan 29° = KL / 24 → KL = 24 tan 29°. The triangle's area is (1/2)(LM)(KL) = (1/2)(24)(24 tan 29°) = 288 tan 29°, so k = 288.`
      }
    ]
  },

  // =========================================================================
  // MATH — MODULE 2 (BAND 7 UPPER TIER • DESMOS-RESISTANT 780–800 BAND)
  // =========================================================================
  {
    id: 'math-m2',
    section: 'Math',
    sectionNumber: 2,
    moduleNumber: 2,
    tier: 'Band 7 Upper Tier • Module 2',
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
        skill: 'Homogeneous Linear Ratios',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `If <span class="math"><span class="frac"><span class="num">3<i>x</i> &minus; 2<i>y</i></span><span class="den"><i>x</i> + 4<i>y</i></span></span> = <span class="frac"><span class="num">5</span><span class="den">7</span></span></span>, where <span class="math"><i>y</i> &ne; 0</span> and <span class="math"><i>x</i> + 4<i>y</i> &ne; 0</span>, what is the value of <span class="math"><span class="frac"><span class="num"><i>x</i></span><span class="den"><i>y</i></span></span></span>?`,
        choices: [
          { label: 'A', html: '<span class="math"><span class="frac"><span class="num">8</span><span class="den">17</span></span></span>' },
          { label: 'B', html: '<span class="math"><span class="frac"><span class="num">17</span><span class="den">8</span></span></span>' },
          { label: 'C', html: '<span class="math"><span class="frac"><span class="num">19</span><span class="den">8</span></span></span>' },
          { label: 'D', html: '<span class="math"><span class="frac"><span class="num">3</span><span class="den">4</span></span></span>' }
        ],
        key: 'B',
        explanation: `Cross-multiply: 7(3x &minus; 2y) = 5(x + 4y) → 21x &minus; 14y = 5x + 20y → 16x = 34y → x/y = 34/16 = 17/8.`
      },
      {
        number: 2,
        domain: 'Algebra',
        skill: 'Vertical Shifts and Intercepts of Linear Functions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The linear function <span class="math"><i>g</i></span> is defined by <span class="math"><i>g</i>(<i>x</i>) = <i>f</i>(<i>x</i>) + 9</span>, where <span class="math"><i>f</i></span> is a linear function. In the <span class="math"><i>xy</i></span>-plane, the graph of <span class="math"><i>y</i> = <i>g</i>(<i>x</i>)</span> passes through <span class="math">(&minus;4, 15)</span> and <span class="math">(2, &minus;3)</span>. What is the <span class="math"><i>x</i></span>-intercept of the graph of <span class="math"><i>y</i> = <i>f</i>(<i>x</i>)</span>?`,
        choices: [
          { label: 'A', html: '<span class="math">(&minus;2, 0)</span>' },
          { label: 'B', html: '<span class="math">(1, 0)</span>' },
          { label: 'C', html: '<span class="math">(2, 0)</span>' },
          { label: 'D', html: '<span class="math">(4, 0)</span>' }
        ],
        key: 'A',
        explanation: `Slope of g (and f) is (&minus;3 &minus; 15) / (2 &minus; (&minus;4)) = &minus;18/6 = &minus;3, giving g(x) = &minus;3x + 3. Then f(x) = g(x) &minus; 9 = &minus;3x &minus; 6, whose x-intercept is (&minus;2, 0). Trap B finds the x-intercept of g(x).`
      },
      {
        number: 3,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Density and Cubic Unit Conversions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `A metallic alloy has a density of <span class="math">8.4</span> grams per cubic centimeter. What is the mass, in kilograms, of a solid block of this alloy with a volume of <span class="math">0.05</span> cubic meters? (<span class="math">1</span> meter = <span class="math">100</span> centimeters; <span class="math">1</span> kilogram = <span class="math">1,000</span> grams)`,
        choices: [
          { label: 'A', html: '<span class="math">0.42</span>' },
          { label: 'B', html: '<span class="math">4.2</span>' },
          { label: 'C', html: '<span class="math">42</span>' },
          { label: 'D', html: '<span class="math">420</span>' }
        ],
        key: 'D',
        explanation: `Convert volume: 0.05 m³ × (100 cm/m)³ = 0.05 × 1,000,000 = 50,000 cm³. Mass = 50,000 × 8.4 = 420,000 g = 420 kg. Trap B multiplies by 100² instead of 100³.`
      },
      {
        number: 4,
        domain: 'Advanced Math',
        skill: 'Factored Cubic Polynomials',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The polynomial function <span class="math"><i>p</i></span> is defined by <span class="math"><i>p</i>(<i>x</i>) = <i>a</i>(<i>x</i> + 2)<sup>2</sup>(<i>x</i> &minus; 3)</span>, where <span class="math"><i>a</i></span> is a constant. If <span class="math"><i>p</i>(1) = &minus;36</span>, what is the value of <span class="math"><i>p</i>(4)</span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;72</span>' },
          { label: 'B', html: '<span class="math">36</span>' },
          { label: 'C', html: '<span class="math">72</span>' },
          { label: 'D', html: '<span class="math">108</span>' }
        ],
        key: 'C',
        explanation: `Evaluate at x = 1: a(3)²(&minus;2) = &minus;18a = &minus;36 → a = 2. Then p(4) = 2(4 + 2)²(4 &minus; 3) = 2(36)(1) = 72.`
      },
      {
        number: 5,
        domain: 'Geometry and Trigonometry',
        skill: 'Lines, Angles, and Similar Triangles',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        figure: {
          svg: `<svg viewBox="0 0 300 220" width="285" aria-label="Intersecting segments AD and BC at point P forming triangles APB and CPD with angles A and C marked a degrees">
            <line x1="42" y1="44" x2="258" y2="176" stroke="#0c2340" stroke-width="2.1"/>
            <line x1="42" y1="184" x2="258" y2="52" stroke="#0c2340" stroke-width="2.1"/>
            <line x1="42" y1="44" x2="42" y2="184" stroke="#0c2340" stroke-width="2.1"/>
            <line x1="258" y1="52" x2="258" y2="176" stroke="#0c2340" stroke-width="2.1"/>
            <path d="M 42,72 A 28,28 0 0 0 66,59" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
            <path d="M 234,67 A 28,28 0 0 0 258,80" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
            <circle cx="150" cy="114" r="3" fill="#0c2340"/>
            <text x="24" y="42" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">A</text>
            <text x="24" y="196" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">B</text>
            <text x="265" y="50" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">C</text>
            <text x="265" y="186" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">D</text>
            <text x="145" y="98" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#0c2340">P</text>
            <text x="53" y="88" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#1d4ed8">a&deg;</text>
            <text x="230" y="92" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#1d4ed8">a&deg;</text>
          </svg>`,
          note: 'Note: Figure not drawn to scale.'
        },
        stem: `In the figure shown, segments <span class="math"><i>AD</i></span> and <span class="math"><i>BC</i></span> intersect at point <span class="math"><i>P</i></span>. If <span class="math"><i>CP</i> = 56</span>, <span class="math"><i>AP</i> = 64</span>, <span class="math"><i>AB</i> = 48</span>, and <span class="math"><i>BP</i> = 96</span>, what is the length of segment <span class="math"><i>CD</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">28</span>' },
          { label: 'B', html: '<span class="math">42</span>' },
          { label: 'C', html: '<span class="math">52</span>' },
          { label: 'D', html: '<span class="math">56</span>' }
        ],
        key: 'B',
        explanation: `Vertical angles ∠APB and ∠CPD are congruent, and ∠A = ∠C = a°, so △APB ~ △CPD by AA similarity. Corresponding sides satisfy CD / AB = CP / AP (BP = 96 is extraneous information!). Thus CD / 48 = 56 / 64 = 7/8, giving CD = 48 × (7/8) = 42. Trap A mistakenly uses BP = 96 in the denominator (48 × 56/96 = 28).`
      },
      {
        number: 6,
        domain: 'Algebra',
        skill: 'Absolute Value Inequalities',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `How many integers <span class="math"><i>x</i></span> satisfy the inequality <span class="math">|2<i>x</i> &minus; 7| &lt; 15</span>?`,
        key: '14',
        acceptedAnswers: ['14'],
        explanation: `Rewrite as &minus;15 < 2x &minus; 7 < 15 → &minus;8 < 2x < 22 → &minus;4 < x < 11. The integers strictly between &minus;4 and 11 are &minus;3 through 10 inclusive: 10 &minus; (&minus;3) + 1 = 14 integers.`
      },
      {
        number: 7,
        domain: 'Advanced Math',
        skill: 'Exponential Equations in Quadratic Form',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `What is the sum of all real solutions to the equation <span class="math">4<sup><i>x</i></sup> &minus; 9(2<sup><i>x</i></sup>) + 8 = 0</span>?`,
        choices: [
          { label: 'A', html: '<span class="math">2</span>' },
          { label: 'B', html: '<span class="math">3</span>' },
          { label: 'C', html: '<span class="math">8</span>' },
          { label: 'D', html: '<span class="math">9</span>' }
        ],
        key: 'B',
        explanation: `Let u = 2^x: u² &minus; 9u + 8 = (u &minus; 8)(u &minus; 1) = 0, giving 2^x = 8 (x = 3) or 2^x = 1 (x = 0). The sum of the real solutions is 3 + 0 = 3. Trap D applies Vieta's formula to u instead of x.`
      },
      {
        number: 8,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Comparing Standard Deviations of Distributions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        table: {
          title: 'Frequency Distributions of Data Set A and Data Set B (20 Values Each)',
          headers: ['Value', 'Set A Frequency', 'Set B Frequency'],
          rows: [
            ['1', '5', '2'],
            ['2', '2', '5'],
            ['3', '6', '6'],
            ['4', '2', '5'],
            ['5', '5', '2']
          ]
        },
        stem: `Data Set A and Data Set B each contain 20 integers summarized in the table. Which statement accurately compares the mean and standard deviation of Data Set A with those of Data Set B?`,
        choices: [
          { label: 'A', html: 'The mean of Set A equals the mean of Set B, and the standard deviation of Set A is greater than that of Set B.' },
          { label: 'B', html: 'The mean of Set A equals the mean of Set B, and the standard deviation of Set A is less than that of Set B.' },
          { label: 'C', html: 'The mean of Set A is greater than the mean of Set B, and their standard deviations are equal.' },
          { label: 'D', html: 'Both the mean and the standard deviation of Set A are equal to those of Set B.' }
        ],
        key: 'A',
        explanation: `Both distributions are symmetric around 3, so both have mean = 3. Because Set A places far more values at the extremes (1 and 5) rather than clustered near the center (2 and 4), Set A has a strictly greater standard deviation.`
      },
      {
        number: 9,
        domain: 'Geometry and Trigonometry',
        skill: 'Area of Coordinate Polygons',
        difficulty: 'Hard',
        type: 'spr',
        pretest: true,
        figure: {
          svg: `<svg viewBox="0 0 320 320" width="296" aria-label="Coordinate plane from -8 to 8 showing four plotted points at (-5,-1), (1,5), (5,1), and (-1,-5)">
            <defs>
              <pattern id="grid17" width="17" height="17" patternUnits="userSpaceOnUse" x="24" y="24">
                <path d="M 17 0 L 0 0 0 17" fill="none" stroke="#e2e8f0" stroke-width="1"/>
              </pattern>
            </defs>
            <rect x="24" y="24" width="272" height="272" fill="url(#grid17)" stroke="#cbd5e1" stroke-width="1"/>
            <line x1="18" y1="160" x2="304" y2="160" stroke="#0c2340" stroke-width="1.8"/>
            <line x1="160" y1="302" x2="160" y2="16" stroke="#0c2340" stroke-width="1.8"/>
            <polygon points="306,160 298,156 298,164" fill="#0c2340"/>
            <polygon points="160,14 156,22 164,22" fill="#0c2340"/>
            <text x="308" y="164" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#0c2340">x</text>
            <text x="165" y="18" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#0c2340">y</text>
            <text x="148" y="173" font-family="Georgia,serif" font-style="italic" font-size="11" fill="#475569">O</text>
            <g font-family="JetBrains Mono,monospace" font-size="9.5" fill="#475569" text-anchor="middle">
              <text x="24" y="174">-8</text><text x="58" y="174">-6</text><text x="92" y="174">-4</text><text x="126" y="174">-2</text>
              <text x="194" y="174">2</text><text x="228" y="174">4</text><text x="262" y="174">6</text><text x="296" y="174">8</text>
            </g>
            <g font-family="JetBrains Mono,monospace" font-size="9.5" fill="#475569" text-anchor="end">
              <text x="155" y="28">8</text><text x="155" y="62">6</text><text x="155" y="96">4</text><text x="155" y="130">2</text>
              <text x="155" y="198">-2</text><text x="155" y="232">-4</text><text x="155" y="266">-6</text><text x="155" y="300">-8</text>
            </g>
            <circle cx="75" cy="177" r="4.8" fill="#1d4ed8"/>
            <circle cx="177" cy="75" r="4.8" fill="#1d4ed8"/>
            <circle cx="245" cy="143" r="4.8" fill="#1d4ed8"/>
            <circle cx="143" cy="245" r="4.8" fill="#1d4ed8"/>
          </svg>`
        },
        stem: `A rectangle is formed by the four points shown in the <span class="math"><i>xy</i></span>-plane: <span class="math">(&minus;5, &minus;1)</span>, <span class="math">(1, 5)</span>, <span class="math">(5, 1)</span>, and <span class="math">(&minus;1, &minus;5)</span>. What is the area, in square units, of the rectangle?`,
        key: '48',
        acceptedAnswers: ['48'],
        explanation: `Compute the lengths of two adjacent sides using the distance formula: from (&minus;5, &minus;1) to (1, 5), length = √((1 &minus; (&minus;5))² + (5 &minus; (&minus;1))²) = √(36 + 36) = √72 = 6√2. From (1, 5) to (5, 1), width = √((5 &minus; 1)² + (1 &minus; 5)²) = √(16 + 16) = √32 = 4√2. Area = (6√2)(4√2) = 24 × 2 = 48.`
      },
      {
        number: 10,
        domain: 'Algebra',
        skill: 'Perpendicular Lines and Shared Intercepts',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In the <span class="math"><i>xy</i></span>-plane, the graphs of <span class="math">3<i>x</i> + <i>ay</i> = 12</span> and <span class="math"><i>bx</i> &minus; 4<i>y</i> = 16</span>, where <span class="math"><i>a</i></span> and <span class="math"><i>b</i></span> are nonzero constants, are perpendicular lines that intersect on the <span class="math"><i>x</i></span>-axis. What is the value of <span class="math"><i>a</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;3</span>' },
          { label: 'B', html: '<span class="math"><span class="frac"><span class="num">3</span><span class="den">4</span></span></span>' },
          { label: 'C', html: '<span class="math">3</span>' },
          { label: 'D', html: '<span class="math">4</span>' }
        ],
        key: 'C',
        explanation: `On the x-axis (y = 0), the first line gives 3x = 12 → (4, 0). Plugging (4, 0) into the second line gives 4b = 16 → b = 4, so the second line has slope b/4 = 1. Since the lines are perpendicular, the first line's slope (&minus;3/a) must equal &minus;1, giving a = 3.`
      },
      {
        number: 11,
        domain: 'Advanced Math',
        skill: 'Strictly Positive Quadratic Functions',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The function <span class="math"><i>f</i>(<i>x</i>) = <i>px</i><sup>2</sup> &minus; 12<i>x</i> + 9</span>, where <span class="math"><i>p</i></span> is a constant, satisfies <span class="math"><i>f</i>(<i>x</i>) &gt; 0</span> for all real numbers <span class="math"><i>x</i></span>. Which of the following must be true about <span class="math"><i>p</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math"><i>p</i> &gt; 0</span>' },
          { label: 'B', html: '<span class="math"><i>p</i> &gt; 4</span>' },
          { label: 'C', html: '<span class="math">0 &lt; <i>p</i> &lt; 4</span>' },
          { label: 'D', html: '<span class="math"><i>p</i> &lt; 4</span>' }
        ],
        key: 'B',
        explanation: `For f(x) > 0 everywhere, the parabola must open upward (p > 0) and have no x-intercepts (discriminant < 0): (&minus;12)² &minus; 4(p)(9) < 0 → 144 &minus; 36p < 0 → p > 4.`
      },
      {
        number: 12,
        domain: 'Algebra',
        skill: 'Linear Models with Non-Unit Rate Steps',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `A linear function <span class="math"><i>L</i></span> models air temperature <span class="math"><i>L</i>(<i>h</i>)</span>, in degrees Celsius, at altitude <span class="math"><i>h</i></span> kilometers. For every <span class="math">2.5</span>-kilometer increase in altitude, <span class="math"><i>L</i>(<i>h</i>)</span> decreases by <span class="math">16.25&deg;C</span>. If <span class="math"><i>L</i>(4) = &minus;5</span>, at what altitude <span class="math"><i>h</i></span>, in kilometers, is <span class="math"><i>L</i>(<i>h</i>) = &minus;31</span>?`,
        choices: [
          { label: 'A', html: '<span class="math">6</span>' },
          { label: 'B', html: '<span class="math">8</span>' },
          { label: 'C', html: '<span class="math">9</span>' },
          { label: 'D', html: '<span class="math">12</span>' }
        ],
        key: 'B',
        explanation: `Rate of change = &minus;16.25 / 2.5 = &minus;6.5 °C/km. A temperature drop from &minus;5 to &minus;31 is &minus;26 °C, requiring an altitude gain of (&minus;26) / (&minus;6.5) = 4 km. Thus h = 4 + 4 = 8 km.`
      },
      {
        number: 13,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Sample Size from Mean Shift',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `A list of <span class="math"><i>n</i></span> positive integers has a mean of <span class="math">24</span>. When two additional integers, <span class="math">48</span> and <span class="math">60</span>, are added to the list, the mean of the resulting <span class="math"><i>n</i> + 2</span> integers is <span class="math">28</span>. What is the value of <span class="math"><i>n</i></span>?`,
        key: '13',
        acceptedAnswers: ['13'],
        explanation: `Set total sums equal: 24n + 48 + 60 = 28(n + 2) → 24n + 108 = 28n + 56 → 4n = 52 → n = 13.`
      },
      {
        number: 14,
        domain: 'Geometry and Trigonometry',
        skill: 'Circles with Radical Parameters',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `<div style="text-align:center;margin-bottom:12px;"><span class="math"><i>x</i><sup>2</sup> + <i>x</i><span class="rad"><span class="rad-inner"><i>t</i></span></span> + <i>y</i><sup>2</sup> &minus; 3<i>y</i> &minus; 54 = 0</span></div>The given equation, where <span class="math"><i>t</i></span> is a positive constant, defines a circle in the <span class="math"><i>xy</i></span>-plane. The radius of this circle is <span class="math"><span class="rad"><span class="rad-inner">70</span></span></span>. What is the value of <span class="math"><i>t</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">55</span>' },
          { label: 'B', html: '<span class="math">61</span>' },
          { label: 'C', html: '<span class="math">64</span>' },
          { label: 'D', html: '<span class="math">73</span>' }
        ],
        key: 'A',
        explanation: `Move 54 to the right and complete the square in both variables: (x + √t / 2)² + (y &minus; 3/2)² = 54 + t/4 + 9/4 = (225 + t) / 4. Since r = √70, r² = 70, so (225 + t) / 4 = 70 → 225 + t = 280 → t = 55. Trap C omits adding (3/2)² = 9/4; Trap D subtracts 9/4 instead of adding.`
      },
      {
        number: 15,
        domain: 'Advanced Math',
        skill: 'Vieta Identities and Reciprocal Roots',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `The equation <span class="math">3<i>x</i><sup>2</sup> &minus; 14<i>x</i> + 7 = 0</span> has two distinct real solutions, <span class="math"><i>r</i></span> and <span class="math"><i>s</i></span>. What is the value of <span class="math"><span class="frac"><span class="num">1</span><span class="den"><i>r</i></span></span> + <span class="frac"><span class="num">1</span><span class="den"><i>s</i></span></span></span>?`,
        key: '2',
        acceptedAnswers: ['2'],
        explanation: `Combine fractions: 1/r + 1/s = (r + s) / (rs). By Vieta's formulas, r + s = 14/3 and rs = 7/3, so (r + s) / (rs) = (14/3) / (7/3) = 2.`
      },
      {
        number: 16,
        domain: 'Algebra',
        skill: 'Regions Bounded by Parallel Lines',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `In the <span class="math"><i>xy</i></span>-plane, line <span class="math"><i>&ell;</i></span> is defined by <span class="math">3<i>x</i> + 4<i>y</i> = 48</span>, and line <span class="math"><i>m</i></span> is parallel to line <span class="math"><i>&ell;</i></span> and passes through <span class="math">(0, 6)</span>. What is the area of the trapezoid in Quadrant I bounded by lines <span class="math"><i>&ell;</i></span> and <span class="math"><i>m</i></span> and the positive <span class="math"><i>x</i></span>- and <span class="math"><i>y</i></span>-axes?`,
        key: '72',
        acceptedAnswers: ['72'],
        explanation: `Line ℓ has intercepts (16, 0) and (0, 12), enclosing a right triangle of area (1/2)(16)(12) = 96. Parallel line m through (0, 6) is 3x + 4y = 24, with intercepts (8, 0) and (0, 6), enclosing a smaller triangle of area (1/2)(8)(6) = 24. Subtracting gives trapezoid area 96 &minus; 24 = 72.`
      },
      {
        number: 17,
        domain: 'Advanced Math',
        skill: 'Function Transformations and Extrema',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The quadratic function <span class="math"><i>f</i></span> attains its maximum value of <span class="math">11</span> when <span class="math"><i>x</i> = 2</span>. If the function <span class="math"><i>g</i></span> is defined by <span class="math"><i>g</i>(<i>x</i>) = <i>f</i>(<i>x</i> + 5) &minus; 3</span>, at what point <span class="math">(<i>x</i>, <i>y</i>)</span> does the graph of <span class="math"><i>y</i> = <i>g</i>(<i>x</i>)</span> attain its maximum value?`,
        choices: [
          { label: 'A', html: '<span class="math">(&minus;3, 8)</span>' },
          { label: 'B', html: '<span class="math">(7, 8)</span>' },
          { label: 'C', html: '<span class="math">(&minus;3, 14)</span>' },
          { label: 'D', html: '<span class="math">(7, 14)</span>' }
        ],
        key: 'A',
        explanation: `Replacing x with x + 5 shifts the graph 5 units left (x + 5 = 2 → x = &minus;3), and subtracting 3 shifts it 3 units down (11 &minus; 3 = 8), moving the vertex from (2, 11) to (&minus;3, 8).`
      },
      {
        number: 18,
        domain: 'Problem-Solving and Data Analysis',
        skill: 'Confounding in Observational Studies',
        difficulty: 'Hard',
        type: 'mc',
        pretest: true,
        stem: `A medical system randomly selected 800 patients from its regional network of 120,000 patients and reviewed five years of records. Patients who received an annual eye exam experienced 35% fewer emergency hospitalizations than patients who did not. Which conclusion is best supported?`,
        choices: [
          { label: 'A', html: 'Annual eye exams caused a 35% reduction in emergency hospitalizations across the 120,000-patient network.' },
          { label: 'B', html: 'Among patients in the regional network, receiving annual eye exams is associated with fewer emergency hospitalizations, though confounding factors such as overall preventive-care habits may explain the difference.' },
          { label: 'C', html: 'The association applies only to the 800 reviewed patients because patients were not randomly assigned to receive eye exams.' },
          { label: 'D', html: 'Annual eye exams had no measurable association with emergency hospitalizations in the regional network.' }
        ],
        key: 'B',
        explanation: `Random sampling from the 120,000-patient network allows generalizing the observed *association* to the network, while the observational design (no random assignment) precludes establishing causation due to potential confounders.`
      },
      {
        number: 19,
        domain: 'Geometry and Trigonometry',
        skill: 'Symbolic Right Triangle Trigonometry',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In right triangle <span class="math"><i>PQR</i></span>, angle <span class="math"><i>Q</i></span> is <span class="math">90&deg;</span>, and <span class="math">cos(&ang;<i>P</i>) = <span class="frac"><span class="num"><i>k</i></span><span class="den">13</span></span></span>, where <span class="math">0 &lt; <i>k</i> &lt; 13</span>. Which expression is equal to <span class="math">tan(&ang;<i>R</i>)</span>?`,
        choices: [
          { label: 'A', html: '<span class="math"><span class="frac"><span class="num"><i>k</i></span><span class="den"><span class="rad"><span class="rad-inner">169 &minus; <i>k</i><sup>2</sup></span></span></span></span></span>' },
          { label: 'B', html: '<span class="math"><span class="frac"><span class="num"><span class="rad"><span class="rad-inner">169 &minus; <i>k</i><sup>2</sup></span></span></span><span class="den"><i>k</i></span></span></span>' },
          { label: 'C', html: '<span class="math"><span class="frac"><span class="num"><span class="rad"><span class="rad-inner">169 &minus; <i>k</i><sup>2</sup></span></span></span><span class="den">13</span></span></span>' },
          { label: 'D', html: '<span class="math"><span class="frac"><span class="num">13</span><span class="den"><i>k</i></span></span></span>' }
        ],
        key: 'A',
        explanation: `Take PQ = k and hypotenuse PR = 13, so QR = √(169 &minus; k²). Relative to angle R, the opposite leg is PQ = k and the adjacent leg is QR = √(169 &minus; k²), giving tan(∠R) = k / √(169 &minus; k²). Trap B computes tan(∠P).`
      },
      {
        number: 20,
        domain: 'Algebra',
        skill: 'Scaling Relationships in Literal Equations',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `The period <span class="math"><i>T</i></span> of a simple pendulum of length <span class="math"><i>L</i></span> under gravitational acceleration <span class="math"><i>g</i></span> is given by <span class="math"><i>T</i> = 2&pi;<span class="rad"><span class="rad-inner"><span class="frac"><span class="num"><i>L</i></span><span class="den"><i>g</i></span></span></span></span></span>. At the same location (constant <span class="math"><i>g</i></span>), if Pendulum B has a period <span class="math">3</span> times as long as Pendulum A, the length of Pendulum B is how many times the length of Pendulum A?`,
        choices: [
          { label: 'A', html: '<span class="math"><span class="rad"><span class="rad-inner">3</span></span></span>' },
          { label: 'B', html: '<span class="math">3</span>' },
          { label: 'C', html: '<span class="math">6</span>' },
          { label: 'D', html: '<span class="math">9</span>' }
        ],
        key: 'D',
        explanation: `Square both sides to isolate L: T² = 4π²L / g → L = gT² / (4π²). Because L is proportional to T², tripling T multiplies L by 3² = 9.`
      },
      {
        number: 21,
        domain: 'Advanced Math',
        skill: 'Desmos-Resistant Quadratic Evaluation via Vieta',
        difficulty: 'Hard',
        type: 'spr',
        pretest: false,
        stem: `The quadratic function <span class="math"><i>f</i>(<i>x</i>) = 2<i>x</i><sup>2</sup> + <i>bx</i> + <i>c</i></span> has <span class="math"><i>x</i></span>-intercepts at <span class="math">(<i>r</i>, 0)</span> and <span class="math">(<i>s</i>, 0)</span>, where <span class="math"><i>r</i> + <i>s</i> = 7</span> and <span class="math"><i>rs</i> = 5</span>. What is the value of <span class="math"><i>f</i>(3)</span>?`,
        key: '-14',
        acceptedAnswers: ['-14'],
        explanation: `Write f(x) = 2(x &minus; r)(x &minus; s) = 2(x² &minus; (r + s)x + rs) = 2(x² &minus; 7x + 5). Evaluating at x = 3 yields f(3) = 2(9 &minus; 21 + 5) = 2(&minus;7) = &minus;14.`
      },
      {
        number: 22,
        domain: 'Advanced Math',
        skill: 'Parabola Symmetry and Root Separation',
        difficulty: 'Hard',
        type: 'mc',
        pretest: false,
        stem: `In the <span class="math"><i>xy</i></span>-plane, the parabola <span class="math"><i>y</i> = 2<i>x</i><sup>2</sup> &minus; 12<i>x</i> + <i>k</i></span> intersects the horizontal line <span class="math"><i>y</i> = 5</span> at two points, <span class="math">(<i>x</i><sub>1</sub>, 5)</span> and <span class="math">(<i>x</i><sub>2</sub>, 5)</span>. If <span class="math">|<i>x</i><sub>1</sub> &minus; <i>x</i><sub>2</sub>| = 8</span>, what is the value of the constant <span class="math"><i>k</i></span>?`,
        choices: [
          { label: 'A', html: '<span class="math">&minus;14</span>' },
          { label: 'B', html: '<span class="math">&minus;9</span>' },
          { label: 'C', html: '<span class="math">&minus;4</span>' },
          { label: 'D', html: '<span class="math">23</span>' }
        ],
        key: 'B',
        explanation: `The axis of symmetry of y = 2x² &minus; 12x + k is x = &minus;(&minus;12) / (2 · 2) = 3. Two intersection points separated by 8 units must lie at x = 3 ± 4, namely x = &minus;1 and x = 7. Substituting (&minus;1, 5) gives 2(&minus;1)² &minus; 12(&minus;1) + k = 5 → 14 + k = 5 → k = &minus;9.`
      }
    ]
  }
];

registerExam({
  id: 'exam-1',
  title: 'Practice Test 1',
  subtitle: 'Band 7 Q-Bank Calibrated Form',
  modules: [...RW_MODULES, ...MATH_MODULES]
});
})();
