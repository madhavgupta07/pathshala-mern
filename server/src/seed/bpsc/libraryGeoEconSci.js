// Verified BPSC-oriented study content: Geography, Indian Economy, General Science, Environment.
const L = (title, slug, subtitle, sections, keyFact, checkQuestion, extra = {}) => ({
  title, slug, subtitle,
  sections: sections.map(([heading, body]) => ({ heading, body })),
  keyFact: { value: keyFact[0], label: keyFact[1] },
  checkQuestion: { prompt: checkQuestion[0], options: checkQuestion[1], correctIndex: checkQuestion[2], explanation: checkQuestion[3] },
  ...extra
});
const Q = (topicLabel, prompt, options, correctIndex, explanation) => ({ topicLabel, prompt, options, correctIndex, explanation });

export const geography = {
  name: 'Geography of India & Bihar',
  slug: 'geography',
  code: 'GS-1',
  description: 'Physical features, rivers, monsoon, agriculture, resources and the geography of Bihar.',
  stage: 'Prelims & Mains',
  topics: [
    {
      title: 'Physical Setting of India',
      description: 'Himalayas, plains, peninsular plateau, coasts and the geological framework.',
      lessons: [
        L('Physiographic divisions of India', 'physiographic-divisions',
          'The major landform regions and their defining characteristics.',
          [
            ['The northern mountains', 'The Himalayas, rising from the Indo-Gangetic plain, are young fold mountains formed by the collision of the Indian and Eurasian plates. They are divided into the Greater Himalayas (Himadri), Lesser Himalayas (Himachal) and Outer Himalayas (Siwaliks).'],
            ['Plains and plateau', 'The Indo-Gangetic-Brahmaputra plain is one of the world’s largest alluvial plains, built by river deposits. South of it lies the Peninsular Plateau, composed of ancient crystalline rocks, including the Deccan Traps formed by volcanic lava flows.'],
            ['Coasts and islands', 'India’s eastern coast is a deltaic coast with the Ganga–Brahmaputra and Mahanadi deltas, while the western coast is an emergent rocky coast with estuaries and backwaters. The Andaman & Nicobar and Lakshadweep islands lie in the Bay of Bengal and Arabian Sea respectively.']
          ],
          ['Himadri', 'The highest, northernmost range of the Himalayas.'],
          ['Which Himalayan range contains the highest peaks including Everest?', ['Siwaliks', 'Lesser Himalayas', 'Greater Himalayas (Himadri)', 'Trans-Himalayas'], 2,
            'The Greater Himalayas or Himadri contain the tallest peaks, including Mount Everest and Kanchenjunga.']),
        L('Peninsular rivers and the Himalayan river systems', 'river-systems',
          'Drainage patterns, river basins and the difference between Himalayan and peninsular rivers.',
          [
            ['Himalayan rivers', 'The Indus, Ganga and Brahmaputra are perennial rivers fed by snowmelt and monsoon rain. They meander across the plains and build large deltas. The Ganga basin is the most populous river basin in India.'],
            ['Peninsular rivers', 'The Godavari, Krishna, Kaveri, Mahanadi and Narmada are largely monsoon-fed and seasonal. The Narmada and Tapi flow westward through rift valleys into the Arabian Sea, unlike most east-flowing peninsular rivers.'],
            ['Longest rivers', 'The Ganga is the longest river of India overall (~2,525 km), while the Godavari is the longest river flowing entirely within India (~1,465 km). The Narmada and Tapi are important west-flowing rivers.']
          ],
          ['Godavari', 'Longest river flowing entirely within India.'],
          ['Which is the longest river flowing entirely within India?', ['Ganga', 'Godavari', 'Krishna', 'Narmada'], 1,
            'The Godavari (~1,465 km) is the longest river that lies wholly within India; the Ganga extends beyond India into Bangladesh.']),
        L('The Indian monsoon and climate', 'indian-monsoon',
          'Seasonal wind reversal, branches of the southwest monsoon and rainfall distribution.',
          [
            ['Seasonal reversal', 'The Indian monsoon is a seasonal reversal of winds driven by differential heating of land and sea. The southwest monsoon (June–September) brings about 75% of India’s annual rainfall, while the northeast monsoon (October–December) mainly rains on Tamil Nadu and parts of south-east India.'],
            ['Branches and arrival', 'The southwest monsoon first makes landfall over Kerala around 1–7 June and advances in two branches: the Arabian Sea branch and the Bay of Bengal branch. The Bay of Bengal branch reaches north-east India and then turns west along the Ganga plain.'],
            ['Variability and extremes', 'Rainfall is highly uneven across space and time, with the Western Ghats and north-east receiving very heavy rain and Rajasthan and Ladakh remaining arid. Breaks in the monsoon and El Niño/La Niña events influence agricultural output.']
          ],
          ['Kerala', 'Where the southwest monsoon makes its first landfall in India.'],
          ['The southwest monsoon normally reaches India first through which state?', ['Gujarat', 'Kerala', 'West Bengal', 'Odisha'], 1,
            'The southwest monsoon makes landfall over the Kerala coast in early June.'])
      ],
      quizzes: []
    },
    {
      title: 'Resources, Agriculture & Human Geography',
      description: 'Soils, crops, minerals, energy and population patterns.',
      lessons: [
        L('Soils, crops and cropping seasons', 'soils-and-crops',
          'Major soil types and the Kharif, Rabi and Zaid agricultural calendar.',
          [
            ['Major soils', 'Alluvial soil, developed by river deposits, covers the Indo-Gangetic plain and is the most fertile and widespread. Black (regur) soil of the Deccan is ideal for cotton; red and yellow soils prevail in the peninsular plateaus; laterite soils occur in high-rainfall uplands.'],
            ['Cropping seasons', 'Kharif crops are sown with the monsoon (June–July) and harvested in autumn — rice, maize, cotton, groundnut and jowar. Rabi crops are sown in winter (October–December) and harvested in spring — wheat, barley, peas, mustard and gram. Zaid is the short summer season for watermelon, cucumber and fodder.'],
            ['Cropping patterns', 'Crop diversification and sustainable irrigation are key policy priorities, with pulses and oilseeds promoted to balance the rice–wheat dominance in the Indo-Gangetic plain.']
          ],
          ['Kharif', 'Monsoon cropping season: rice, maize, cotton and groundnut.'],
          ['Which of the following is a Rabi crop?', ['Rice', 'Cotton', 'Wheat', 'Groundnut'], 2,
            'Wheat is sown in winter and harvested in spring, making it a Rabi crop.']),
        L('Minerals, energy and power resources', 'minerals-and-energy',
          'Coal, petroleum, iron ore, renewable energy and India’s energy transition.',
          [
            ['Mineral belts', 'Coal reserves are concentrated in Jharkhand, Chhattisgarh, Odisha and West Bengal. Iron ore is abundant in Odisha–Jharkhand–Chhattisgarh (the Chota Nagpur plateau region), while petroleum and natural gas come from Assam, Gujarat, the Mumbai High and the Krishna–Godavari basin.'],
            ['Conventional and renewable power', 'Coal remains the dominant source of electricity generation, supplemented by hydro, gas and nuclear power. India has rapidly expanded solar and wind capacity, with targets to raise the share of non-fossil capacity and achieve net-zero emissions by 2070.'],
            ['Strategic minerals', 'Bauxite, copper, manganese, chromite, zinc and limestone support industry; India imports critical minerals and crude oil, making energy security a central economic concern.']
          ],
          ['2070', 'India’s target year for achieving net-zero emissions.'],
          ['Which state is the largest producer of coal in India?', ['Odisha', 'Jharkhand', 'Chhattisgarh', 'West Bengal'], 1,
            'Jharkhand is India’s leading coal-producing state, followed by Chhattisgarh and Odisha.']),
        L('Population, settlement and human development', 'population-and-settlement',
          'Demographic transition, density, literacy and urbanisation in India and Bihar.',
          [
            ['Demographic profile', 'India is the world’s most populous country, with a young age structure, declining fertility and rising life expectancy. Population density is highest in the Indo-Gangetic plain and coastal Kerala, and lowest in the Himalayan and desert regions.'],
            ['Urbanisation and migration', 'Urban growth is concentrated in metropolitan regions such as Delhi, Mumbai, Kolkata, Bengaluru, Chennai and Hyderabad. Rural-to-urban migration, seasonal labour mobility and remittances shape livelihoods across Bihar and eastern India.'],
            ['Human development', 'Literacy, female workforce participation, nutrition and access to healthcare remain key development indicators. Bihar has made significant gains in school enrolment and road connectivity while continuing to address per-capita income and infrastructure gaps.']
          ],
          ['Census', 'India’s decennial population count, last conducted in 2011.'],
          ['Which region of India has the highest population density?', ['Thar Desert', 'Indo-Gangetic plain', 'Ladakh', 'Western Ghats'], 1,
            'The fertile and densely settled Indo-Gangetic plain has the highest population density in India.']
        )
      ],
      quizzes: [
        { title: 'Geography · Practice', description: 'Landforms, rivers, monsoon, soils, crops and resources.', stage: 'Prelims', difficulty: 'Moderate', questions: [
          Q('GEOGRAPHY', 'The Narmada river flows through a:', ['Delta', 'Rift valley', 'Glacial valley', 'Lagoon'], 1, 'The Narmada flows westward through a rift valley between the Vindhya and Satpura ranges.'),
          Q('GEOGRAPHY', 'Black (regur) soil is most suitable for growing:', ['Rice', 'Cotton', 'Wheat', 'Tea'], 1, 'Black cotton soil has high moisture-retention capacity ideal for cotton cultivation.'),
          Q('GEOGRAPHY', 'The southwest monsoon arrives over India first in:', ['Kerala', 'Goa', 'Gujarat', 'Tamil Nadu'], 0, 'The monsoon normally makes landfall over the Kerala coast in early June.'),
          Q('GEOGRAPHY', 'The Tropic of Cancer passes through how many Indian states?', ['6', '7', '8', '9'], 2, 'It passes through 8 states: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram.'),
          Q('GEOGRAPHY', 'India’s longest river is:', ['Godavari', 'Ganga', 'Krishna', 'Brahmaputra'], 1, 'The Ganga (~2,525 km) is India’s longest river overall; Godavari is the longest entirely within India.')
        ]}
      ]
    }
  ]
};

