// Verified BPSC-oriented study content: Polity, Modern History, Ancient & Medieval India, Bihar Special.
const L = (title, slug, subtitle, sections, keyFact, checkQuestion, extra = {}) => ({
  title, slug, subtitle,
  sections: sections.map(([heading, body]) => ({ heading, body })),
  keyFact: { value: keyFact[0], label: keyFact[1] },
  checkQuestion: { prompt: checkQuestion[0], options: checkQuestion[1], correctIndex: checkQuestion[2], explanation: checkQuestion[3] },
  ...extra
});
const Q = (topicLabel, prompt, options, correctIndex, explanation) => ({ topicLabel, prompt, options, correctIndex, explanation });

export const polity = {
  name: 'Indian Polity & Governance',
  slug: 'polity',
  code: 'GS-1',
  description: 'Constitution, rights, institutions, federalism, elections and governance for BPSC Prelims and Mains.',
  stage: 'Prelims & Mains',
  topics: [
    {
      title: 'Constitutional Foundations',
      description: 'Origin, framing, Preamble and basic structure of the Constitution of India.',
      lessons: [
        L('The making of the Indian Constitution', 'making-of-constitution',
          'From the Cabinet Mission to the coming into force of the Constitution.',
          [
            ['The Constituent Assembly', 'The Constituent Assembly was constituted under the Cabinet Mission Plan of 1946 and first met on 9 December 1946. Dr. Rajendra Prasad was elected its permanent President and Dr. B. R. Ambedkar chaired the Drafting Committee. Its 389 members represented British Indian provinces, princely states and the Chief Commissioner’s provinces.'],
            ['Adoption and commencement', 'The Assembly adopted the Constitution on 26 November 1949, celebrated as Constitution Day. It came into force on 26 January 1950, marking the birthday of the Republic of India. The original Constitution had 395 Articles, 22 Parts and 8 Schedules.'],
            ['Sources of the Constitution', 'The Constitution drew on the Government of India Act 1935 for the administrative framework, the British Constitution for parliamentary government, the US Constitution for fundamental rights and judicial review, the Irish Constitution for directive principles, and the Soviet model for directive policy goals.']
          ],
          ['26 January 1950', 'Date on which the Constitution of India came into force.'],
          ['Who chaired the Drafting Committee of the Indian Constitution?', ['Jawaharlal Nehru', 'Dr. B. R. Ambedkar', 'Dr. Rajendra Prasad', 'Sardar Patel'], 1,
            'Dr. B. R. Ambedkar was appointed Chairman of the Drafting Committee on 29 August 1947.']),
        L('Preamble and the Basic Structure', 'preamble-and-basic-structure',
          'The values that define the Republic and the limits on amending power.',
          [
            ['The Preamble', 'The Preamble declares India to be a sovereign, socialist, secular, democratic republic and pledges to secure justice, liberty, equality and fraternity. The words "socialist", "secular" and "integrity" were added by the 42nd Amendment, 1976.'],
            ['Basic Structure doctrine', 'In Kesavananda Bharati v. State of Kerala (1973), the Supreme Court held that Parliament may amend any part of the Constitution under Article 368 but cannot alter or destroy its basic structure. The Preamble, fundamental rights, directive principles, federalism, secularism, democracy and judicial review form part of this structure.'],
            ['Key later rulings', 'Minerva Mills (1980) struck down clauses that attempted to place amending power beyond judicial review, and held that Fundamental Rights and Directive Principles are complementary. L. Chandra Kumar (1997) affirmed judicial review as part of the basic structure.']
          ],
          ['Kesavananda Bharati (1973)', 'Case that established the Basic Structure doctrine.'],
          ['Which case established the Basic Structure doctrine?', ['Golaknath v. State of Punjab', 'Kesavananda Bharati v. State of Kerala', 'Minerva Mills v. Union of India', 'Shankari Prasad v. Union of India'], 1,
            'The 13-judge bench in Kesavananda Bharati (1973) propounded the Basic Structure doctrine.']),
        L('Fundamental Rights and their limitations', 'fundamental-rights',
          'Articles 12–35 and the reasonable restrictions that balance liberty with order.',
          [
            ['The six rights', 'Part III guarantees equality (Arts. 14–18), freedom (Arts. 19–22), against exploitation (Arts. 23–24), freedom of religion (Arts. 25–28), cultural and educational rights (Arts. 29–30), and the right to constitutional remedies (Art. 32).'],
            ['Reasonable restrictions', 'Article 19 permits reasonable restrictions on speech, assembly, movement and profession in the interests of national security, public order and morality. Preventive detention under Article 22 is permitted up to three months without advisory board approval, extendable with board recommendation.'],
            ['Right to life and expansion', 'Article 21 guarantees protection of life and personal liberty. Through Maneka Gandhi (1978) and subsequent rulings, the Supreme Court read into it the right to privacy (Puttaswamy, 2017), clean environment, speedy trial and legal aid.']
          ],
          ['Article 32', 'Called the "heart and soul" of the Constitution by Dr. Ambedkar.'],
          ['Which Article guarantees the right to constitutional remedies?', ['Article 19', 'Article 21', 'Article 32', 'Article 44'], 2,
            'Article 32 enables a citizen to move the Supreme Court directly for enforcement of Fundamental Rights.']),
        L('Directive Principles and Fundamental Duties', 'dpsp-and-duties',
          'The social and economic goals of the State, and the duties of every citizen.',
          [
            ['Directive Principles (Part IV)', 'Articles 36–51 lay down non-justiciable goals: equitable distribution of resources, prevention of concentration of wealth, equal pay for equal work, free legal aid, promotion of education and public health, and protection of the environment (Art. 48A).'],
            ['Classification', 'Directive Principles are broadly grouped into socialist (Arts. 38, 39, 39A, 41–43), Gandhian (Arts. 40, 43, 43A, 46, 47, 48) and liberal-intellectual (Arts. 44, 45, 48A, 49, 50, 51) principles.'],
            ['Fundamental Duties', 'Added by the 42nd Amendment (1976) and expanded by the 86th Amendment (2002), Article 51A lists 11 duties including respect for the Constitution, national flag and anthem, promotion of harmony, preservation of heritage and protecting the environment.']
          ],
          ['Article 51A', 'Lists the Fundamental Duties of Indian citizens.'],
          ['Which Amendment added Fundamental Duties to the Constitution?', ['42nd Amendment', '44th Amendment', '73rd Amendment', '86th Amendment'], 0,
            'The 42nd Amendment Act, 1976 inserted Article 51A with ten duties; the 86th Amendment added the eleventh.'])
      ],
      quizzes: [
        { title: 'Constitutional Foundations · Practice', description: 'Framing, Preamble, Fundamental Rights and Basic Structure.', stage: 'Prelims', difficulty: 'Moderate', questions: [
          Q('POLITY', 'The Constitution of India came into force on:', ['15 August 1947', '26 November 1949', '26 January 1950', '2 October 1950'], 2, 'Adopted on 26 November 1949, it commenced on 26 January 1950.'),
          Q('POLITY', 'The Preamble was amended to add the words "socialist" and "secular" by which Amendment?', ['42nd', '44th', '73rd', '97th'], 0, 'The 42nd Amendment, 1976 added socialist, secular and integrity to the Preamble.'),
          Q('POLITY', 'Article 32 is described as the heart and soul of the Constitution because it provides:', ['Right to education', 'Right to constitutional remedies', 'Right to property', 'Freedom of religion'], 1, 'Article 32 allows direct access to the Supreme Court for enforcement of Fundamental Rights.'),
          Q('POLITY', 'Which Supreme Court judgment established the Basic Structure doctrine?', ['A. K. Gopalan (1950)', 'Kesavananda Bharati (1973)', 'Indra Sawhney (1992)', 'Puttaswamy (2017)'], 1, 'Kesavananda Bharati v. State of Kerala (1973) held that Parliament cannot destroy the basic structure.'),
          Q('POLITY', 'Directive Principles of State Policy are contained in which Part of the Constitution?', ['Part II', 'Part III', 'Part IV', 'Part V'], 2, 'Part IV (Articles 36–51) contains the Directive Principles of State Policy.')
        ]}
      ]
    },
    {
      title: 'Structure of Government & Federalism',
      description: 'Union, State and concurrent powers, Centre–State relations and constitutional bodies.',
      lessons: [
        L('Union, State and Concurrent Lists', 'union-state-concurrent-lists',
          'How legislative power is divided between the Centre and the states.',
          [
            ['The three lists', 'The Seventh Schedule distributes legislative subjects into the Union List (100 subjects originally, e.g. defence, foreign affairs, currency), the State List (61 subjects, e.g. police, public health, agriculture) and the Concurrent List (52 subjects, e.g. education, forests, labour).'],
            ['Residual powers', 'Subjects not enumerated in any list, such as information technology, fall under the Union Government by virtue of Article 248 and Entry 97 of the Union List.'],
            ['Conflict and precedence', 'When a Union and State law conflict on a Concurrent List subject, the Union law prevails (Article 254), unless the State law has received Presidential assent. Parliament can also legislate on State List subjects during a national emergency or with state consent under Article 252.']
          ],
          ['Seventh Schedule', 'Contains the Union, State and Concurrent Lists.'],
          ['Which subject belongs exclusively to the State List?', ['Defence', 'Police', 'Banking', 'Currency'], 1,
            'Police and public order are State List subjects; defence, banking and currency are Union List subjects.']),
        L('Centre–State Relations and Constitutional Bodies', 'centre-state-relations',
          'Appointment, fiscal transfers and the role of the Finance Commission and CAG.',
          [
            ['Administrative relations', 'The President appoints Governors (Art. 155) and the Union Government appoints judges of the High Courts in consultation with the Governor. Article 365 provides for President’s Rule when a state fails to comply with Union directions.'],
            ['Financial relations', 'The Finance Commission (Art. 280), constituted every five years, recommends the distribution of tax proceeds between the Centre and states and grants-in-aid. GST introduced in 2017 created the GST Council chaired by the Union Finance Minister.'],
            ['Constitutional watchdogs', 'The Comptroller and Auditor General (Art. 148) audits all receipts and expenditure of the Union and states. The Union Public Service Commission (Art. 315) conducts recruitment for central services and advises on appointment matters.']
          ],
          ['Article 280', 'Provides for the constitution of the Finance Commission every five years.'],
          ['Who chairs the GST Council?', ['President of India', 'Union Finance Minister', ' Finance Secretary', 'Governor of RBI'], 1,
            'The GST Council is chaired by the Union Finance Minister with state finance ministers as members.']),
        L('Emergency Provisions', 'emergency-provisions',
          'National, President’s Rule and Financial Emergency under Part XVIII.',
          [
            ['Three kinds of emergency', 'Article 352 provides for a National Emergency on grounds of war, external aggression or armed rebellion; Article 356 for President’s Rule when state constitutional machinery fails; and Article 360 for Financial Emergency.'],
            ['Safeguards after 44th Amendment', 'A National Emergency can be proclaimed only on the written advice of the Cabinet, must be approved by both Houses within one month, and can be continued for six-month periods with parliamentary approval. Fundamental Rights under Articles 20 and 21 cannot be suspended even during an emergency.'],
            ['Effect on federalism', 'During a National Emergency, Parliament can legislate on State List subjects and the Union can give directions to states. President’s Rule is reviewed by Parliament every six months and is a last-resort constitutional device.']
          ],
          ['Article 352', 'Deals with the proclamation of a National Emergency.'],
          ['Which Fundamental Rights cannot be suspended even during a National Emergency after the 44th Amendment?', ['Articles 14 and 19', 'Articles 20 and 21', 'Articles 25 and 26', 'Articles 29 and 30'], 1,
            'The 44th Amendment protected Articles 20 and 21 from suspension during an emergency.'])
      ],
      quizzes: []
    },
    {
      title: 'Parliament, Judiciary & Elections',
      description: 'Legislative process, judicial review, Election Commission and political parties.',
      lessons: [
        L('Parliament: composition and law-making', 'parliament-composition-lawmaking',
          'The two Houses, their powers and how a Bill becomes a law.',
          [
            ['The two Houses', 'Parliament consists of the President, the Lok Sabha (House of the People, maximum 550 members) and the Rajya Sabha (Council of States, maximum 250 members, with 12 nominated by the President). Money Bills can originate only in the Lok Sabha and the Rajya Sabha cannot reject or amend them.'],
            ['Legislative procedure', 'An ordinary Bill passes through three readings in each House; in case of disagreement, a joint sitting presided over by the Speaker of the Lok Sabha is convened under Article 108. The President gives assent or may return a non-money Bill once for reconsideration.'],
            ['Financial control', 'Parliament controls public finance through the Annual Financial Statement (Budget), votes on grants, and examines expenditure through the Public Accounts Committee and the Estimates Committee.']
          ],
          ['Article 108', 'Provides for a joint sitting of both Houses of Parliament.'],
          ['Which House can originate a Money Bill?', ['Rajya Sabha', 'Lok Sabha', 'Either House', 'Joint Sitting'], 1,
            'Under Article 109, a Money Bill can be introduced only in the Lok Sabha.']),
        L('The Judiciary and judicial review', 'judiciary-and-judicial-review',
          'Supreme Court, High Courts, subordinate courts and the Collegium system.',
          [
            ['Hierarchy and jurisdiction', 'The Supreme Court (Art. 124) is the highest court with original, appellate and advisory jurisdiction under Article 143. High Courts (Art. 214) exercise writ jurisdiction under Article 226 over their states, which is wider than the Supreme Court’s writ jurisdiction under Article 32.'],
            ['Judicial review and writs', 'Courts examine the constitutional validity of legislative and executive action. The five writs are Habeas Corpus, Mandamus, Certiorari, Prohibition and Quo Warranto.'],
            ['Appointment of judges', 'Supreme Court and High Court judges are appointed by the President in consultation with the Collegium of senior judges. Article 50 directs the separation of the judiciary from the executive in the states.']
          ],
          ['Article 226', 'Confers writ jurisdiction on High Courts.'],
          ['Which writ is used to question the legal authority of a person holding a public office?', ['Habeas Corpus', 'Mandamus', 'Quo Warranto', 'Certiorari'], 2,
            'Quo Warranto asks by what authority a person holds a public office.']),
        L('Election Commission and electoral reforms', 'election-commission',
          'Conduct of free and fair elections, reservation of seats and specific reforms in Bihar.',
          [
            ['Constitutional status', 'Article 324 vests the superintendence, direction and control of elections in the Election Commission of India, headed by the Chief Election Commissioner. It conducts elections to Parliament, state legislatures, the Presidency and the Vice-Presidency.'],
            ['Reservation of seats', 'Seats are reserved for Scheduled Castes and Scheduled Tribes in the Lok Sabha and state assemblies based on population. In Bihar, additional reservation for Extremely Backward Classes, Backward Classes and women in local bodies and assembly constituencies has been a major policy issue.'],
            ['Key reforms', 'The Representation of the People Acts (1950, 1951), anti-defection law (10th Schedule, added by 52nd Amendment), Electronic Voting Machines, VVPAT, the Model Code of Conduct and the Electoral Bonds scheme (struck down in 2024) are significant features of the electoral framework.']
          ],
          ['Article 324', 'Establishes the Election Commission of India.'],
          ['The Tenth Schedule of the Constitution deals with:', ['Reservation of seats', 'Anti-defection law', 'Languages', 'Land reforms'], 1,
            'The 52nd Amendment inserted the Tenth Schedule to curb political defections.'])
      ],
      quizzes: [
        { title: 'Governance & Institutions · Practice', description: 'Parliament, Judiciary, Centre–State relations and Elections.', stage: 'Prelims', difficulty: 'Moderate', questions: [
          Q('POLITY', 'Money Bills can be introduced only in:', ['Lok Sabha', 'Rajya Sabha', 'Either House', 'A joint sitting'], 0, 'Article 109 restricts the introduction of Money Bills to the Lok Sabha.'),
          Q('POLITY', 'The Finance Commission is constituted under which Article?', ['Art. 148', 'Art. 280', 'Art. 324', 'Art. 356'], 1, 'Article 280 provides for a Finance Commission every five years.'),
          Q('POLITY', 'Which writ can be issued to release a person detained unlawfully?', ['Mandamus', 'Certiorari', 'Habeas Corpus', 'Quo Warranto'], 2, 'Habeas Corpus means "to have the body produced" and protects personal liberty.'),
          Q('POLITY', 'Who presides over a joint sitting of both Houses of Parliament?', ['President', 'Vice-President', 'Speaker of Lok Sabha', 'Chief Justice'], 2, 'Under Article 108, the Speaker of the Lok Sabha presides over a joint sitting.'),
          Q('POLITY', 'The Comptroller and Auditor General of India is appointed under Article:', ['124', '148', '214', '280'], 1, 'Article 148 provides for the appointment of the CAG.')
        ]}
      ]
    },
    {
      title: 'Panchayati Raj & Local Governance',
      description: '73rd and 74th Amendments, Gram Panchayats, Municipalities and Bihar’s local bodies.',
      lessons: [
        L('73rd and 74th Constitutional Amendments', '73rd-74th-amendments',
          'Constitutional status for rural and urban local self-government.',
          [
            ['Panchayati Raj (73rd Amendment, 1992)', 'Added Part IX and the Eleventh Schedule (29 subjects). It mandates a three-tier structure: Gram Panchayat at the village, Panchayat Samiti at the block and Zila Parishad at the district level, with direct elections, reservation for SC/ST and at least one-third for women, and a five-year term.'],
            ['Urban local bodies (74th Amendment, 1992)', 'Added Part IXA and the Twelfth Schedule (18 subjects) for Municipal Corporations, Municipal Councils and Nagar Panchayats, along with District and Metropolitan Planning Committees.'],
            ['State-level variations', 'Bihar provides reservation for Extremely Backward Classes and Backward Classes in panchayats and municipalities, and reserves half of the seats for women in local bodies. The State Election Commission conducts local body elections.']
          ],
          ['1992', 'Year of the 73rd and 74th Constitutional Amendments.'],
          ['Which Schedule lists the 29 subjects devolved to Panchayats?', ['Tenth Schedule', 'Eleventh Schedule', 'Twelfth Schedule', 'Ninth Schedule'], 1,
            'The Eleventh Schedule, added by the 73rd Amendment, lists 29 Panchayat subjects.'])
      ],
      quizzes: []
    }
  ]
};

