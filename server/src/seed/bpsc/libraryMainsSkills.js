// Verified BPSC-oriented study content: Current Affairs & IR, Reasoning, Ethics (Mains GS-IV), Essay & Hindi, plus mixed mocks.
const L = (title, slug, subtitle, sections, keyFact, checkQuestion, extra = {}) => ({
  title, slug, subtitle,
  sections: sections.map(([heading, body]) => ({ heading, body })),
  keyFact: { value: keyFact[0], label: keyFact[1] },
  checkQuestion: { prompt: checkQuestion[0], options: checkQuestion[1], correctIndex: checkQuestion[2], explanation: checkQuestion[3] },
  ...extra
});
const Q = (topicLabel, prompt, options, correctIndex, explanation) => ({ topicLabel, prompt, options, correctIndex, explanation });

export const currentAffairs = {
  name: 'Current Affairs & International Relations',
  slug: 'current-affairs',
  code: 'CA',
  description: 'National schemes, India’s foreign policy, international bodies, defence and important current themes.',
  stage: 'Prelims & Mains',
  topics: [
    {
      title: 'India and the World',
      description: 'Foreign policy principles, neighbourhood, global institutions and major groupings.',
      lessons: [
        L('Foundations of India’s foreign policy', 'foreign-policy-foundations',
          'Non-alignment, Panchsheel and strategic autonomy in a changing world.',
          [
            ['Panchsheel and NAM', ' India’s foreign policy rests on Panchsheel (mutual respect for sovereignty, non-aggression, non-interference, equality and peaceful coexistence), enunciated in the 1954 Agreement on Trade and Intercourse with China. India was a founding leader of the Non-Aligned Movement.'],
            ['Neighbourhood First and Act East', '"Neighbourhood First" prioritises ties with South Asian neighbours, while the "Act East" policy deepens engagement with South-East Asia and the Indo-Pacific. India also pursues the "Look West" and "Connect Central Asia" initiatives.'],
            ['Strategic autonomy', 'India maintains independent decision-making on global issues, balancing partnerships such as the Quad, BRICS, SCO and G20 while advocating reforms of multilateral institutions.']
          ],
          ['Panchsheel', 'Five principles of peaceful coexistence guiding Indian foreign policy.'],
          ['Which grouping did India co-found with Asian and African nations in 1961?', ['SAARC', 'Non-Aligned Movement', 'OPEC', 'OECD'], 1,
            'The Non-Aligned Movement (NAM) was founded in Belgrade in 1961, with India among its principal architects.']),
        L('International organisations and groupings', 'international-organisations',
          'UN, G20, BRICS, SAARC, Quad, SCO and India’s multilateral engagement.',
          [
            ['The United Nations', 'India is a founding member of the UN (1945) and has served twice as a non-permanent member of the Security Council; it has long advocated expansion of both permanent and non-permanent categories.'],
            ['Major groupings', 'India is a member of the G20, BRICS (with Brazil, Russia, China, South Africa and expanded partners), the Shanghai Cooperation Organisation (SCO), the QUAD (with the US, Japan and Australia), BIMSTEC and SAARC.'],
            ['Global governance', 'India presided over the G20 in 2023 (New Delhi Summit), championed the Global South, digital public infrastructure and the inclusion of the African Union as a permanent G20 member.']
          ],
          ['G20', 'Premier forum for global economic cooperation; India held the presidency in 2023.'],
          ['The BRICS grouping originally comprised Brazil, Russia, India, China and:', ['Bangladesh', 'South Africa', 'Indonesia', 'Egypt'], 1,
            'BRICS initially included South Africa, which joined in 2010; the group expanded further in 2024.']),
        L('Defence, space and national security', 'defence-space-security',
          'Armed forces, DRDO, ISRO and the contemporary security environment.',
          [
            ['Armed forces and indigenisation', 'The Indian Army, Navy and Air Force are supported by DRDO and public/private defence manufacturing. Initiatives such as Atmanirbhar Bharat in defence, the Agnipath scheme and defence corridors promote self-reliance.'],
            ['Space achievements', 'ISRO has launched satellites for communication, resource mapping and navigation (NavIC), conducted the Chandrayaan lunar and Mangalayan Martian missions, and its Gaganyaan human spaceflight programme is under development.'],
            ['Security challenges', 'India faces cross-border terrorism, border tensions, cyber threats and maritime security concerns in the Indian Ocean Region, addressed through intelligence coordination, bilateral exercises and international partnerships.']
          ],
          ['Gaganyaan', 'India’s planned human spaceflight programme.'],
          ['Which Indian organisation is responsible for the Chandrayaan and Mangalayan missions?', ['DRDO', 'ISRO', 'BARC', 'HAL'], 1,
            'The Indian Space Research Organisation (ISRO) executed the Chandrayaan and Mars Orbiter Mission programmes.']
        )
      ],
      quizzes: []
    },
    {
      title: 'National Schemes & Governance',
      description: 'Flagship welfare and development programmes, constitutional bodies and current policy themes.',
      lessons: [
        L('Flagship welfare and development schemes', 'flagship-welfare-schemes',
          'Health, education, livelihood, agriculture and infrastructure missions.',
          [
            ['Health and nutrition', 'Ayushman Bharat – PM-JAY provides health insurance cover to eligible families, while POSHAN Abhiyaan and the Public Distribution System address nutrition and food security.'],
            ['Education and skills', 'Samagra Shiksha Abhiyan, PM MIDH (for schools), the National Education Policy 2020 and PMKVY guide school education, vocational training and higher education reform.'],
            ['Livelihoods and infrastructure', 'MGNREGA guarantees 100 days of wage employment per rural household; PM-KISAN provides income support to farmer families; PM GatiShakti and Jal Jeevan Mission focus on logistics connectivity and piped drinking water.']
          ],
          ['MGNREGA', 'Guarantees 100 days of wage employment to rural households.'],
          ['MGNREGA guarantees how many days of wage employment per year to eligible rural households?', ['50 days', '100 days', '150 days', '200 days'], 1,
            'The Mahatma Gandhi National Rural Employment Guarantee Act guarantees 100 days of wage employment.']),
        L('Digital India and public governance', 'digital-india-governance',
          'Digital public infrastructure, e-governance and citizen service delivery.',
          [
            ['Digital public infrastructure', 'Aadhaar, UPI, DigiLocker, Account Aggregator and the Open Network for Digital Commerce (ONDC) form a globally noted stack of interoperable digital public goods.'],
            ['Service delivery', 'DigiLocker provides digital documents, the UMANG app unifies public services, and Direct Benefit Transfer (DBT) routes subsidies directly to bank accounts, reducing leakages.'],
            ['Governance reforms', 'E-office, GeM (Government e-Marketplace), the eCourts mission and RTI (2005) improve transparency and administrative efficiency, while data protection and cyber security remain evolving priorities.']
          ],
          ['UPI', 'Unified Payments Interface, operated by NPCI.'],
          ['The Right to Information Act was enacted in:', ['1995', '2003', '2005', '2013'], 2,
            'The RTI Act came into force on 12 October 2005, empowering citizens to seek information from public authorities.']
        )
      ],
      quizzes: [
        { title: 'Current Affairs & IR · Practice', description: 'Foreign policy, groupings, schemes and digital governance.', stage: 'Prelims', difficulty: 'Moderate', questions: [
          Q('CURRENT AFFAIRS', 'The "Neighbourhood First" policy concerns India’s relations with:', ['G20 nations', 'South Asian neighbours', 'African Union', 'Latin America'], 1, 'Neighbourhood First prioritises India’s ties with countries in South Asia.'),
          Q('CURRENT AFFAIRS', 'India held the presidency of which major forum in 2023?', ['SAARC', 'G20', 'OPEC', 'NATO'], 1, 'India presided over the G20 from December 2022 to November 2023, hosting the New Delhi Summit.'),
          Q('CURRENT AFFAIRS', 'PM-KISAN provides income support to:', ['Urban youth', 'Farmer families', 'Exporters', 'Government employees'], 1, 'PM-KISAN transfers income support to eligible landholding farmer families.'),
          Q('CURRENT AFFAIRS', 'The National Education Policy was announced in:', ['2015', '2019', '2020', '2021'], 2, 'The National Education Policy (NEP) 2020 was approved by the Union Cabinet in July 2020.'),
          Q('CURRENT AFFAIRS', 'Who is a founding member of the Quad along with India?', ['China, Russia, Brazil', 'USA, Japan, Australia', 'UK, France, Germany', 'Indonesia, Malaysia, Thailand'], 1, 'The Quad comprises India, the United States, Japan and Australia.')
        ]}
      ]
    }
  ]
};