export const economy = {
  name: 'Indian Economy',
  slug: 'economy',
  code: 'GS-3',
  description: 'Planning, reforms, banking, public finance, inflation, sectors and development for BPSC Mains GS-3.',
  stage: 'Prelims & Mains',
  topics: [
    {
      title: 'Economic Planning, Growth & Reforms',
      description: 'Five-Year Plans, 1991 liberalisation, GDP, inflation and inclusive growth.',
      lessons: [
        L('From Five-Year Plans to NITI Aayog', 'five-year-plans-to-niti-aayog',
          'The planning era and the shift to a cooperative federal policy platform.',
          [
            ['Planning era', 'India launched its First Five-Year Plan in 1951 with a focus on agriculture and irrigation, following the Mahalanobis model of import-substituting industrialisation in the Second Plan. The Eighth Plan (1992–97) was the last Five-Year Plan.'],
            ['1991 reforms', 'Faced with a balance-of-payments crisis, India undertook structural reforms in 1991: devaluation of the rupee, dismantling of industrial licensing, trade liberalisation, disinvestment and financial sector reforms that ushered in higher growth.'],
            ['NITI Aayog', 'Established on 1 January 2015, NITI Aayog replaced the Planning Commission as a policy think tank promoting cooperative federalism, sustainable development goals and evidence-based policy.']
          ],
          ['1991', 'Year of India’s major economic liberalisation reforms.'],
          ['Which body replaced the Planning Commission in 2015?', ['Finance Commission', 'NITI Aayog', 'SEBI', 'GST Council'], 1,
            'NITI Aayog (National Institution for Transforming India) was established on 1 January 2015.']),
        L('National income, GDP and inflation', 'gdp-and-inflation',
          'How output and prices are measured, and why they matter for policy.',
          [
            ['Measuring output', 'Gross Domestic Product (GDP) is the market value of all final goods and services produced within a country in a year. GDP at current prices is nominal GDP; at constant base-year prices it is real GDP. GNP/GNI adds net factor income from abroad.'],
            ['Inflation', 'Inflation is a sustained rise in the general price level, eroding purchasing power. India measures retail inflation through the Consumer Price Index (CPI) and wholesale inflation through the WPI. The Reserve Bank of India targets CPI inflation at 4% (±2% tolerance band).'],
            ['Monetary and fiscal response', 'The RBI uses the repo rate and liquidity tools to curb demand-pull inflation, while the government uses fiscal measures, buffer stocks and supply-side interventions to contain food price shocks.']
          ],
          ['4% ± 2%', 'RBI’s CPI inflation target band.'],
          ['Which index is used as the primary measure of retail inflation in India?', ['WPI', 'CPI', 'Sensex', 'IIP'], 1,
            'The Consumer Price Index (CPI) is the key retail inflation measure used for monetary policy.']),
        L('GST and Indian tax reform', 'gst-and-tax-reform',
          'The "One Nation, One Tax" reform and its constitutional architecture.',
          [
            ['Structure', 'The Goods and Services tax (GST), launched on 1 July 2017 via the 101st Constitutional Amendment, subsumed a cascade of indirect taxes such as VAT, excise, service tax and CST. It has CGST, SGST and IGST components.'],
            ['GST Council', 'Chaired by the Union Finance Minister, the GST Council includes state finance ministers and recommends rates, exemptions and compensation. Horizontal and vertical devolution of revenues remain key federal issues.'],
            ['Impact', 'GST created a unified national market and improved tax compliance through input tax credit, while MSMEs and states have raised concerns about rate rationalisation and compensation cess.']
          ],
          ['1 July 2017', 'Date of GST implementation in India.'],
          ['The GST Council is chaired by the:', ['Prime Minister', 'Union Finance Minister', 'Finance Secretary', 'President'], 1,
            'Article 279A provides for the GST Council chaired by the Union Finance Minister.']
        )
      ],
      quizzes: []
    },
    {
      title: 'Money, Banking & Public Finance',
      description: 'RBI, monetary policy, commercial banks, Budget and fiscal deficits.',
      lessons: [
        L('RBI and monetary policy', 'rbi-and-monetary-policy',
          'Central banking, repo rate, CRR, SLR and inflation targeting.',
          [
            ['Role of the RBI', 'The Reserve Bank of India (established 1 April 1935, nationalised 1949) issues currency (except the one-rupee note issued by the Government of India), regulates banks, manages foreign exchange reserves and acts as the government’s banker.'],
            ['Policy tools', 'The Monetary Policy Committee (MPC), set up in 2016, decides the policy repo rate. Quantitative tools include the Cash Reserve Ratio (CRR), Statutory Liquidity Ratio (SLR), open market operations and the liquidity adjustment facility.'],
            ['Transmission', 'Changes in the repo rate influence lending rates, credit growth and aggregate demand. The RBI balances inflation control with supporting growth, especially during slowdowns.']
          ],
          ['MPC', 'Monetary Policy Committee that sets the repo rate.'],
          ['Which institution issues most currency notes in India?', ['SBI', 'Finance Ministry', 'RBI', 'SEBI'], 2,
            'The Reserve Bank of India issues all currency notes except the one-rupee note.']),
        L('Banking system and financial inclusion', 'banking-and-financial-inclusion',
          'Commercial banks, priority sector lending, NPA resolution and digital finance.',
          [
            ['Banking structure', 'India’s banking system comprises commercial banks (public, private and foreign), cooperative banks and development financial institutions. The RBI supervises banks under the Banking Regulation Act, 1949.'],
            ['Priority sector and inclusion', 'Banks must lend a prescribed share of credit to priority sectors such as agriculture, MSMEs, education and housing. Schemes like Jan Dhan Yojana, Aadhaar-linked accounts, UPI and DBT have expanded formal financial access.'],
            ['Asset quality', 'Non-Performing Assets (NPAs) and bad-loan resolution through the Insolvency and Bankruptcy Code (IBC, 2016) and asset reconstruction companies have been central to banking sector reforms.']
          ],
          ['UPI', 'Unified Payments Interface that revolutionised digital payments in India.'],
          ['A loan is classified as a Non-Performing Asset (NPA) when interest or principal remains overdue for more than:', ['30 days', '60 days', '90 days', '180 days'], 2,
            'Under RBI norms, an account is generally classified as an NPA if it remains overdue for more than 90 days.']),
        L('Union Budget and fiscal policy', 'union-budget-fiscal-policy',
          'Revenue, expenditure, deficits and the FRBM framework.',
          [
            ['Budget documents', 'Presented on 1 February each year, the Union Budget details receipts (tax and non-tax, borrowings) and expenditure (revenue and capital). The Economic Survey precedes it and reviews the year’s macroeconomy.'],
            ['Deficits', 'Fiscal deficit is total expenditure minus total receipts excluding borrowings; revenue deficit is revenue expenditure minus revenue receipts; effective revenue deficit deducts grants for capital assets. Primary deficit excludes interest payments.'],
            ['Fiscal discipline', 'The Fiscal Responsibility and Budget Management (FRBM) Act, 2003 provides a legal framework for fiscal consolidation. Capital expenditure on infrastructure is emphasised for job creation and long-term growth.']
          ],
          ['1 February', 'Date on which the Union Budget is traditionally presented.'],
          ['Fiscal deficit is equal to:', ['Total expenditure minus revenue receipts', 'Total expenditure minus total receipts excluding borrowings', 'Interest payments minus tax revenue', 'Revenue expenditure minus capital receipts'], 1,
            'Fiscal deficit = total expenditure − total receipts (excluding borrowings).']
        )
      ],
      quizzes: [
        { title: 'Economy · Practice', description: 'Planning, GST, RBI, banking and fiscal policy.', stage: 'Prelims', difficulty: 'Moderate', questions: [
          Q('ECONOMY', 'NITI Aayog was established in which year?', ['2014', '2015', '2016', '2017'], 1, 'NITI Aayog replaced the Planning Commission on 1 January 2015.'),
          Q('ECONOMY', 'The Monetary Policy Committee was constituted in:', ['2012', '2014', '2016', '2018'], 2, 'The RBI’s Monetary Policy Committee became operational in 2016.'),
          Q('ECONOMY', 'GST was implemented in India on:', ['1 April 2016', '1 July 2017', '1 January 2018', '1 April 2018'], 1, 'GST came into effect on 1 July 2017.'),
          Q('ECONOMY', 'The FRBM Act was enacted in:', ['1999', '2003', '2005', '2010'], 1, 'The Fiscal Responsibility and Budget Management Act was passed in 2003.'),
          Q('ECONOMY', 'Which of these is a direct tax?', ['GST', 'Income tax', 'Excise duty', 'Customs duty'], 1, 'Income tax is levied directly on income; GST, excise and customs are indirect taxes.')
        ]}
      ]
    }
  ]
};