export const modernHistory = {
  name: 'Modern History of India',
  slug: 'modern-history',
  code: 'GS-1',
  description: 'Colonial economy, 1857, reform movements, the freedom struggle and Bihar’s role.',
  stage: 'Prelims & Mains',
  topics: [
    {
      title: 'Colonial Rule and the Economy',
      description: 'East India Company expansion, land revenue systems and economic impact of British rule.',
      lessons: [
        L('From Plassey to the Crown', 'plassey-to-the-crown',
          'How the East India Company became the ruler of India.',
          [
            ['Bengal as the base', 'The Battle of Plassey (1757) gave the East India Company a foothold in Bengal, and the Battle of Buxar (1764) secured the diwani (right to collect revenue) of Bengal, Bihar and Orissa under the Treaty of Allahabad (1765).'],
            ['Expansion', 'Through subsidiary alliances, the Doctrine of Lapse and wars against the Marathas, Sikhs and Mysore, the Company extended its control over most of India by the mid-19th century.'],
            ['Transfer to the Crown', 'Following the Revolt of 1857, the Government of India Act 1858 transferred administration from the Company to the British Crown, marking the beginning of the British Raj.']
          ],
          ['1765', 'Year the Company obtained the diwani of Bengal, Bihar and Orissa.'],
          ['Which treaty granted the East India Company the diwani of Bengal, Bihar and Orissa?', ['Treaty of Allahabad', 'Treaty of Amritsar', 'Treaty of Bassein', 'Treaty of Srirangapatna'], 0,
            'The Treaty of Allahabad (1765) granted the diwani of Bengal, Bihar and Orissa to the Company.']),
        L('Land revenue systems and colonial economy', 'land-revenue-systems',
          'Permanent Settlement, Ryotwari, Mahalwari and the drain of wealth.',
          [
            ['Land revenue', 'The Permanent Settlement (1793) in Bengal and Bihar fixed revenue permanently with zamindars as intermediaries. The Ryotwari system (Madras, Bombay) collected revenue directly from cultivators, while the Mahalwari system (North-Western Provinces, Punjab) assessed villages or mahals.'],
            ['Commercialisation and deindustrialisation', 'Colonial policy encouraged raw material exports and British manufactured imports. Indian artisanal industries, especially textiles, declined under unequal competition, while peasants faced high rents and debt.'],
            ['Drain of wealth', 'Dadabhai Naoroji’s "drain of wealth" theory argued that India’s resources flowed to Britain through home charges, profits, pensions and an unequal terms of trade without adequate return.']
          ],
          ['1793', 'Year of the Permanent Settlement in Bengal and Bihar.'],
          ['Who propounded the "Drain of Wealth" theory?', ['R. C. Dutt', 'Dadabhai Naoroji', 'Gopal Krishna Gokhale', 'M. N. Roy'], 1,
            'Dadabhai Naoroji explained the drain of India’s wealth to Britain in his writings and the 1901 book "Poverty and Un-British Rule in India".'])
      ],
      quizzes: []
    },
    {
      title: 'Revolt of 1857 & Reform Movements',
      description: 'The first war of independence and the socio-religious regeneration of the 19th century.',
      lessons: [
        L('The Revolt of 1857: causes and course', 'revolt-of-1857',
          'Origins, centres of uprising, leaders and consequences.',
          [
            ['Causes', 'Political annexations (Doctrine of Lapse, annexation of Awadh in 1856), economic exploitation, the greased cartridge controversy, and perceived threats to Indian religion and culture fuelled widespread discontent among sepoys, landlords and peasants.'],
            ['Centres and leaders', 'The revolt began at Meerut (10 May 1857) and spread to Delhi, Kanpur, Lucknow, Jhansi, Gwalior, Bareilly and Bihar. Bahadur Shah Zafar was declared Emperor at Delhi; Rani Lakshmibai of Jhansi, Nana Sahib, Tantia Tope and Kunwar Singh of Bihar led key forces.'],
            ['Suppression and impact', 'British forces recaptured Delhi in September 1857 and suppressed the revolt by 1859. It ended Company rule, led to the Government of India Act 1858, and left a lasting legacy of anti-colonial nationalism.']
          ],
          ['10 May 1857', 'Date the revolt broke out at Meerut.'],
          ['Who led the revolt in Bihar and became a symbol of resistance in the region?', ['Kunwar Singh', 'Tantia Tope', 'Nana Sahib', 'Bahadur Shah Zafar'], 0,
            'Raja Kunwar Singh of Jagdishpur led the rebels in Bihar and defeated British forces at Arrah.']),
        L('Socio-religious reform movements', 'socio-religious-reform',
          'Brahmo Samaj, Arya Samaj, Theosophical Society and Bihar’s reform currents.',
          [
            ['Bengal and North India', 'Raja Ram Mohan Roy founded the Brahmo Samaj (1828), campaigning against sati and idolatry and supporting Western education. Dayananda Saraswati founded the Arya Samaj (1875), advocating Vedic authority, shuddhi and social reform.'],
            ['Wider movements', 'The Theosophical Society (1875) and the Ramakrishna Mission (1897) promoted spiritual and humanitarian work. Jyotiba Phule’s Satyashodhak Samaj (1873) and Periyar’s Self-Respect Movement challenged caste hierarchy.'],
            ['Bihar’s reformers', 'In Bihar, Buddha gave a powerful anti-caste message, and later reformers such as Bhagwan Mahavir, Kabir and Ravidas shaped a syncretic tradition. In the colonial period, leaders like Karam Chand Bhagat and the Arya Samaj worked for education and social reform.']
          ],
          ['1828', 'Year Raja Ram Mohan Roy founded the Brahmo Samaj.'],
          ['Who founded the Arya Samaj in 1875?', ['Raja Ram Mohan Roy', 'Dayananda Saraswati', 'Jyotiba Phule', 'Swami Vivekananda'], 1,
            'Maharshi Dayananda Saraswati founded the Arya Samaj in Bombay in 1875.'])
      ],
      quizzes: []
    },
    {
      title: 'The Freedom Struggle',
      description: 'Moderates, Extremists, Gandhi’s movements, revolutionaries and the road to independence.',
      lessons: [
        L('INC, Moderates and Extremists', 'inc-moderates-extremists',
          'The rise of organised nationalism from 1885 to 1905.',
          [
            ['Founding of the Congress', 'The Indian National Congress was founded in 1885 by A. O. Hume with the support of Dadabhai Naoroji and others. Early Moderates sought constitutional reforms, economic critique and representation through petitions.'],
            ['The Extremists', 'Bal Gangadhar Tilak, Bipin Chandra Pal, Lala Lajpat Rai ("Lal-Bal-Pal") and Aurobindo Ghosh demanded swaraj, boycott of British goods and mass mobilisation. The partition of Bengal in 1905 and the Swadeshi movement sharpened the divide, leading to the Surat Split (1907).'],
            ['Home Rule and wartime', 'Tilak’s Home Rule Leagues (1916) and the Lucknow Pact (1916) between the Congress and the Muslim League briefly united nationalist demands during the First World War.']
          ],
          ['1885', 'Year the Indian National Congress was founded.'],
          ['Who among the following was not part of the "Lal-Bal-Pal" trio?', ['Lala Lajpat Rai', 'Bal Gangadhar Tilak', 'Bipin Chandra Pal', 'Dadabhai Naoroji'], 3,
            'Dadabhai Naoroji was a Moderate leader; the Extremist trio was Lala Lajpat Rai, Bal Gangadhar Tilak and Bipin Chandra Pal.']),
        L('Gandhian era: Non-Cooperation to Quit India', 'gandhian-era',
          'Mass satyagraha, civil disobedience and the final demand for independence.',
          [
            ['Non-Cooperation (1920–22)', 'Mahatma Gandhi launched Non-Cooperation after the Rowlatt Act, Jallianwala Bagh (1919) and the Khilafat issue. It promoted boycott of foreign cloth, schools and courts, and was withdrawn after the Chauri Chaura incident (1922).'],
            ['Civil Disobedience (1930–34)', 'The Salt March from Sabarmati to Dandi (12 March – 6 April 1930) broke the salt law and galvanised the country. The Gandhi–Irwin Pact (1931) and the Round Table Conferences followed; the Poona Pact (1932) between Gandhi and B. R. Ambedkar revised separate electorates for Depressed Classes.'],
            ['Quit India (1942)', 'The Congress passed the Quit India Resolution on 8 August 1942 at Gowalia Tank, Bombay, with the slogan "Do or Die". The movement faced severe repression but accelerated the demand for immediate independence, which came on 15 August 1947.']
          ],
          ['6 April 1930', 'Date Gandhi broke the salt law at Dandi.'],
          ['The Poona Pact of 1932 was signed between Mahatma Gandhi and:', ['Jinnah', 'B. R. Ambedkar', 'Subhas Chandra Bose', 'Rajendra Prasad'], 1,
            'The Poona Pact replaced separate electorates with reserved seats for Depressed Classes, agreed between Gandhi and Ambedkar.']),
        L('Revolutionaries, INA and the armed strand', 'revolutionaries-and-ina',
          'Bhagat Singh, Chittagong, Azad Hind Fauj and the Andaman Cellular Jail.',
          [
            ['Revolutionary nationalism', 'The Hindustan Republican Association (1924), later HSRA, included Bhagat Singh, Surya Sen, Rajguru and Sukhdev. The Kakori case (1925), the Lahore Bomb Case and the assassination of Saunders (1928) drew global attention; Bhagat Singh, Rajguru and Sukhdev were martyred on 23 March 1931.'],
            ['Azad Hind Fauj', 'Subhas Chandra Bose formed the Indian National Army with Japanese support in South-East Asia, and proclaimed the Provisional Government of Azad Hind in Singapore (1943). The battle of Imphal and Kohima (1944) halted the Japanese advance into India.'],
            ['Legacy', 'The trials and sacrifices of revolutionaries complemented the mass movements and strengthened the demand for swaraj; the INA trials at the Red Fort in 1945–46 stirred national sentiment.']
          ],
          ['23 March 1931', 'Martyrdom of Bhagat Singh, Suryakant Rajguru and Sukhdev.'],
          ['Subhas Chandra Bose proclaimed the Provisional Government of Azad Hind in:', ['Berlin', 'Singapore', 'Tokyo', 'Rangoon'], 1,
            'The Azad Hind government was proclaimed in Singapore on 21 October 1943.'])
      ],
      quizzes: [
        { title: 'Freedom Struggle · Practice', description: '1857, colonial economy, mass movements and revolutionaries.', stage: 'Prelims', difficulty: 'Moderate', questions: [
          Q('MODERN HISTORY', 'The Revolt of 1857 first broke out at:', ['Delhi', 'Meerut', 'Kanpur', 'Jhansi'], 1, 'The uprising began among sepoys at Meerut on 10 May 1857.'),
          Q('MODERN HISTORY', 'The Permanent Settlement was introduced in 1793 in:', ['Madras', 'Bombay', 'Bengal and Bihar', 'Punjab'], 2, 'Lord Cornwallis introduced the Permanent Settlement in Bengal, Bihar and Orissa in 1793.'),
          Q('MODERN HISTORY', 'The Dandi Salt March was launched in:', ['1920', '1930', '1942', '1947'], 1, 'Gandhi began the Salt March in March 1930 and broke the salt law at Dandi on 6 April 1930.'),
          Q('MODERN HISTORY', 'The "Do or Die" slogan is associated with which movement?', ['Non-Cooperation', 'Civil Disobedience', 'Quit India', 'Swadeshi'], 2, 'Gandhi gave the "Do or Die" call during the Quit India Movement of August 1942.'),
          Q('MODERN HISTORY', 'Who was the President of the Constituent Assembly?', ['Dr. B. R. Ambedkar', 'Dr. Rajendra Prasad', 'Jawaharlal Nehru', 'Sardar Patel'], 1, 'Dr. Rajendra Prasad was elected permanent President of the Constituent Assembly.')
        ]}
      ]
    },
    {
      title: 'Bihar in the Freedom Struggle',
      description: 'From Kunwar Singh and the Indigo Revolt to Champaran and the Quit India Movement.',
      lessons: [
        L('Bihar’s early resistance: 1857 to Indigo Revolt', 'bihar-early-resistance',
          'Jagdishpur, Arrah and the Indigo Revolt of 1859–60.',
          [
            ['Kunwar Singh and 1857', 'Raja Kunwar Singh of Jagdishpur, despite being in his eighties, led rebel forces in Bihar, captured Arrah and defeated British troops before dying in April 1858. His brother Amar Singh continued the struggle.'],
            ['Indigo Revolt (1859–60)', 'Peasants in Bengal and Bihar rose against exploitative indigo planters who forced them to grow indigo at uneconomic rates. Led locally by Digambar Biswas and Bishnucharan Biswas, the revolt ended with the Indigo Commission (1860) curbing planter power.'],
            ['A growing political base', 'Bihar became a centre of nationalist activity in the late 19th century, with the Bihar National College (1883) and the Bihari Club fostering political awareness.']
          ],
          ['1859–60', 'Period of the Indigo Revolt in Bengal and Bihar.'],
          ['Who led the rebel forces in Bihar during the Revolt of 1857?', ['Raja Kunwar Singh', 'Rani Lakshmibai', 'Nana Sahib', 'Khan Bahadur'], 0,
            'Raja Kunwar Singh of Jagdishpur was the leading figure of the 1857 revolt in Bihar.']),
        L('Champaran Satyagraha and after', 'champaran-satyagraha',
          'Gandhi’s first satyagraha in India and the fostering of Bihar’s mass politics.',
          [
            ['The indigo issue', 'In 1917, Mahatma Gandhi was invited by Raj Kumar Shukla to investigate the plight of indigo ryots in Champaran. Defying a government order to leave, Gandhi collected evidence, and the government appointed the Champaran Agrarian Committee, leading to the Champaran Agrarian Act (1918) that abolished the tinkathia system.'],
            ['Nationalist consolidation', 'The Bihar Provincial Congress Committee was formed in 1908. Leaders such as Dr. Rajendra Prasad, Anugrah Narayan Sinha, Sri Krishna Sinha and Basawan Singh built the Congress organisation in the province.'],
            ['Gaya and beyond', 'Bihar hosted the Indian National Congress session at Gaya in 1922, and later played a major role in the Non-Cooperation, Civil Disobedience and Quit India movements, including the 1942 uprising in Bihar’s districts.']
          ],
          ['1917', 'Year of the Champaran Satyagraha.'],
          ['Who invited Mahatma Gandhi to Champaran in 1917?', ['Dr. Rajendra Prasad', 'Raj Kumar Shukla', 'Anugrah Narayan Sinha', 'Jay Prakash Narayan'], 1,
            'Raj Kumar Shukla, an indigo ryot and Congress worker from Champaran, persuaded Gandhi to visit the district.']),
        L('JP, the Bihar Movement and the Emergency', 'bihar-movement-jp',
          'Jay Prakash Narayan, student movements and the constitutional crisis of 1975–77.',
          [
            ['Jay Prakash Narayan', 'Born in Sitamarhi, Bihar, "JP" participated in the Quit India Movement, escaped from Hazaribagh jail and later led the socialist movement. He advocated Sarvodaya and non-violent mass action.'],
            ['Bihar Movement (1974)', 'Students in Patna launched a movement against price rise, corruption and unemployment; JP adopted it as a "total revolution" (sampurna kranti). The movement spread across India and demands included recalling the assembly and reversing the actions of the then state government.'],
            ['The Emergency', 'A National Emergency was proclaimed on 25 June 1975. JP was arrested and became a symbol of the opposition; the Emergency ended in March 1977, followed by the first non-Congress central government.']
          ],
          ['25 June 1975', 'Date of the proclamation of the National Emergency.'],
          ['Jay Prakash Narayan was born in which Bihar district?', ['Patna', 'Sitamarhi', 'Muzaffarpur', 'Bhagalpur'], 1,
            'Jay Prakash Narayan was born at Sitamarhi on 11 October 1902.'])
      ],
      quizzes: [
        { title: 'Bihar & the Freedom Struggle · Practice', description: 'Kunwar Singh, Champaran, Rajendra Prasad and JP.', stage: 'Prelims', difficulty: 'Moderate', questions: [
          Q('BIHAR SPECIAL', 'Champaran Satyagraha was launched by Mahatma Gandhi in:', ['1917', '1920', '1930', '1942'], 0, 'Gandhi began his Champaran inquiry in April 1917, his first satyagraha in India.'),
          Q('BIHAR SPECIAL', 'The Champaran Agrarian Act was passed in:', ['1917', '1918', '1922', '1934'], 1, 'The Champaran Agrarian Act of 1918 abolished the oppressive tinkathia system.'),
          Q('BIHAR SPECIAL', 'Who is known as the "Father of the Nation of Bihar" or "Bihar Kesari" for leading the 1857 revolt in Bihar?', ['Raja Kunwar Singh', 'Dr. Rajendra Prasad', 'Jay Prakash Narayan', 'Anugrah Narayan Sinha'], 0, 'Raja Kunwar Singh of Jagdishpur is celebrated as Bihar Kesari for his 1857 resistance.'),
          Q('BIHAR SPECIAL', 'Dr. Rajendra Prasad, India’s first President, was born in which Bihar district?', ['Saran', 'Munger', 'Darbhanga', 'Gaya'], 0, 'Dr. Rajendra Prasad was born in Ziradei, Saran district, in 1884.')
        ]}
      ]
    }
  ]
};