export const reasoning = {
  name: 'Mental Ability & Reasoning',
  slug: 'reasoning',
  code: 'MA',
  description: 'Quantitative aptitude, logical reasoning, series, coding and data interpretation for BPSC Prelims.',
  stage: 'Prelims',
  topics: [
    {
      title: 'Logical and Analytical Reasoning',
      description: 'Number/letter series, coding–decoding, directions, analogies and syllogisms.',
      lessons: [
        L('Number and letter series', 'number-letter-series',
          'Spotting patterns quickly under exam conditions.',
          [
            ['Common number patterns', 'Series often follow arithmetic progression (+k), geometric progression (×k), increasing differences (+2, +4, +6…), alternating operations, squares/cubes or prime additions. For example, 3, 6, 11, 18, 27, … adds consecutive odd numbers 3, 5, 7, 9, so the next term is 38.'],
            ['Letter series', 'Map letters to positions A = 1 … Z = 26 and examine jumps between consecutive terms. Example: A, D, G, J, … moves +3 each time, so the next letter is M.'],
            ['Strategy', 'Check differences first, then ratios, then alternating sub-series (odd and even positions separately). Avoid assuming a single rule too quickly.']
          ],
          ['A = 1 … Z = 26', 'Standard letter-to-number mapping used in reasoning.'],
          ['Find the next term: 3, 6, 11, 18, 27, ?', ['34', '36', '38', '40'], 2,
            'Differences are 3, 5, 7, 9 (consecutive odd numbers), so the next difference is 11: 27 + 11 = 38.']),
        L('Coding–decoding and direction sense', 'coding-decoding-directions',
          'Letter substitution and tracking movement on a compass grid.',
          [
            ['Coding patterns', 'A word may be coded by shifting each letter a fixed number of steps (e.g. CAT → DBU, +1), reversing order, or substituting position-wise. Decode by comparing known letter pairs to identify the rule.'],
            ['Direction sense', 'Use a compass with North up, East right, South down and West left. A right turn from North faces East; a 90° left turn from East faces North; a 180° turn reverses direction.'],
            ['Distance and shortest path', 'When two perpendicular movements are made, the straight-line distance from the start is found by Pythagoras: √(a² + b²). Example: 3 km east then 4 km north gives √(9 + 16) = 5 km.']
          ],
          ['Pythagoras', 'Used to compute displacement after two perpendicular moves.'],
          ['A person walks 3 km east and then 4 km north. How far are they from the starting point?', ['1 km', '5 km', '7 km', '12 km'], 1,
            'By Pythagoras, √(3² + 4²) = 5 km.']),
        L('Syllogisms and logical statements', 'syllogisms',
          'Valid conclusions from given premises using set relationships.',
          [
            ['Using Venn diagrams', 'Represent statements as sets: "All A are B" places A inside B; "No A is B" draws disjoint sets; "Some A are B" shows overlap. A conclusion follows only if it is true in every possible diagram consistent with the premises.'],
            ['Common fallacies', '"All A are B" does not imply "All B are A", and "Some A are B" does not imply "Some A are not B". Always check for exclusive possibility versus certainty.'],
            ['Example', 'If "All roses are flowers" and "Some flowers fade quickly", it does not necessarily follow that roses fade quickly, because the "some flowers" may lie outside the rose set.']
          ],
          ['Venn diagrams', 'Most reliable tool for testing syllogism conclusions.'],
          ['If "All cats are mammals" and "Some mammals are wild", which conclusion necessarily follows?', ['All cats are wild', 'Some cats are wild', 'All wild animals are cats', 'None of these necessarily follows'], 3,
            'The "some mammals" that are wild may not include any cats, so none of the first three conclusions is certain.']
        )
      ],
      quizzes: []
    },
    {
      title: 'Quantitative Aptitude & Data Interpretation',
      description: 'Percentages, ratio, profit and loss, time–work and reading tables/charts.',
      lessons: [
        L('Percentages, ratios and profit–loss', 'percentages-ratios-profit-loss',
          'Core arithmetic shortcuts for Prelims.',
          [
            ['Percentage basics', 'x% of y = (x/100) × y. Percentage change = (change / original) × 100. Successive changes of a% and b% combine as a + b + ab/100 (use signs for decreases).'],
            ['Ratio and proportion', 'If a : b = 2 : 3, let the quantities be 2k and 3k. If two ratios are to be combined, make the common term equal before merging.'],
            ['Profit and loss', 'Profit % = (Profit / Cost Price) × 100; Loss % = (Loss / Cost Price) × 100. Discount is computed on the marked price, while profit or loss is computed on the cost price.']
          ],
          ['CP', 'Cost Price — the base for calculating profit or loss percentage.'],
          ['An article costing ₹400 is sold for ₹500. What is the profit percentage?', ['20%', '25%', '30%', '33.3%'], 1,
            'Profit = ₹100; profit % = (100/400) × 100 = 25%.']),
        L('Time, speed, distance and work', 'time-speed-work',
          'Relation-based problem solving without rote formulas.',
          [
            ['Motion', 'Speed = Distance / Time. Average speed for a round trip over equal distances is 2xy/(x + y), not the simple mean (x + y)/2. To convert km/h to m/s, multiply by 5/18.'],
            ['Time and work', 'If A finishes a job in 12 days, A’s one-day work is 1/12. Combined one-day work is the sum of individual rates; time taken together is the reciprocal of the combined rate.'],
            ['Pipes and cisterns', 'Inlet pipes add work per hour and outlet pipes subtract it; net rate = sum of inlets − sum of outlets.']
          ],
          ['5/18', 'Factor to convert km/h into m/s.'],
          ['A completes a work in 10 days and B in 15 days. Working together, how long will they take?', ['5 days', '6 days', '7.5 days', '12.5 days'], 1,
            'Combined rate = 1/10 + 1/15 = 1/6, so they finish in 6 days.']),
        L('Data interpretation: tables and charts', 'data-interpretation',
          'Reading values, computing shares and comparing growth rates accurately.',
          [
            ['Types of questions', 'Pie charts (angle = share% × 3.6°), bar charts, line graphs and tables test percentage change, ratios, averages and comparing absolute versus relative change.'],
            ['Useful shortcuts', 'Percentage share = (part / total) × 100. Percentage increase = (new − old)/old × 100. When comparing growth over a base, a smaller base with the same absolute increase shows a higher percentage growth.'],
            ['Exam approach', 'Read units and headings carefully, approximate when options are far apart, and avoid calculating exact decimals when a fraction suffices.']
          ],
          ['3.6°', 'Angle in a pie chart corresponding to 1%.'],
          ['In a pie chart, a sector representing 25% of the total has an angle of:', ['60°', '72°', '90°', '120°'], 2,
            '25% × 3.6° = 90°, i.e. a right angle.']
        )
      ],
      quizzes: [
        { title: 'Mental Ability · Practice', description: 'Series, direction sense, percentages, time–work and data interpretation.', stage: 'Prelims', difficulty: 'Easy', questions: [
          Q('REASONING', 'Find the next number in the series: 2, 5, 10, 17, 26, ?', ['35', '36', '37', '38'], 2, 'Differences are 3, 5, 7, 9; the next difference is 11, so 26 + 11 = 37.'),
          Q('REASONING', 'A person walks 4 km north, turns right and walks 3 km east. The shortest distance from the start is:', ['1 km', '5 km', '7 km', '12 km'], 1, 'By Pythagoras, √(4² + 3²) = 5 km.'),
          Q('REASONING', 'A shopkeeper marks an item ₹1,000 and gives a 20% discount. The selling price is:', ['₹720', '₹780', '₹800', '₹820'], 2, '20% of ₹1,000 = ₹200, so selling price = ₹800.'),
          Q('REASONING', 'If A does a job in 20 days and B in 30 days, together they complete it in:', ['10 days', '12 days', '15 days', '25 days'], 1, 'Combined rate = 1/20 + 1/30 = 5/60 = 1/12, so 12 days.'),
          Q('REASONING', 'A 30% increase followed by a 30% decrease on a value results in a net:', ['No change', '9% increase', '9% decrease', '6% decrease'], 2, 'Net change = 30 − 30 − (30 × 30)/100 = −9%, i.e. a 9% decrease.')
        ]}
      ]
    }
  ]
};