export const generalScience = {
  name: 'General Science',
  slug: 'general-science',
  code: 'GS-2',
  description: 'Physics, Chemistry, Biology, space and everyday science for BPSC Prelims.',
  stage: 'Prelims',
  topics: [
    {
      title: 'Physics & Everyday Phenomena',
      description: 'Motion, force, energy, heat, electricity, magnetism and optics.',
      lessons: [
        L('Speed, velocity and acceleration', 'speed-velocity-acceleration',
          'Three fundamental concepts of motion and their SI units.',
          [
            ['Scalar and vector', 'Speed is distance travelled per unit time (scalar), while velocity is displacement per unit time (vector, with direction). Acceleration is the rate of change of velocity with time.'],
            ['Formulas and units', 'Speed = distance/time; velocity = displacement/time; acceleration = (final velocity − initial velocity)/time. Their SI units are m/s, m/s and m/s² respectively.'],
            ['Graphs', 'The slope of a distance–time graph gives speed, while the slope of a velocity–time graph gives acceleration. The area under a velocity–time graph gives displacement.']
          ],
          ['m/s²', 'SI unit of acceleration.'],
          ['Which of these is a vector quantity?', ['Distance', 'Speed', 'Time', 'Velocity'], 3,
            'Velocity has both magnitude and direction, so it is a vector.']),
        L('Force, energy and simple machines', 'force-energy-simple-machines',
          'Newton’s laws, work, power and the conservation of energy.',
          [
            ['Newton’s laws', 'The first law defines inertia; the second law states F = ma; the third law states that every action has an equal and opposite reaction. Friction opposes relative motion between surfaces.'],
            ['Work, energy and power', 'Work = force × displacement in the direction of force (joule). Kinetic energy = ½mv² and potential energy = mgh. Power is the rate of doing work (watt = joule/second). Energy can neither be created nor destroyed, only transformed.'],
            ['Simple machines', 'Lever, pulley, inclined plane, wheel and axle, wedge and screw help perform work with mechanical advantage, trading force for distance.']
          ],
          ['Joule', 'SI unit of work and energy.'],
          ['According to Newton’s second law of motion, force equals:', ['m/v', 'm × a', 'm × v', 'a/m'], 1,
            'Newton’s second law is expressed as F = ma (mass times acceleration).']),
        L('Heat, electricity and optics', 'heat-electricity-optics',
          'Conduction, Ohm’s law, circuits and the behaviour of light.',
          [
            ['Heat transfer', 'Heat moves by conduction (through solids), convection (through fluids) and radiation (through vacuum, as from the Sun). Specific heat capacity is the heat needed to raise 1 kg of a substance by 1 K.'],
            ['Electricity', 'Ohm’s law: V = IR. Electric power P = VI = I²R. In a series circuit the same current flows through all components, while in a parallel circuit the same potential difference exists across each branch. Fuse wires protect circuits from excess current.'],
            ['Optics', 'Light travels at about 3 × 10⁸ m/s in vacuum. A convex lens converges light (used in magnifying glasses and cameras), while a concave lens diverges it. Dispersion splits white light into a spectrum through a prism.']
          ],
          ['3 × 10⁸ m/s', 'Speed of light in vacuum.'],
          ['Which mode of heat transfer can take place through a vacuum?', ['Conduction', 'Convection', 'Radiation', 'Evaporation'], 2,
            'Radiation requires no medium, so solar heat reaches Earth through the vacuum of space.']
        )
      ],
      quizzes: []
    },
    {
      title: 'Chemistry & Biology',
      description: 'Elements, acids and bases, metals, cell biology, human physiology and genetics.',
      lessons: [
        L('Elements, compounds, acids and bases', 'elements-acids-bases',
          'The building blocks of matter and common chemical reactions.',
          [
            ['Matter and elements', 'Elements are pure substances made of one kind of atom; compounds form when elements combine chemically in fixed ratios. The Periodic Table organises elements by atomic number and recurring properties.'],
            ['Acids and bases', 'Acids release H⁺ ions in water (pH < 7) and turn blue litmus red; bases release OH⁻ ions (pH > 7) and turn red litmus blue. Neutralisation of an acid with a base produces salt and water. Common examples: HCl, H₂SO₄, NaOH, Ca(OH)₂.'],
            ['Everyday chemistry', 'Baking soda (NaHCO₃) neutralises acidity and is used in baking; washing soda (Na₂CO₃·10H₂O) softens water; common salt is NaCl; plaster of Paris is CaSO₄·½H₂O.']
          ],
          ['pH 7', 'Neutral value on the pH scale.'],
          ['Which of the following is a base?', ['HCl', 'H₂SO₄', 'NaOH', 'CH₃COOH'], 2,
            'Sodium hydroxide (NaOH) is a strong base; the others are acids.']),
        L('Metals, alloys and corrosion', 'metals-and-alloys',
          'Physical properties, extraction and everyday metallic materials.',
          [
            ['Metals vs non-metals', 'Metals are generally malleable, ductile, sonorous and good conductors of heat and electricity. Non-metals are usually brittle and poor conductors. Mercury is the only metal liquid at room temperature.'],
            ['Alloys', 'Alloys are homogeneous mixtures of metals (or a metal with a non-metal) designed to improve strength or resistance. Brass = copper + zinc; bronze = copper + tin; stainless steel = iron + chromium + nickel (and carbon).'],
            ['Corrosion and prevention', 'Iron rusts in the presence of both oxygen and moisture, forming hydrated iron(III) oxide. Painting, galvanisation (zinc coating), electroplating and alloying prevent corrosion.']
          ],
          ['Mercury', 'The only metal that is liquid at room temperature.'],
          ['Brass is an alloy of:', ['Copper and tin', 'Copper and zinc', 'Iron and chromium', 'Aluminium and magnesium'], 1,
            'Brass is an alloy of copper and zinc; bronze is copper and tin.']),
        L('Cell biology and human physiology', 'cell-and-human-body',
          'Cell organelles, tissues, organ systems and human health.',
          [
            ['The cell', 'The cell is the basic structural and functional unit of life. The nucleus contains genetic material (DNA); mitochondria are the "powerhouses" producing ATP; chloroplasts carry out photosynthesis in plants; ribosomes synthesise proteins.'],
            ['Human systems', 'The circulatory system transports blood through the heart, arteries, veins and capillaries; the respiratory system exchanges gases in alveoli; the digestive system breaks down food and absorbs nutrients; kidneys filter blood in nephrons.'],
            ['Health and disease', 'Vitamins prevent deficiency diseases (A – night blindness, C – scurvy, D – rickets, B1 – beriberi). Antibiotics act on bacteria, not viruses; vaccines stimulate adaptive immunity.']
          ],
          ['Mitochondria', 'Cell organelle known as the powerhouse of the cell.'],
          ['Deficiency of Vitamin C causes:', ['Night blindness', 'Scurvy', 'Rickets', 'Beriberi'], 1,
            'Vitamin C deficiency leads to scurvy; night blindness is caused by Vitamin A deficiency.']),
        L('Genetics, reproduction and evolution', 'genetics-and-evolution',
          'Heredity, DNA, Mendelian inheritance and natural selection.',
          [
            ['Heredity and DNA', 'Genes, segments of DNA on chromosomes, carry hereditary information. Gregor Mendel’s experiments on pea plants established the laws of segregation and independent assortment, explaining dominant and recessive traits.'],
            ['Cell division', 'Mitosis produces two genetically identical diploid cells for growth and repair; meiosis produces four haploid gametes, introducing variation through crossing over.'],
            ['Evolution', 'Charles Darwin’s theory of natural selection explains how heritable variation and differential survival shape species over time. Human evolution traces through Australopithecus, Homo habilis, Homo erectus and Homo sapiens.']
          ],
          ['Gregor Mendel', 'Father of genetics, known for his pea-plant experiments.'],
          ['Which cell division produces gametes?', ['Mitosis', 'Meiosis', 'Binary fission', 'Budding'], 1,
            'Meiosis reduces the chromosome number by half and produces haploid gametes.']
        )
      ],
      quizzes: [
        { title: 'General Science · Practice', description: 'Motion, heat, chemistry, cells, vitamins and genetics.', stage: 'Prelims', difficulty: 'Easy', questions: [
          Q('SCIENCE', 'The SI unit of electric current is:', ['Volt', 'Ohm', 'Ampere', 'Watt'], 2, 'The ampere (A) is the SI base unit of electric current.'),
          Q('SCIENCE', 'Which cell organelle is called the powerhouse of the cell?', ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi apparatus'], 2, 'Mitochondria generate most of the cell’s ATP through cellular respiration.'),
          Q('SCIENCE', 'Rickets is caused by deficiency of:', ['Vitamin A', 'Vitamin B1', 'Vitamin C', 'Vitamin D'], 3, 'Vitamin D deficiency impairs calcium absorption and causes rickets in children.'),
          Q('SCIENCE', 'Which of the following is a chemical change?', ['Melting of ice', 'Burning of wood', 'Cutting of paper', 'Dissolving sugar in water'], 1, 'Burning wood forms new substances (ash, gases), unlike the other physical changes.'),
          Q('SCIENCE', 'The chemical formula of common salt is:', ['NaOH', 'NaHCO₃', 'NaCl', 'Na₂CO₃'], 2, 'Common salt is sodium chloride, NaCl.')
        ]}
      ]
    }
  ]
};

export const environment = {
  name: 'Environment & Ecology',
  slug: 'environment',
  code: 'GS-3',
  description: 'Ecosystems, biodiversity, protected areas, pollution, climate change and environmental governance.',
  stage: 'Prelims & Mains',
  topics: [
    {
      title: 'Ecosystems, Biodiversity & Conservation',
      description: 'Biogeochemical cycles, species diversity, hotspots and India’s protected area network.',
      lessons: [
        L('Ecosystems and biogeochemical cycles', 'ecosystems-and-cycles',
          'Producers, consumers, decomposers and the cycling of matter and energy.',
          [
            ['Structure', 'An ecosystem comprises biotic components (producers, consumers, decomposers) and abiotic factors (sunlight, water, soil, temperature). Energy flows unidirectionally from the Sun through trophic levels, diminishing at each step (10% law).'],
            ['Cycles', 'The water, carbon, nitrogen and phosphorus cycles circulate essential elements. Nitrogen-fixing bacteria (Rhizobium) convert atmospheric nitrogen into usable compounds; denitrification returns it to the air.'],
            ['Ecological balance', 'Food chains interlink into food webs. Biomagnification causes persistent pollutants like DDT and mercury to concentrate at higher trophic levels.']
          ],
          ['10% law', 'Only about 10% of energy transfers from one trophic level to the next.'],
          ['Which organisms convert atmospheric nitrogen into compounds usable by plants?', ['Decomposers', 'Nitrogen-fixing bacteria', 'Herbivores', 'Fungi alone'], 1,
            'Rhizobium and certain cyanobacteria fix atmospheric nitrogen into usable forms.']),
        L('Biodiversity hotspots and protected areas', 'biodiversity-hotspots',
          'India’s four hotspots, national parks, wildlife sanctuaries and conservation projects.',
          [
            ['Hotspots', 'India has four biodiversity hotspots: the Himalayas, the Western Ghats, the Indo-Burma region and Sundaland (Nicobar Islands). The Western Ghats and Himalayas are among the world’s most species-rich regions.'],
            ['Protected area network', 'India has national parks, wildlife sanctuaries, conservation reserves and community reserves managed under the Wildlife (Protection) Act, 1972. Project Tiger (1973) and Project Elephant (1992) are flagship conservation initiatives.'],
            ['Bihar’s protected areas', 'Kanwar Taal (Kabar Tal) in Begusarai is a Ramsar wetland and wildlife sanctuary, and the Valmiki National Park and Tiger Reserve in West Champaran forms part of the Terai landscape.']
          ],
          ['Kanwar Taal', 'Ramsar wetland and bird sanctuary in Bihar.'],
          ['Project Tiger was launched in India in:', ['1963', '1973', '1982', '1992'], 1,
            'Project Tiger was launched on 1 April 1973 to protect tigers and their habitats.']
        )
      ],
      quizzes: []
    },
    {
      title: 'Pollution, Climate & Governance',
      description: 'Air, water and solid waste management, climate agreements and Indian environmental law.',
      lessons: [
        L('Pollution and waste management', 'pollution-and-waste',
          'Sources, impacts and control of air, water, soil and noise pollution.',
          [
            ['Air pollution', 'Major sources include vehicle emissions, coal-based power, industrial processes, construction dust and crop residue burning. Particulate matter (PM2.5 and PM10), SO₂, NOₓ and ozone harm respiratory and cardiovascular health. The National Clean Air Programme targets reduction in particulate pollution.'],
            ['Water pollution', 'Untreated sewage, industrial effluents, agricultural runoff (fertilisers and pesticides) cause eutrophication and groundwater contamination. The Water (Prevention and Control of Pollution) Act, 1974 established the CPCB and SPCBs.'],
            ['Solid waste', 'The Solid Waste Management Rules, 2016 mandate segregation at source, composting of wet waste and plastic waste management; the EPR framework extends producer responsibility for plastics and e-waste.']
          ],
          ['CPCB', 'Central Pollution Control Board, set up under the Water Act, 1974.'],
          ['Eutrophication of water bodies is mainly caused by excess of:', ['Oxygen', 'Nutrients from fertilisers and sewage', 'Salt', 'Carbon dioxide'], 1,
            'Excess nitrogen and phosphorus trigger algal blooms and deplete dissolved oxygen.']),
        L('Climate change and international agreements', 'climate-change-agreements',
          'Greenhouse gases, global treaties and India’s climate commitments.',
          [
            ['Greenhouse effect', 'Greenhouse gases — CO₂, methane (CH₄), nitrous oxide (N₂O) and fluorocarbons — trap outgoing infrared radiation. Human activity since the Industrial Revolution has sharply increased their atmospheric concentrations.'],
            ['Global agreements', 'The UNFCCC (1992), Kyoto Protocol (1997) and Paris Agreement (2015) shape global climate action. Under the Paris Agreement, countries submit Nationally Determined Contributions (NDCs) to limit global warming well below 2°C.'],
            ['India’s commitments', 'India targets 50% of installed electricity capacity from non-fossil sources by 2030, a 45% reduction in emissions intensity of GDP from 2005 levels, and net-zero by 2070, supported by schemes for solar power, afforestation and electric mobility.']
          ],
          ['2070', 'India’s net-zero emissions target year.'],
          ['The Paris Agreement on climate change was adopted in:', ['2009', '2012', '2015', '2018'], 2,
            'The Paris Agreement was adopted at COP21 in December 2015.']
        ),
        L('Environmental laws and institutions in India', 'environmental-laws',
          'Constitutional duties, key Acts and regulatory bodies.',
          [
            ['Constitutional basis', 'Article 48A directs the State to protect and improve the environment and safeguard forests and wildlife; Article 51A(g) makes it a duty of every citizen to protect the environment.'],
            ['Key legislation', 'The Water Act (1974), Air Act (1981), Wildlife Protection Act (1972), Forest Conservation Act (1980), Environment Protection Act (1986), Biological Diversity Act (2002) and Forest Rights Act (2006) form the core legal framework.'],
            ['Institutions', 'The Ministry of Environment, Forest and Climate Change, CPCB, SPCBs, the National Green Tribunal (2010) and the Central Asian Flyway / Ramsar commitments support enforcement and conservation.']
          ],
          ['Environment Protection Act', 'Enacted in 1986 after the Bhopal gas tragedy.'],
          ['The National Green Tribunal was established in:', ['1986', '2002', '2010', '2015'], 2,
            'The National Green Tribunal Act was passed in 2010 for expedited environmental dispute resolution.'])
      ],
      quizzes: [
        { title: 'Environment & Ecology · Practice', description: 'Ecosystems, hotspots, pollution, climate agreements and laws.', stage: 'Prelims', difficulty: 'Moderate', questions: [
          Q('ENVIRONMENT', 'Project Tiger was launched in:', ['1973', '1987', '1992', '2006'], 0, 'Project Tiger began on 1 April 1973 with nine tiger reserves.'),
          Q('ENVIRONMENT', 'Which of these is NOT one of India’s biodiversity hotspots?', ['Western Ghats', 'Himalayas', 'Indo-Burma', 'Thar Desert'], 3, 'India’s four hotspots are the Himalayas, Western Ghats, Indo-Burma and Sundaland (Nicobar).'),
          Q('ENVIRONMENT', 'Article 48A of the Constitution deals with:', ['Fundamental Rights', 'Protection of environment and wildlife', 'Local self-government', 'Union Budget'], 1, 'Article 48A is a Directive Principle directing the State to protect the environment.'),
          Q('ENVIRONMENT', 'Which gas is the most significant contributor to anthropogenic greenhouse warming?', ['Methane', 'Nitrous oxide', 'Carbon dioxide', 'Ozone'], 2, 'CO₂ from fossil fuel use and land-use change is the largest contributor to human-induced warming.'),
          Q('ENVIRONMENT', 'Kanwar Taal, a Ramsar wetland in Bihar, is located in which district?', ['Patna', 'Begusarai', 'Bhagalpur', 'Purnia'], 1, 'Kanwar (Kabar) Taal lies in Begusarai district and is a designated Ramsar Site.')
        ]}
      ]
    }
  ]
};

export const geoEconSciLibrary = [geography, economy, generalScience, environment];