export const ancientMedieval = {
  name: 'Ancient & Medieval India',
  slug: 'ancient-medieval-history',
  code: 'GS-1',
  description: 'Indus Valley, Vedic and classical India, Bhakti–Sufi traditions, Sultanate and Mughal polity.',
  stage: 'Prelims & Mains',
  topics: [
    {
      title: 'Prehistory, Indus Valley & Vedic Age',
      description: 'Urban beginnings, Harappan civilisation, Vedic literature and the Mahajanapadas.',
      lessons: [
        L('The Indus Valley Civilisation', 'indus-valley-civilisation',
          'Planned cities, trade and the enigma of the Harappan decline.',
          [
            ['Extent and sites', 'The Harappan or Indus Valley Civilisation (c. 2600–1900 BCE) was a Bronze Age urban culture spread over present-day Pakistan and north-west India. Major sites include Harappa, Mohenjo-daro, Dholavira, Kalibangan, Lothal and Rakhigarhi in Haryana.'],
            ['Urban planning', 'Cities were laid out on a grid with baked-brick houses, covered drains, wells and a citadel. The Great Bath at Mohenjo-daro and the dockyard at Lothal demonstrate sophisticated civic engineering and maritime trade.'],
            ['Economy and script', 'Standardised weights and measures, seals, beads and copper tools point to organised trade with Mesopotamia. The undeciphered Indus script remains one of the great puzzles of archaeology.']
          ],
          ['Mohenjo-daro', 'Site famous for the Great Bath and a well-planned citadel.'],
          ['Which Harappan site is known for its dockyard?', ['Kalibangan', 'Lothal', 'Dholavira', 'Banawali'], 1,
            'Lothal in Gujarat had a brick-lined tidal dockyard, indicating maritime trade.']),
        L('Vedic literature and the Varna order', 'vedic-literature',
          'The four Vedas, Upanishads and the social world of the Vedic period.',
          [
            ['The Vedic corpus', 'The Rigveda, Samaveda, Yajurveda and Atharvaveda form the four Vedas. Each includes Samhitas (hymns), Brahmanas (ritual texts), Aranyakas and Upanishads (philosophical speculations on atman and brahman).'],
            ['Early Vedic society', 'The Early Vedic period (c. 1500–1000 BCE) centred on the Punjab and Saraswati region, with pastoralism, cattle wealth and a relatively flexible social order. Later Vedic society saw the rise of agriculture, iron use and a more rigid varna system.'],
            ['Intellectual legacy', 'The Upanishads developed ideas of karma, samsara and moksha that shaped Indian philosophy, while the epics — the Ramayana and Mahabharata — became foundational cultural texts.']
          ],
          ['Rigveda', 'The oldest of the four Vedas.'],
          ['Which text is NOT a Veda?', ['Atharvaveda', 'Yajurveda', 'Upanishad', 'Samaveda'], 2,
            'Upanishads are philosophical texts appended to the Vedas, not one of the four Veda Samhitas.']),
        L('Mahajanapadas, Magadha and the Mauryas', 'mahajanapadas-and-mauryas',
          'Sixteen great realms, the rise of Magadha and Ashoka’s empire.',
          [
            ['Sixteen Mahajanapadas', 'By the 6th century BCE, sixteen major states emerged, including Magadha, Kosala, Vajji, Kuru, Panchala and Gandhara. Trade, coinage and urbanisation grew, and new heterodox traditions — Buddhism and Jainism — challenged Vedic ritualism.'],
            ['Rise of Magadha', 'Magadha’s fertile Gangetic plains, iron ore deposits and strategic location enabled the Haryanka (Bimbisara, Ajatashatru), Shishunaga and Nanda dynasties to build a dominant empire. Pataliputra became its capital.'],
            ['The Mauryan Empire', 'Chandragupta Maurya founded the empire c. 322 BCE with Chanakya’s guidance. Ashoka (c. 268–232 BCE) extended it across the subcontinent, propagated dhamma after the Kalinga war, and issued edicts inscribed on pillars and rocks. The Mauryas declined after 185 BCE.']
          ],
          ['322 BCE', 'Approximate founding year of the Mauryan Empire.'],
          ['Who founded the Mauryan Empire?', ['Ashoka', 'Chandragupta Maurya', 'Bindusara', 'Bimbisara'], 1,
            'Chandragupta Maurya established the Mauryan Empire around 322 BCE.'])
      ],
      quizzes: []
    },
    {
      title: 'Classical & Medieval India',
      description: 'Post-Mauryan dynasties, Gupta polity, Delhi Sultanate, Mughals and Bhakti–Sufi currents.',
      lessons: [
        L('The Gupta age and post-Gupta India', 'gupta-age',
          'Golden age of arts, science and administration in northern India.',
          [
            ['Gupta polity', 'Chandragupta I (c. 319 CE) founded the Gupta dynasty; Samudragupta and Chandragupta II (Vikramaditya) expanded it. The empire used a decentralised administrative model with provinces (bhuktis) and districts (vishayas), and land grants to officials and religious institutions.'],
            ['Science and culture', 'Aryabhata (499 CE) wrote the Aryabhatiya, Varahamihira worked on astronomy, and Kalidasa composed Abhijnanashakuntalam. The Gupta period saw the flowering of Sanskrit literature, temple architecture and bronze sculpture.'],
            ['After the Guptas', 'The Pushyamitras, Hunas and later regional dynasties such as the Maukharis and Palas of Bengal and Bihar shaped the post-Gupta political landscape. Harsha of Kannauj (7th century) ruled a large part of north India.']
          ],
          ['Aryabhata', 'Author of the Aryabhatiya (499 CE).'],
          ['Who wrote the Sanskrit play "Abhijnanashakuntalam"?', ['Kalidasa', 'Bhasa', 'Sudraka', 'Bana'], 0,
            'Kalidasa authored Abhijnanashakuntalam, a celebrated work of Classical Sanskrit drama.']),
        L('Pala dynasty and the Nalanda tradition', 'pala-dynasty-nalanda',
          'Buddhist learning, art and maritime links in Bihar and Bengal.',
          [
            ['The Palas', 'Gopala founded the Pala dynasty in Bengal and Bihar around 750 CE; Dharmapala and Devapala expanded it over much of northern India. The Palas were patrons of Buddhism and maintained close cultural ties with Tibet and South-East Asia.'],
            ['Nalanda and Vikramashila', 'Nalanda in Bihar, founded in the 5th century CE under the Guptas and patronised by the Palas, was a great centre of Buddhist learning where Yuan Chwang (Hsuan Tsang) studied in the 7th century. Vikramashila, founded by Dharmapala, was another major monastic university.'],
            ['Art and decline', 'Pala art produced distinctive bronze sculptures and illustrated manuscripts. The dynasty declined under the Sena rulers and later Turkish invasions in the 12th century.']
          ],
          ['Nalanda', 'Ancient centre of Buddhist learning in Bihar.'],
          ['Which Pala ruler founded Vikramashila?', ['Gopala', 'Dharmapala', 'Devapala', 'Mahipala'], 1,
            'Dharmapala founded the Vikramashila mahavihara in Bihar in the late 8th century.']),
        L('Delhi Sultanate: polity and society', 'delhi-sultanate',
          'Five dynasties, administrative reforms and the Indo-Islamic synthesis.',
          [
            ['Dynasties', 'The Delhi Sultanate (1206–1526) comprised the Mamluk (Slave), Khalji, Tughlaq, Sayyid and Lodi dynasties. Qutb ud-Din Aibak began the Slave dynasty, while Alauddin Khalji and Muhammad bin Tughlaq attempted far-reaching administrative and fiscal reforms.'],
            ['Administration', 'The sultans maintained a centralised army (iqta assignments), the diwan-i-wizarat for revenue and the diwan-i-insha for correspondence. Iltutmish institutionalised the iqta system and the Turkish slave-nobility.'],
            ['Cultural synthesis', 'Sufi orders (Chishti, Suhrawardi) and Bhakti saints fostered devotional synthesis. Amir Khusrau enriched Hindustani music and literature, and Indo-Islamic architecture emerged through structures like the Qutb Minar.']
          ],
          ['1206', 'Year the Delhi Sultanate began under Qutb ud-Din Aibak.'],
          ['Who introduced the iqta system as an organised administrative institution in the Delhi Sultanate?', ['Alauddin Khalji', 'Iltutmish', 'Muhammad bin Tughlaq', 'Ibrahim Lodi'], 1,
            'Iltutmish organised the iqta system and strengthened the central administration of the Sultanate.']),
        L('The Mughal Empire: administration and culture', 'mughal-empire',
          'Akbar’s reforms, mansabdari, jagirdari and the flowering of Mughal art.',
          [
            ['Founding and consolidation', 'Babur defeated Ibrahim Lodi at the First Battle of Panipat (1526). After Humayun’s exile and restoration, Akbar (1556–1605) consolidated the empire through conquest, conciliation and the sulh-i-kul policy of universal peace.'],
            ['Administrative system', 'Akbar reorganised the mansabdari system (military-civil rank), the jagirdari land-revenue assignment, and the zabti system of cash revenue assessment introduced by Todar Mal. The Mughal administration was centralised yet accommodated local elites.'],
            ['Art and architecture', 'Mughal painting synthesised Persian and Indian styles; monumental architecture include Humayun’s Tomb, Fatehpur Sikri, the Taj Mahal and the Red Fort. The dynasty’s later rulers faced succession wars, regional assertions and the rise of the Marathas.']
          ],
          ['1556', 'Year Akbar ascended the Mughal throne.'],
          ['Who introduced the zabti (cash revenue) system in the Mughal Empire?', ['Birbal', 'Todar Mal', 'Abul Fazl', 'Raja Mann Singh'], 1,
            'Todar Mal, Akbar’s revenue minister, systematised the zabti or cash land-revenue assessment.']),
        L('Bhakti and Sufi movements', 'bhakti-and-sufi',
          'Devotional currents that reshaped Indian society and literature.',
          [
            ['Bhakti traditions', 'Bhakti saints taught devotion to a personal deity beyond caste and ritual, composing in vernacular languages. In North India, Ramananda, Kabir, Nanak, Mirabai, Tulsidas and Surdas challenged social hierarchies; in South India, the Alvars and Nayanars preceded them.'],
            ['Sufi orders', 'Sufi mystics emphasised love, service and the unity of being. The Chishti order in India, associated with Moinuddin Chishti of Ajmer, Nizamuddin Auliya and Nasiruddin Chirag-i-Delhi, became deeply rooted in popular culture.'],
            ['Bihar and east India', 'The Baul tradition of Bengal and Bihar, Chaitanya Mahaprabhu’s Vaishnavism in Bengal and Odisha, and the Mathili devotional poetry of Vidyapati illustrate the region’s rich syncretic heritage.']
          ],
          ['Kabir', 'Bhakti poet who critiqued caste and communal divisions.'],
          ['Which Sufi order became most influential in medieval North India under Moinuddin Chishti?', ['Suhrawardi', 'Chishti', 'Naqshbandi', 'Qadiri'], 1,
            'The Chishti order, established in India by Khwaja Moinuddin Chishti of Ajmer, gained wide popular followings.']
        )
      ],
      quizzes: [
        { title: 'Ancient & Medieval India · Practice', description: 'Indus Valley, Mauryas, Palas, Sultanate and Mughals.', stage: 'Prelims', difficulty: 'Moderate', questions: [
          Q('ANCIENT & MEDIEVAL', 'The Great Bath has been discovered at:', ['Harappa', 'Mohenjo-daro', 'Lothal', 'Kalibangan'], 1, 'The Great Bath is a landmark structure of Mohenjo-daro.'),
          Q('ANCIENT & MEDIEVAL', 'Chandragupta Maurya founded the Mauryan Empire around:', ['322 BCE', '550 BCE', '319 CE', '1206 CE'], 0, 'Chandragupta Maurya founded the empire c. 322 BCE with Chanakya’s guidance.'),
          Q('ANCIENT & MEDIEVAL', 'Nalanda was a renowned centre of learning located in:', ['Bengal', 'Bihar', 'Odisha', 'Uttar Pradesh'], 1, 'Nalanda is in Nalanda district, Bihar.'),
          Q('ANCIENT & MEDIEVAL', 'The first Battle of Panipat was fought in:', ['1526', '1556', '1707', '1761'], 0, 'Babur defeated Ibrahim Lodi at Panipat in 1526, founding the Mughal Empire.'),
          Q('ANCIENT & MEDIEVAL', 'The mansabdari system was reorganised by:', ['Babur', 'Akbar', 'Aurangzeb', 'Humayun'], 1, 'Akbar reorganised the mansabdari and jagirdari systems as the backbone of Mughal administration.')
        ]}
      ]
    }
  ]
};