export const ethics = {
  name: 'Ethics, Integrity & Aptitude (GS-IV)',
  slug: 'ethics',
  code: 'GS-4',
  description: 'Mains Paper IV: human values, attitudes, emotional intelligence, administrative ethics and case studies.',
  stage: 'Mains',
  topics: [
    {
      title: 'Ethics and Human Values',
      description: 'Meaning of ethics, moral principles, value frameworks and dilemmas in public life.',
      lessons: [
        L('Meaning and dimensions of ethics', 'meaning-of-ethics',
          'What ethics asks of an individual and a public servant.',
          [
            ['Definition', 'Ethics (from Greek "ethos", character) is the reflective study of what is right and wrong and how one ought to act. It differs from law: law sets enforceable minimum standards, while ethics guides conduct beyond legal compulsion.'],
            ['Major approaches', 'Consequentialism judges an act by its outcomes (utilitarianism: greatest good for the greatest number); deontology judges by duty and rules (Kantian ethics); virtue ethics focuses on character and flourishing (Aristotle, Indian traditions of dharma and ahimsa).'],
            ['Indian value traditions', 'The Constitution’s Preamble (justice, liberty, equality, fraternity) and Fundamental Duties, alongside traditions of dharma, compassion (karuna) and seva, provide a value base for Indian civil services.']
          ],
          ['Dharma', 'Indian ethical concept encompassing duty, righteousness and social order.'],
          ['Which ethical approach judges an action primarily by its consequences?', ['Deontology', 'Virtue ethics', 'Utilitarianism', 'Kantianism'], 2,
            'Utilitarianism, a consequentialist theory, evaluates actions by the overall good they produce.']),
        L('Values, moral dilemmas and ethical conflict', 'values-and-dilemmas',
          'Navigating competing values in governance and everyday decisions.',
          [
            ['Types of values', 'Personal values (honesty, humility), professional values (integrity, objectivity, accountability) and societal values (justice, equality, tolerance) often interact and sometimes conflict.'],
            ['Moral dilemmas', 'A dilemma arises when two ethically defensible courses of action cannot both be pursued — for example, strict procedural fairness versus urgent relief to flood victims, or transparency versus national security.'],
            ['Resolution framework', 'Identify stakeholders, applicable law and constitutional values, assess consequences and rights, examine alternatives, and choose a decision that can be publicly justified with reasoned accountability.']
          ],
          ['Stakeholders', 'All individuals or groups affected by a decision.'],
          ['A classic ethical dilemma in administration involves choosing between:', ['Law and ethics always agreeing', 'Competing legitimate values such as fairness and urgency', 'Following orders without question', 'Avoiding all decisions'], 1,
            'Ethical dilemmas typically involve a genuine conflict between two defensible values.'])
      ],
      quizzes: []
    },
    {
      title: 'Attitude, Emotional Intelligence & Administrative Ethics',
      description: 'Aptitude, Ei, integrity, accountability, corruption and case-study approach for Mains.',
      lessons: [
        L('Attitude, aptitude and emotional intelligence', 'attitude-aptitude-ei',
          'How mindset and self-awareness shape administrative effectiveness.',
          [
            ['Attitude and its components', 'Attitude has cognitive (beliefs), affective (feelings) and behavioural (tendency to act) components. It is shaped by upbringing, education, experience and social environment, and can be changed through reflection and exposure.'],
            ['Emotional intelligence', 'Daniel Goleman’s model includes self-awareness, self-regulation, motivation, empathy and social skills. For a civil servant, EI supports composure under pressure, respectful citizen interaction and conflict management.'],
            ['Aptitude for public service', 'Intellectual honesty, empathy, resilience, impartiality and a service orientation distinguish administrative aptitude from mere technical competence.']
          ],
          ['Empathy', 'Understanding another person’s situation without losing objectivity.'],
          ['Which of the following is NOT a component of Goleman’s model of emotional intelligence?', ['Self-awareness', 'Empathy', 'Social skills', 'Rigid authoritarianism'], 3,
            'Goleman’s five components are self-awareness, self-regulation, motivation, empathy and social skills.']),
        L('Integrity, accountability and fighting corruption', 'integrity-accountability',
          'Ethical governance, transparency and institutional checks.',
          [
            ['Integrity and probity', 'Integrity means consistency between stated values and actions, including honesty in handling public resources. Probity requires scrupulous adherence to integrity in financial and official matters.'],
            ['Accountability mechanisms', 'Parliamentary oversight, CAG audits, RTI, the Lokpal and Lokayuktas, the Central Vigilance Commission, disciplinary proceedings and citizen charters promote answerable governance.'],
            ['Corruption and reforms', 'Corruption distorts resource allocation and erodes trust. Preventive strategies include transparency, digitisation and DBT, merit-based recruitment, whistleblower protection, conflict-of-interest disclosure and ethical leadership.']
          ],
          ['RTI Act 2005', 'Key transparency tool enabling citizens to demand information.'],
          ['Which body is the apex statutory anti-corruption ombudsman at the Union level?', ['CVC', 'Lokpal', 'CAG', 'Finance Commission'], 1,
            'The Lokpal and Lokayuktas Act, 2013 provides for the Lokpal at the Centre and Lokayuktas in states.']),
        L('Structuring a BPSC Mains GS-IV case study', 'case-study-approach',
          'A clear, compassionate and constitutionally grounded answer framework.',
          [
            ['Identify the issues', 'Read the case for the facts, the conflicting values, legal/constitutional provisions, stakeholders and the ethical dilemma faced by the officer.'],
            ['Offer a balanced course of action', 'State immediate steps (ensuring safety, legality and fair treatment), short-term administrative action, and long-term systemic reforms. Uphold constitutional values and human dignity while remaining impartial.'],
            ['Present and conclude', 'Write in clear headings: Issues, Options, Best Course of Action and Conclusion. Acknowledge constraints honestly and close with the principle of public interest and accountability.']
          ],
          ['Stakeholders + Values + Law', 'The three lenses for analysing any GS-IV case study.'],
          ['In a GS-IV case study, the most important base for administrative decisions should be:', ['Personal convenience', 'Constitutional values and public interest', 'Political pressure', 'Shortest procedure'], 1,
            'Mains answers are evaluated on constitutional grounding, empathy, integrity and reasoned judgement.']
        )
      ],
      quizzes: [
        { title: 'Ethics & Aptitude (GS-IV) · Practice', description: 'Values, emotional intelligence, integrity and governance ethics.', stage: 'Mains', difficulty: 'Moderate', questions: [
          Q('ETHICS', 'Ethics primarily differs from law in that ethics:', ['Is enforced by courts', 'Concerns moral rightness beyond legal minimums', 'Applies only to government', 'Is always written down'], 1, 'Law sets enforceable rules; ethics reflects broader moral principles and duties.'),
          Q('ETHICS', 'Who proposed the five-component model of emotional intelligence popular in administration training?', ['Daniel Goleman', 'John Rawls', 'Amartya Sen', 'Peter Drucker'], 0, 'Daniel Goleman popularised the five-component EI model: self-awareness, self-regulation, motivation, empathy and social skills.'),
          Q('ETHICS', 'The Lokpal and Lokayuktas Act was enacted in:', ['2005', '2011', '2013', '2018'], 2, 'The Act was passed in 2013, establishing the Lokpal at the Centre and Lokayuktas in states.'),
          Q('ETHICS', '"Greatest good for the greatest number" is the principle of:', ['Deontology', 'Utilitarianism', 'Virtue ethics', 'Stoicism'], 1, 'Utilitarianism evaluates actions by their aggregate benefit.'),
          Q('ETHICS', 'Whistleblower protection in India is provided by:', ['RTI Act', 'Whistle Blowers Protection Act, 2014', 'PREPA', 'IBC'], 1, 'The Whistle Blowers Protection Act, 2014 protects public servants who report corruption.')
        ]}
      ]
    }
  ]
};

export const essayHindi = {
  name: 'Essay, Report Writing & Hindi',
  slug: 'essay-hindi',
  code: 'MAINS',
  description: 'BPSC Mains essay craft, official writing and Hindi grammar/composition.',
  stage: 'Mains',
  topics: [
    {
      title: 'Essay & Official Communication',
      description: 'Structure, argumentation, report writing and notice drafting for Mains.',
      lessons: [
        L('Writing a high-scoring BPSC Mains essay', 'mains-essay-writing',
          'Structure, balance and clarity within the word limit.',
          [
            ['Structure', 'Begin with a thoughtful introduction that defines the issue and sets context, develop 4–6 thematic paragraphs with concrete examples and data, acknowledge counter-viewpoints, and conclude with a balanced, forward-looking synthesis.'],
            ['Content and language', 'BPSC essays reward breadth (history, polity, economy, society, Bihar-specific examples), logical flow, sobriety of tone and error-free standard expression. Avoid slogans, excessive quoting and one-sided dogmatism.'],
            ['Practice method', 'Read editorials and the Economic Survey, maintain a bank of examples and quotes, and write timed essays with a clear central thesis.']
          ],
          ['Thesis + Evidence + Balance', 'The core ingredients of a strong Mains essay.'],
          ['Which of the following strengthens a BPSC Mains essay most?', ['Unverified statistics', 'Balanced arguments supported by concrete examples', 'Very long quotations', 'Purely emotional language'], 1,
            'Examiners reward reasoned balance, accuracy and relevant examples over rhetoric.']),
        L('Report, notice and letter writing', 'report-notice-writing',
          'Format and tone for administrative communication.',
          [
            ['Formal report', 'A report includes a title, date, addressee, subject, introduction, findings, analysis, recommendations and signature. Keep facts distinct from opinion and support recommendations with evidence.'],
            ['Notice and circular', 'A notice carries the issuing authority, date, subject and essential details (time, place, action required), written concisely in the third person; a circular conveys instructions or information to subordinate offices.'],
            ['Official letter', 'Use the prescribed format with sender and recipient details, subject line, polite and precise language, and a clear statement of the purpose and requested action.']
          ],
          ['Findings + Recommendations', 'The two essential content pillars of an administrative report.'],
          ['A formal administrative report should separate:', ['Facts from recommendations', 'Introduction from conclusion only', 'Date from signature', 'Author from addressee'], 0,
            'Clearly distinguishing factual findings from analytical recommendations is a hallmark of good reporting.']
        )
      ],
      quizzes: []
    },
    {
      title: 'Hindi Vyakaran evam Rachna',
      description: 'हिन्दी व्याकरण, वाक्य रचना, समास, अलंकार और पत्र-निबंध लेखन।',
      lessons: [
        L('हिन्दी व्याकरण: संधि, समास और अलंकार', 'hindi-vyakaran',
          'BPSC Mains Hindi के मुख्य व्याकरण विषय।',
          [
            ['संधि और समास', 'संधि में दो ध्वनियों का मेल होता है (अच्, हल्, विसर्ग)। समास में दो या अधिक पदों से एक नया सघटित पद बनता है — जैसे अव्ययीभाव, तत्पुरुष, बहुव्रीहि, द्वंद्व और द्विगु।'],
            ['अलंकार', 'शब्दालंकार में अनुप्रास, यमक, श्लेष आदि और अर्थालंकार में उपमा, रूपक, उत्प्रेक्षा, व्यतिरेक, अतिशयोक्ति आदि आते हैं। "चंद्रमा मुँह सा" में उपमा अलंकार है।'],
            ['वाक्य और लिंग', 'हिन्दी में कर्तृ-कर्म-क्रिया का क्रम, लिंग (पुल्लिंग/स्त्रीलिंग), वचन और काल का शुद्ध प्रयोग आवश्यक है। शुद्ध लेखन तथा विराम-चिह्नों का सही उपयोग मूल्यांकन में महत्वपूर्ण है।']
          ],
          ['उपमा अलंकार', 'जहाँ एक वस्तु की तुलना दूसरी से "जैसे", "सा" आदि शब्दों से की जाए।'],
          ['"राम सिंह के समान बलवान है" में कौन-सा अलंकार है?', ['रूपक', 'उपमा', 'अनुप्रास', 'उत्प्रेक्षा'], 1,
            '"के समान" में उपमेय और उपमान की स्पष्ट तुलना होने से यह उपमा अलंकार है।']),
        L('हिन्दी रचना: निबंध और पत्र', 'hindi-rachna',
          'आधिकारिक और साहित्यिक हिन्दी लेखन के मापदंड।',
          [
            ['निबंध', 'उत्तम हिन्दी निबंध में स्पष्ट प्रतिपाद्य, सुसंगत क्रम, उचित उदाहरण और संयमित, परिष्कृत भाषा होती है। विषय के अनुसार भावपूर्ण या तथ्यात्मक शैली चुनी जाती है।'],
            ['आधिकारिक पत्र', 'पत्र में पता, दिनांक, विषय, सम्माननीय संबोधन, स्पष्ट उद्देश्य, विनम्र निवेदन और हस्ताक्षर अनिवार्य होते हैं। कार्यालयी हिन्दी में शुद्ध और सरल पद-प्रयोग अपेक्षित है।'],
            ['अभ्यास', 'दैनिक समाचार-पत्र के संपादकीय का सारांश, शुद्ध-अशुद्ध परिशोधन और 250–400 शब्दों के निबंध अभ्यास से भाषा पर पकड़ मज़बूत होती है।']
          ],
          ['शुद्धता + स्पष्टता', 'आधिकारिक हिन्दी लेखन की दो प्रमुख विशेषताएँ।'],
          ['आधिकारिक हिन्दी पत्र में सबसे आवश्यक तत्व कौन-सा है?', ['अलंकार-योजना', 'स्पष्ट विषय और उद्देश्य', 'काव्य-भाषा', 'अनावश्यक विस्तार'], 1,
            'आधिकारिक पत्र में विषय और उद्देश्य की स्पष्टता तथा शुद्ध, संक्षिप्त भाषा सर्वाधिक महत्वपूर्ण है।']
        )
      ],
      quizzes: []
    }
  ]
};