export const biharSpecial = {
  name: 'Bihar Special',
  slug: 'bihar-special',
  code: 'BS',
  description: 'Bihar’s history, polity, economy, culture, literature, heritage and current developments — a high-weight area for BPSC.',
  stage: 'Prelims & Mains',
  topics: [
    {
      title: 'History and Heritage of Bihar',
      description: 'Magadha, Pala and Maithil dynasties, ancient centres of learning and historical monuments.',
      lessons: [
        L('Magadha: Cradle of empires and religions', 'magadha-cradle',
          'From the Haryanka kings to Ashoka and the spread of Buddhism and Jainism.',
          [
            ['The Magadhan rise', 'Magadha, with Pataliputra (modern Patna) as its capital, was the political heart of ancient India. Bimbisara and Ajatashatru of the Haryanka dynasty, followed by the Shishunagas and Nandas, built a powerful state controlling the fertile Gangetic plain.'],
            ['Religious revolutions', 'Mahavira, the 24th Tirthankara of Jainism, was born in Bihar and attained nirvana at Pawapuri. Gautama Buddha attained enlightenment at Bodh Gaya and gave his first sermon at Sarnath; the 8th century CE saw the rise of Vajrayana Buddhism in Bihar.'],
            ['Enduring sites', 'Bodh Gaya’s Mahabodhi Temple, Nalanda, Vikramashila, Rajgir, Vaishali and Pawapuri make Bihar one of the richest archaeological and spiritual landscapes in India.']
          ],
          ['Bodh Gaya', 'Place where Gautama Buddha attained enlightenment.'],
          ['Where did Gautama Buddha attain enlightenment?', ['Sarnath', 'Bodh Gaya', 'Lumbini', 'Kushinagar'], 1,
            'Buddha attained enlightenment under the Bodhi tree at Bodh Gaya in Bihar.']),
        L('Medieval Bihar: Palas, Senas and Maithils', 'medieval-bihar',
          'Dynasties of Bihar and their cultural contributions.',
          [
            ['Pala rule', 'The Palas (8th–12th centuries) ruled Bengal and Bihar, patronising Buddhism and the great monastic universities of Nalanda, Vikramashila and Somapura. Dharmapala and Devapala were their most prominent rulers.'],
            ['Sena and later powers', 'The Senas succeeded the Palas in parts of Bihar and Bengal, followed by Turkish, Tughlaq and Jaunpur influence. In Mithila, the Oiniwar and later Maithil Brahman dynasties, and in western Bihar the Cheros and Rajput houses, shaped regional politics.'],
            ['Maithil scholarship', 'Mithila became a celebrated centre of Nyaya and Mimamsa philosophy; Vidyapati (14th–15th century) composed devotional love lyrics in Maithili that influenced Bengali and Assamese literature.']
          ],
          ['Vidyapati', 'Great Maithili poet-philosopher of medieval Bihar.'],
          ['Which dynasty founded Vikramashila and patronised Nalanda?', ['Maurya', 'Gupta', 'Pala', 'Sena'], 2,
            'The Pala rulers, especially Dharmapala, patronised Buddhist learning centres in Bihar.']),
        L('Bihar under the Mughals and the East India Company', 'bihar-mughal-colonial',
          'Subah of Bihar, the diwani and the making of modern Bihar.',
          [
            ['Mughal Bihar', 'Akbar made Bihar a separate subah in 1576 with Patna as its headquarters; it was divided into sarkars and parganas and became an important centre of revenue and trade.'],
            ['Company rule', 'After the Battle of Buxar (1764) and the Treaty of Allahabad (1765), the East India Company acquired the diwani of Bengal, Bihar and Orissa. Bihar suffered from famines, notably the great famine of 1770, and peasant unrest.'],
            ['Provincial identity', 'Bihar was separated from Bengal in 1912 as a province with Patna as its capital, and became a full-fledged state of independent India on 15 August 1947.']
          ],
          ['1912', 'Year Bihar was constituted as a separate province.'],
          ['Bihar was separated from Bengal to form a distinct province in:', ['1858', '1905', '1912', '1947'], 2,
            'Bihar and Orissa were separated from Bengal in 1912; Patna became the capital.'])
      ],
      quizzes: []
    },
    {
      title: 'Polity, Administration & Economy of Bihar',
      description: 'State institutions, geography, agriculture, industries and development indicators.',
      lessons: [
        L('Bihar’s polity and administration', 'bihar-polity-administration',
          'Constitutional offices, legislature, districts and local bodies.',
          [
            ['State framework', 'Bihar has a Governor as constitutional head, a Chief Minister leading the Council of Ministers, and a bicameral legislature — the Bihar Vidhan Sabha (243 seats) and the Bihar Vidhan Parishad (75 seats). Patna is the capital.'],
            ['Administrative structure', 'The state is divided into divisions and districts (38 districts, including the newly created ones), headed by District Magistrates and Superintendents of Police, with subdivisions and blocks below. The Bihar Public Service Commission handles state recruitment.'],
            ['Local self-government', 'Bihar has a three-tier Panchayati Raj system and urban local bodies. The state reserves 50% of seats for women and provides reservation for Extremely Backward Classes, Backward Classes, SCs and STs in local bodies and legislative constituencies.']
          ],
          ['243', 'Number of seats in the Bihar Legislative Assembly.'],
          ['How many seats are there in the Bihar Vidhan Sabha?', ['243', '250', '200', '225'], 0,
            'The Bihar Legislative Assembly (Vidhan Sabha) has 243 elected members.']),
        L('Geography, rivers and climate of Bihar', 'bihar-geography',
          'The Gangetic plain, Himalayan foothills, river systems and agro-climatic zones.',
          [
            ['Location and relief', 'Bihar lies between roughly 24°20′N–27°31′N latitude and 83°19′E–88°17′E longitude, bordered by Uttar Pradesh, Jharkhand, West Bengal and Nepal. Most of the state is a fertile alluvial plain, with the Someshwar and Chaukiyadhar hills in the north-west.'],
            ['River systems', 'The Ganga flows west to east across Bihar, joined by the Son, Gandak, Kosi, Kamla Bagmati, Burhi Gandak and Punpun. The Kosi, known as the "Sorrow of Bihar", is notorious for shifting channels and floods.'],
            ['Climate and soils', 'Bihar has a humid subtropical climate with a monsoon-dominated rainfall pattern and three seasons. Alluvial soils cover most of the state, while piedmont soils occur in the north and red-and-yellow soils in the south-west.']
          ],
          ['Kosi', 'River known as the "Sorrow of Bihar".'],
          ['Which river is known as the "Sorrow of Bihar"?', ['Gandak', 'Kosi', 'Son', 'Bagmati'], 1,
            'The Kosi’s frequent floods and shifting course earned it the name "Sorrow of Bihar".']),
        L('Bihar’s economy: agriculture, industry and services', 'bihar-economy',
          'Cropping patterns, irrigation, MSMEs and the state’s development challenges.',
          [
            ['Agriculture', 'Bihar is a leading producer of rice, wheat, maize, pulses, oilseeds, sugarcane and vegetables. It is India’s largest producer of maize and a major producer of pulses and rice. Cropping seasons are Kharif, Rabi and Zaid.'],
            ['Irrigation and power', 'Canal systems such as the Son Canal, Gandak Canal and Kosi Canal, along with tube wells, support irrigation. Bihar has thermal and hydro power potential, and initiatives to expand renewable energy and electricity access.'],
            ['Industry and growth', 'Sugar, cement, steel, fertiliser, leather, jute and food processing form the industrial base, alongside a large MSME and handicraft sector. The state has prioritised road connectivity, education, healthcare and investment promotion to accelerate growth.']
          ],
          ['Maize', 'One of Bihar’s leading crops — the state is India’s top producer.'],
          ['Which crop is Bihar the largest producer of in India?', ['Cotton', 'Maize', 'Tea', 'Coffee'], 1,
            'Bihar is India’s largest maize-producing state, with maize also a key Kharif and Rabi crop.']
        )
      ],
      quizzes: []
    },
    {
      title: 'Culture, Literature & Society of Bihar',
      description: 'Languages, festivals, arts, cuisine and the social fabric of the state.',
      lessons: [
        L('Languages, literature and performing arts', 'bihar-languages-arts',
          'Maithili, Bhojpuri, Magahi, Angika and the folk traditions of Bihar.',
          [
            ['Languages', 'Bihar’s major languages include Hindi (official), Maithili (also in the Eighth Schedule of the Constitution), Bhojpuri, Magahi, Angika, Bajjika and Urdu. Maithili, Bhojpuri and Magahi have rich literary and folk traditions.'],
            ['Literary figures', 'Vidyapati (Maithili), Kabir and Ravidas (devotional verse), Bhikhari Thakur (Bhojpuri folk theatre), Ramdhari Singh Dinkar, Dharamvir Bharati and Gopal Singh "Nepal" are celebrated voices from Bihar.'],
            ['Folk arts', 'Bidesia and Jhumur folk theatre, Madhubani (Mithila) painting, Sujini embroidery, Bhagalpuri silk and bamboo craft reflect the state’s artistic heritage.']
          ],
          ['Maithili', 'Bihar’s classical language included in the Eighth Schedule.'],
          ['Which language from Bihar is included in the Eighth Schedule of the Constitution?', ['Bhojpuri', 'Magahi', 'Maithili', 'Angika'], 2,
            'Maithili was added to the Eighth Schedule by the 92nd Constitutional Amendment in 2003.']),
        L('Festivals, fairs and heritage sites', 'bihar-festivals-heritage',
          'Chhath, Sonepur Mela, Bodh Gaya and the state’s living traditions.',
          [
            ['Chhath Puja', 'Chhath is Bihar’s most revered festival, dedicated to Surya and Chhathi Maiya, celebrated with offerings at riverbanks over four days. It is observed with great devotion across Bihar and the Bhojpuri-speaking world.'],
            ['Fairs and other festivals', 'The Sonepur Mela, held on the confluence of the Ganga and Gandak near Patna, is one of Asia’s largest cattle and commodity fairs. Holi, Diwali, Eid, Durga Puja, Kali Puja and the Madhubani painting tradition add to the cultural calendar.'],
            ['UNESCO and heritage', 'The Mahabodhi Temple Complex at Bodh Gaya and Nalanda Mahavihara are UNESCO World Heritage Sites. Vaishali, Rajgir, Pawapuri, Sasaram (tomb of Sher Shah Suri) and Patna’s Golghar are other landmarks.']
          ],
          ['Chhath Puja', 'Bihar’s iconic festival dedicated to the Sun God.'],
          ['Which UNESCO World Heritage Site in Bihar is associated with Gautama Buddha’s enlightenment?', ['Nalanda Mahavihara', 'Mahabodhi Temple Complex, Bodh Gaya', 'Golghar', 'Vaishali'], 1,
            'The Mahabodhi Temple Complex at Bodh Gaya was inscribed as a UNESCO World Heritage Site in 2002.']),
        L('Social composition and welfare', 'bihar-society-welfare',
          'Caste composition, demography, education and state welfare initiatives.',
          [
            ['Demography and diversity', 'Bihar is one of India’s most populous and young states, with a large rural population and significant SC, ST, EBC and OBC communities. This diversity shapes its politics and public policy.'],
            ['Education and health', 'The state has expanded school enrolment, established universities such as Patna University (one of India’s oldest), and launched schemes for girls’ education, scholarships and primary healthcare.'],
            ['Welfare and schemes', 'Public distribution, agricultural support, housing, sanitation and employment programmes, along with Reserved Category and EBC-focused welfare measures, are central to state policy discussions in BPSC Mains.']
          ],
          ['Patna University', 'Established in 1917, one of India’s oldest universities.'],
          ['Patna University was established in:', ['1883', '1917', '1947', '1952'], 1,
            'Patna University was founded in 1917, making it the seventh oldest university in India.']
        )
      ],
      quizzes: [
        { title: 'Bihar Special · Comprehensive Practice', description: 'History, polity, rivers, crops, culture and heritage of Bihar.', stage: 'Prelims', difficulty: 'Moderate', questions: [
          Q('BIHAR SPECIAL', 'The Mahabodhi Temple Complex is located at:', ['Rajgir', 'Bodh Gaya', 'Vaishali', 'Pawapuri'], 1, 'The Mahabodhi Temple stands at Bodh Gaya, the site of Buddha’s enlightenment.'),
          Q('BIHAR SPECIAL', 'Which river is called the "Sorrow of Bihar"?', ['Son', 'Gandak', 'Kosi', 'Burhi Gandak'], 2, 'The Kosi river’s shifting course and destructive floods earned it this name.'),
          Q('BIHAR SPECIAL', 'Sonepur Mela is held at the confluence of the Ganga and which river?', ['Kosi', 'Gandak', 'Son', 'Punpun'], 1, 'Sonepur lies at the confluence of the Ganga and the Gandak (Narayani).'),
          Q('BIHAR SPECIAL', 'Maithili was included in the Eighth Schedule by which Constitutional Amendment?', ['71st', '81st', '92nd', '97th'], 2, 'The 92nd Amendment Act, 2003 added Maithili, Bodo, Dogri, Santali and Manipuri.'),
          Q('BIHAR SPECIAL', 'How many districts does Bihar currently have?', ['31', '33', '38', '40'], 2, 'Bihar has 38 districts after the creation of new districts such as Arwal, Sheikhpura and Jamui in the 2000s and later reorganisations.'),
          Q('BIHAR SPECIAL', 'Who authored the famous Bhojpuri folk play "Bidesia"?', ['Vidyapati', 'Bhikhari Thakur', 'Ramdhari Singh Dinkar', 'Kabir'], 1, 'Bhikhari Thakur is renowned as the father of Bhojpuri folk theatre for "Bidesia".')
        ]}
      ]
    }
  ]
};

export const polityHistoryLibrary = [polity, modernHistory, ancientMedieval, biharSpecial];