export const mixedMocks = [
  { title: 'BPSC Prelims · Full Syllabus Mock A', description: '20 questions across Polity, History, Geography, Economy, Science, Bihar and Reasoning.', stage: 'Prelims', difficulty: 'Moderate', questions: [
    Q('POLITY', 'Which Article of the Constitution deals with the Right to Constitutional Remedies?', ['21', '19', '32', '44'], 2, 'Article 32 guarantees the right to move the Supreme Court for enforcement of Fundamental Rights.'),
    Q('POLITY', 'The Finance Commission is constituted under Article:', ['280', '148', '324', '356'], 0, 'Article 280 provides for the Finance Commission every five years.'),
    Q('MODERN HISTORY', 'The Battle of Plassey was fought in:', ['1757', '1764', '1857', '1526'], 0, 'The Battle of Plassey was fought on 23 June 1757 between the East India Company and Siraj-ud-Daulah.'),
    Q('MODERN HISTORY', 'The Champaran Satyagraha took place in:', ['1917', '1920', '1930', '1942'], 0, 'Gandhi launched the Champaran Satyagraha in 1917 on the indigo ryots’ behalf.'),
    Q('ANCIENT & MEDIEVAL', 'Which site of the Indus Valley Civilisation is famous for the Great Bath?', ['Lothal', 'Mohenjo-daro', 'Kalibangan', 'Rakhigarhi'], 1, 'The Great Bath was unearthed at Mohenjo-daro.'),
    Q('ANCIENT & MEDIEVAL', 'The Pala dynasty was founded by:', ['Dharmapala', 'Gopala', 'Devapala', 'Mahipala'], 1, 'Gopala founded the Pala dynasty in Bengal and Bihar around 750 CE.'),
    Q('GEOGRAPHY', 'The southwest monsoon first reaches India through:', ['Kerala', 'Gujarat', 'Odisha', 'Tamil Nadu'], 0, 'The monsoon normally makes landfall over Kerala in early June.'),
    Q('GEOGRAPHY', 'Which is the longest river flowing entirely within India?', ['Ganga', 'Godavari', 'Krishna', 'Narmada'], 1, 'The Godavari (~1,465 km) flows entirely within India.'),
    Q('ECONOMY', 'GST came into effect on:', ['1 April 2016', '1 July 2017', '1 January 2018', '1 April 2019'], 1, 'GST was rolled out nationwide on 1 July 2017.'),
    Q('ECONOMY', 'The RBI’s inflation target for CPI is:', ['2% ± 1%', '4% ± 2%', '5% ± 2%', '6% ± 1%'], 1, 'The RBI targets CPI inflation at 4% with a tolerance band of ±2%.'),
    Q('SCIENCE', 'The SI unit of electric current is:', ['Volt', 'Ohm', 'Ampere', 'Watt'], 2, 'Ampere is the SI base unit of electric current.'),
    Q('SCIENCE', 'Which vitamin deficiency causes scurvy?', ['A', 'B1', 'C', 'D'], 2, 'Vitamin C deficiency causes scurvy.'),
    Q('ENVIRONMENT', 'Project Tiger was launched in:', ['1973', '1986', '1992', '2002'], 0, 'Project Tiger began on 1 April 1973.'),
    Q('ENVIRONMENT', 'Which Bihar wetland is a designated Ramsar Site?', ['Kanwar Taal', 'Gokul Jalashay', 'Sonepur', 'Telhar'], 0, 'Kanwar (Kabar) Taal in Begusarai is a Ramsar wetland.'),
    Q('BIHAR SPECIAL', 'Bihar became a separate province in:', ['1905', '1912', '1935', '1947'], 1, 'Bihar and Orissa were separated from Bengal in 1912.'),
    Q('BIHAR SPECIAL', 'Who wrote the Maithili poem "Vidyapati" tradition’s celebrated devotional songs?', ['Vidyapati', 'Bhikhari Thakur', 'Dinkar', 'Kabir'], 0, 'Vidyapati was the great 14th–15th century Maithili poet.'),
    Q('CURRENT AFFAIRS', 'India chaired the G20 Summit in:', ['2021', '2022', '2023', '2024'], 2, 'India held the G20 presidency in 2023 and hosted the New Delhi Summit.'),
    Q('REASONING', 'Next term in the series 2, 6, 12, 20, 30, ?', ['40', '42', '44', '46'], 1, 'Differences are 4, 6, 8, 10; next difference is 12, so 30 + 12 = 42.'),
    Q('REASONING', 'If A = 1, CAT (3+1+20) = 24, then DOG = ?', ['24', '25', '26', '27'], 2, 'D(4) + O(15) + G(7) = 26.'),
    Q('POLITY', 'The 73rd Constitutional Amendment relates to:', ['Fundamental Rights', 'Panchayati Raj', 'GST', 'Election Commission'], 1, 'The 73rd Amendment (1992) gave constitutional status to Panchayati Raj.')
  ]},
  { title: 'BPSC Prelims · Full Syllabus Mock B', description: '20 exam-style questions with detailed explanations for timed revision.', stage: 'Prelims', difficulty: 'Advanced', questions: [
    Q('POLITY', 'The Basic Structure doctrine was propounded in:', ['Golaknath (1967)', 'Kesavananda Bharati (1973)', 'Minerva Mills (1980)', 'S. R. Bommai (1994)'], 1, 'Kesavananda Bharati v. State of Kerala (1973) established the doctrine.'),
    Q('POLITY', 'A Money Bill can be introduced only in:', ['Rajya Sabha', 'Lok Sabha', 'Either House', 'Joint Sitting'], 1, 'Article 109 mandates introduction of Money Bills in the Lok Sabha.'),
    Q('POLITY', 'The Tenth Schedule was added by which Amendment?', ['42nd', '52nd', '73rd', '86th'], 1, 'The 52nd Amendment (1985) inserted the Tenth Schedule on anti-defection.'),
    Q('MODERN HISTORY', 'The Treaty of Allahabad (1765) granted the Company the diwani of:', ['Bengal only', 'Bengal, Bihar and Orissa', 'Madras and Bombay', 'Awadh'], 1, 'The diwani of Bengal, Bihar and Orissa was granted after Buxar.'),
    Q('MODERN HISTORY', 'The Poona Pact (1932) was between Gandhi and:', ['Jinnah', 'B. R. Ambedkar', 'Bose', 'Nehru'], 1, 'It replaced separate electorates with reserved seats for Depressed Classes.'),
    Q('ANCIENT & MEDIEVAL', 'Aryabhata wrote the Aryabhatiya in approximately:', ['300 BCE', '499 CE', '800 CE', '1200 CE'], 1, 'Aryabhata composed the Aryabhatiya in 499 CE.'),
    Q('ANCIENT & MEDIEVAL', 'Who founded the Vikramashila mahavihara?', ['Gopala', 'Dharmapala', 'Samudragupta', 'Harsha'], 1, 'Pala ruler Dharmapala founded Vikramashila.'),
    Q('GEOGRAPHY', 'The Tropic of Cancer passes through how many Indian states?', ['6', '7', '8', '9'], 2, 'It passes through 8 Indian states.'),
    Q('GEOGRAPHY', 'Which soil is ideal for cotton cultivation?', ['Alluvial', 'Black (regur)', 'Laterite', 'Arid'], 1, 'Black cotton soil retains moisture well and suits cotton.'),
    Q('ECONOMY', 'NITI Aayog replaced the Planning Commission in:', ['2014', '2015', '2016', '2017'], 1, 'NITI Aayog was established on 1 January 2015.'),
    Q('ECONOMY', 'Fiscal deficit excludes which of the following from receipts?', ['Tax revenue', 'Borrowings', 'Non-tax revenue', 'Capital receipts other than borrowings'], 1, 'Fiscal deficit = total expenditure − total receipts excluding borrowings.'),
    Q('SCIENCE', 'The chemical formula of baking soda is:', ['Na₂CO₃', 'NaHCO₃', 'NaCl', 'CaSO₄·½H₂O'], 1, 'Baking soda is sodium bicarbonate, NaHCO₃.'),
    Q('SCIENCE', 'The powerhouse of the cell is:', ['Nucleus', 'Mitochondria', 'Ribosome', 'Chloroplast'], 1, 'Mitochondria produce ATP through cellular respiration.'),
    Q('ENVIRONMENT', 'The Environment Protection Act was enacted in:', ['1972', '1974', '1981', '1986'], 3, 'The EPA 1986 was enacted in the wake of the Bhopal gas disaster.'),
    Q('ENVIRONMENT', 'India’s net-zero target year is:', ['2040', '2050', '2070', '2100'], 2, 'India announced a net-zero emissions target of 2070 at COP26.'),
    Q('BIHAR SPECIAL', 'Kunwar Singh of Jagdishpur is associated with which uprising?', ['Indigo Revolt', 'Revolt of 1857', 'Champaran Satyagraha', 'Quit India'], 1, 'Raja Kunwar Singh led the 1857 rebellion in Bihar.'),
    Q('BIHAR SPECIAL', 'Maithili was added to the Eighth Schedule by the:', ['71st', '81st', '92nd', '101st'], 2, 'The 92nd Amendment Act, 2003 added Maithili.'),
    Q('CURRENT AFFAIRS', 'The "Act East" policy focuses on:', ['Africa', 'South-East Asia & Indo-Pacific', 'Central Asia', 'Europe'], 1, 'Act East deepens India’s engagement with East and South-East Asia.'),
    Q('REASONING', 'A train running at 72 km/h covers 120 metres in:', ['4 s', '5 s', '6 s', '8 s'], 2, '72 km/h = 20 m/s; 120/20 = 6 seconds.'),
    Q('REASONING', 'If all pens are books and some books are papers, then:', ['All pens are papers', 'Some pens are papers', 'All papers are pens', 'None of these necessarily follows'], 3, 'The "some books" that are papers may not include any pens.')
  ]},
  { title: 'Bihar Special · Rapid Revision Set', description: '25 high-yield questions on Bihar history, polity, geography, culture and development.', stage: 'Prelims', difficulty: 'Moderate', questions: [
    Q('BIHAR SPECIAL', 'The capital of Magadha was:', ['Vaishali', 'Pataliputra', 'Rajgir', 'Gaya'], 1, 'Pataliputra (modern Patna) was the capital of Magadha and later the Mauryan Empire.'),
    Q('BIHAR SPECIAL', 'Jain Tirthankara Mahavira attained nirvana at:', ['Bodh Gaya', 'Pawapuri', 'Vaishali', 'Kushinagar'], 1, 'Mahavira attained nirvana at Pawapuri in Bihar; Buddha attained enlightenment at Bodh Gaya and nirvana at Kushinagar.'),
    Q('BIHAR SPECIAL', 'Nalanda Mahavihara is located in which district?', ['Patna', 'Nalanda', 'Bhojpur', 'Munger'], 1, 'Nalanda Mahavihara is in Nalanda district, Bihar.'),
    Q('BIHAR SPECIAL', 'Gopala founded which dynasty in the 8th century?', ['Sena', 'Pala', 'Maurya', 'Chero'], 1, 'Gopala founded the Pala dynasty around 750 CE.'),
    Q('BIHAR SPECIAL', 'Who was the first Governor of independent Bihar?', ['Dr. Rajendra Prasad', 'Sri Krishna Sinha', 'Anugrah Narayan Sinha', 'Jay Prakash Narayan'], 0, 'Dr. Rajendra Prasad served as the first Governor of Bihar (1947–50).'),
    Q('BIHAR SPECIAL', 'Who was the first Chief Minister of Bihar?', ['Anugrah Narayan Sinha', 'Sri Krishna Sinha', 'Dr. Rajendra Prasad', 'Basawan Singh'], 1, 'Sri Krishna Sinha was Bihar’s first Chief Minister; Anugrah Narayan Sinha was its first Deputy CM and Finance Minister.'),
    Q('BIHAR SPECIAL', 'The Bihar Legislative Assembly has how many seats?', ['225', '243', '250', '275'], 1, 'The Bihar Vidhan Sabha has 243 members.'),
    Q('BIHAR SPECIAL', 'The Bihar Legislative Council has how many seats?', ['60', '75', '90', '100'], 1, 'The Bihar Vidhan Parishad has 75 seats.'),
    Q('BIHAR SPECIAL', 'How many districts are there in Bihar at present?', ['33', '36', '38', '40'], 2, 'Bihar has 38 districts.'),
    Q('BIHAR SPECIAL', 'The Kosi river is known as:', ['Sorrow of Bihar', 'Dakshin Ganga', 'Ganga of Mithila', 'Sacred River'], 0, 'The Kosi’s floods and shifting course earned it the epithet "Sorrow of Bihar".'),
    Q('BIHAR SPECIAL', 'Which river flows through the Son Canal system region?', ['Son', 'Kosi', 'Punpun', 'Kamla'], 0, 'The Son Canal irrigates areas of western and central Bihar along the Son river.'),
    Q('BIHAR SPECIAL', 'Bihar is India’s largest producer of:', ['Wheat', 'Maize', 'Cotton', 'Sugarcane'], 1, 'Bihar leads India in maize production.'),
    Q('BIHAR SPECIAL', 'Chhath Puja is primarily dedicated to:', ['Surya Dev', 'Shiva', 'Vishnu', 'Durga'], 0, 'Chhath Puja worships the Sun God (Surya) and Chhathi Maiya.'),
    Q('BIHAR SPECIAL', 'Sonepur Mela is held near the confluence of the Ganga and:', ['Son', 'Gandak', 'Kosi', 'Punpun'], 1, 'Sonepur lies at the Ganga–Gandak confluence in Saran district.'),
    Q('BIHAR SPECIAL', 'Which Bihar site is a UNESCO World Heritage Site?', ['Golghar', 'Mahabodhi Temple Complex', 'Vaishali Stupa', 'Sasaram Tomb'], 1, 'The Mahabodhi Temple Complex at Bodh Gaya is a UNESCO World Heritage Site.'),
    Q('BIHAR SPECIAL', 'Vaishali is historically associated with:', ['First Buddhist Council', 'First republic (Ganarajya) and Mahavira’s birthplace', 'Ashoka’s edicts only', 'Pala capital'], 1, 'Vaishali was a celebrated ancient republic and the birthplace of Mahavira.'),
    Q('BIHAR SPECIAL', 'Sher Shah Suri’s tomb is located at:', ['Patna', 'Sasaram', 'Rohtas', 'Bhagalpur'], 1, 'Sher Shah Suri’s monumental tomb stands at Sasaram in Rohtas district.'),
    Q('BIHAR SPECIAL', 'Patna University was founded in:', ['1883', '1917', '1937', '1947'], 1, 'Patna University was established in 1917.'),
    Q('BIHAR SPECIAL', 'Bhikhari Thakur is associated with which folk theatre tradition?', ['Jhumur', 'Bidesia (Bhojpuri)', 'Yakshagana', 'Tamang Selo'], 1, 'Bhikhari Thakur revolutionised Bhojpuri folk theatre with "Bidesia".'),
    Q('BIHAR SPECIAL', 'Vidyapati wrote in which language?', ['Bhojpuri', 'Magahi', 'Maithili', 'Angika'], 2, 'Vidyapati was the premier Maithili poet of medieval Bihar.'),
    Q('BIHAR SPECIAL', 'Kanwar Taal is located in which district of Bihar?', ['Patna', 'Begusarai', 'Muzaffarpur', 'Darbhanga'], 1, 'Kanwar (Kabar) Taal is in Begusarai district.'),
    Q('BIHAR SPECIAL', 'Valmiki Tiger Reserve is in which district?', ['West Champaran', 'East Champaran', 'Kaimur', 'Rohtas'], 0, 'Valmiki National Park and Tiger Reserve lies in West Champaran district.'),
    Q('BIHAR SPECIAL', 'In which year did Bihar separate from Bengal as a province?', ['1905', '1912', '1921', '1937'], 1, 'Bihar and Orissa became a separate province in 1912.'),
    Q('BIHAR SPECIAL', 'Raja Kunwar Singh’s headquarters was at:', ['Jagdishpur', 'Arrah', 'Palamu', 'Munger'], 0, 'Kunwar Singh ruled from Jagdishpur in Bhojpur district.'),
    Q('BIHAR SPECIAL', 'Jay Prakash Narayan was born in which district?', ['Sitamarhi', 'Patna', 'Saran', 'Purnia'], 0, 'JP was born in Sitamarhi district in 1902.')
  ]}
];

export const mainsSkillsLibrary = [currentAffairs, reasoning, ethics, essayHindi];
