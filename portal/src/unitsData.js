export const units = [
  {
    id: 'unit-1',
    title: 'Unit 1: Sustainability & Challenges',
    description: 'Definition, dimensions, models of sustainability, MDGs, and global environmental issues.',
    file: '/notes/unit1.md',
    type: 'markdown',
    duration: '9 Hours',
    quiz: [
      {
        questionText: 'Who coined the most widely accepted definition of sustainable development in 1987?',
        options: ['The IPCC', 'The Brundtland Commission', 'The Kyoto Protocol', 'The Club of Rome'],
        correctAnswer: 1,
        explanation: 'The Brundtland Commission formalised the definition in their report "Our Common Future".'
      },
      {
        questionText: 'Which sustainability model is considered more accurate because it places the economy entirely inside human society?',
        options: ['Intersecting Circles', 'The Jevons Paradox', 'Nested Spheres Model', 'Weak Sustainability'],
        correctAnswer: 2,
        explanation: 'The Nested Spheres (Mickey Mouse) model correctly shows the economy as a wholly-owned subsidiary of the environment.'
      },
      {
        questionText: 'Which of the following is NOT one of the three pillars (Triple Bottom Line) of sustainability?',
        options: ['Economic', 'Environmental', 'Social', 'Technological'],
        correctAnswer: 3,
        explanation: 'The three pillars are Environmental (Planet), Social (People), and Economic (Profit). Technology is an enabler, not a core pillar.'
      },
      {
        questionText: 'What does the term "Intergenerational Equity" refer to?',
        options: ['Fairness among current countries', 'Fairness between generations', 'Equality in wealth', 'Equal distribution of resources'],
        correctAnswer: 1,
        explanation: 'Intergenerational equity ensures we leave the planet in a state that allows future generations to meet their needs.'
      },
      {
        questionText: 'What was the main predecessor to the Sustainable Development Goals (SDGs)?',
        options: ['Kyoto Protocol', 'Millennium Development Goals (MDGs)', 'Paris Agreement', 'Agenda 21'],
        correctAnswer: 1,
        explanation: 'The Millennium Development Goals (MDGs) were 8 goals for the year 2015 that preceded the 17 SDGs.'
      }
    ],
    flashcards: [
      { term: 'Brundtland Commission', definition: '1987 UN commission that defined sustainability as meeting present needs without compromising future generations.' },
      { term: 'Triple Bottom Line', definition: 'The three dimensions of sustainability: People, Planet, Profit (Social, Environmental, Economic).' },
      { term: 'Weak Sustainability', definition: 'The belief that human-made capital can perfectly substitute natural capital.' },
      { term: 'Strong Sustainability', definition: 'The belief that natural capital is strictly irreplaceable and environmental boundaries are hard limits.' },
      { term: 'Intergenerational Equity', definition: 'Fairness between generations, leaving the planet in a state that allows future generations to meet their needs.' },
      { term: 'Intragenerational Equity', definition: 'Fairness among the current generation, addressing massive poverty and wealth inequality today.' },
      { term: 'Millennium Development Goals (MDGs)', definition: 'Eight international development goals for the year 2015 that preceded the SDGs.' },
      { term: 'The Precautionary Principle', definition: 'Taking preventative action in the face of uncertainty regarding threats of harm to human health or the environment.' }
    ]
  },
  {
    id: 'unit-2',
    title: 'Unit 2: Environmental Concerns',
    description: 'Climate change, air and water issues, land use, waste management, and human health.',
    file: '/notes/unit2.md',
    type: 'markdown',
    duration: '9 Hours',
    quiz: [
      {
        questionText: 'Which greenhouse gas has a Global Warming Potential (GWP) roughly 28 times greater than CO2?',
        options: ['Nitrous Oxide', 'CFCs', 'Methane', 'Water Vapor'],
        correctAnswer: 2,
        explanation: 'Methane (CH4) has a GWP of roughly 28 over a 100-year period.'
      },
      {
        questionText: 'What is the primary cause of Eutrophication in lakes?',
        options: ['Industrial heavy metals', 'Agricultural runoff (Nitrogen & Phosphorus)', 'Oil spills', 'Acid Rain'],
        correctAnswer: 1,
        explanation: 'Synthetic fertilizers wash into water bodies, causing massive algal blooms.'
      },
      {
        questionText: 'Which thermal treatment method heats waste in the *complete absence* of oxygen?',
        options: ['Incineration', 'Pyrolysis', 'Gasification', 'Landfilling'],
        correctAnswer: 1,
        explanation: 'Pyrolysis occurs in the complete absence of oxygen, producing bio-oil, syngas, and biochar.'
      },
      {
        questionText: 'What are the primary precursors to Photochemical Smog?',
        options: ['SO2 and Water', 'NOx and VOCs', 'CO2 and Methane', 'CFCs and Ozone'],
        correctAnswer: 1,
        explanation: 'Photochemical smog forms when Nitrogen Oxides (NOx) and Volatile Organic Compounds (VOCs) react in the presence of intense sunlight.'
      },
      {
        questionText: 'What is "Leachate"?',
        options: ['Toxic liquid that drains from landfills', 'Airborne ash from incineration', 'Purified water from treatment plants', 'Synthetic gas from pyrolysis'],
        correctAnswer: 0,
        explanation: 'Leachate is a highly toxic liquid that drains from a landfill, threatening underground aquifers.'
      }
    ],
    flashcards: [
      { term: 'Global Warming Potential (GWP)', definition: 'A measure of how much heat a greenhouse gas traps in the atmosphere compared to CO2.' },
      { term: 'Photochemical Smog', definition: 'Secondary pollutant formed when NOx and VOCs react in the presence of intense sunlight.' },
      { term: 'Eutrophication', definition: 'Excessive nutrients in a lake or other body of water, leading to algal blooms and dead zones.' },
      { term: 'Planetary Boundaries', definition: 'Absolute limits to environmental processes (like climate change, biodiversity) that, if crossed, could trigger irreversible environmental changes.' },
      { term: 'Pyrolysis', definition: 'Heating organic waste in the complete absence of oxygen to produce bio-oil, syngas, and biochar.' },
      { term: 'Leachate', definition: 'Highly toxic liquid that drains or leaches from a landfill, threatening underground aquifers.' },
      { term: 'Gasification', definition: 'Heating waste with limited oxygen to produce a synthetic gas (syngas) for cleaner electricity.' },
      { term: 'Dioxins', definition: 'Highly toxic environmental pollutants generated as a byproduct of waste incineration.' }
    ]
  },
  {
    id: 'unit-3',
    title: 'Unit 3: Context & Principles',
    description: 'Global, regional & national context, materials, energy consumption.',
    file: '/notes/unit3.md',
    rawFile: '/notes/unit3-raw.md',
    type: 'markdown',
    duration: '9 Hours',
    quiz: [
      {
        questionText: 'What does LCA stand for in sustainability?',
        options: ['Low Carbon Agriculture', 'Life Cycle Assessment', 'Linear Consumption Analysis', 'Lead Containment Act'],
        correctAnswer: 1,
        explanation: 'Life Cycle Assessment evaluates the environmental impacts of a product from cradle to grave.'
      },
      {
        questionText: 'Which ISO standard provides a framework for Environmental Management Systems (EMS)?',
        options: ['ISO 9001', 'ISO 50001', 'ISO 14001', 'ISO 45001'],
        correctAnswer: 2,
        explanation: 'ISO 14001 is the international standard for EMS.'
      },
      {
        questionText: 'The core mass balance equation of Material Flow Analysis (MFA) states that Input + Generation equals:',
        options: ['Output + Accumulation', 'Output + Consumption', 'Output + Accumulation (Stock) + Consumption', 'Output only'],
        correctAnswer: 2,
        explanation: 'MFA is based strictly on the law of conservation of mass: Input + Gen = Output + Accumulation + Consumption.'
      },
      {
        questionText: 'Which methodology focuses on minimizing waste without sacrificing productivity in manufacturing?',
        options: ['ESG', 'LCA', 'Lean / 6S', 'Carbon Footprinting'],
        correctAnswer: 2,
        explanation: 'Lean manufacturing and the 6S organizational methodology minimize waste while maintaining productivity.'
      },
      {
        questionText: 'What does EPD stand for?',
        options: ['Energy Performance Directive', 'Environmental Product Declaration', 'Ecological Production Data', 'Economic Profit Distribution'],
        correctAnswer: 1,
        explanation: 'An EPD is a verified and registered document that communicates transparent data about a product\'s life-cycle environmental impact.'
      }
    ],
    flashcards: [
      { term: 'Life Cycle Assessment (LCA)', definition: 'Scientific tool to assess environmental impacts of a product from cradle to grave.' },
      { term: 'Carbon Handprint', definition: 'The positive environmental impact an entity creates by helping others reduce their emissions.' },
      { term: 'EPD', definition: 'Environmental Product Declaration: a verified document that communicates the environmental performance of a product.' },
      { term: 'MFA', definition: 'Material Flow Analysis: quantitative tracking of materials and energy through a defined system based on mass conservation.' },
      { term: 'Lean / 6S', definition: 'An organizational methodology to minimize waste without sacrificing productivity, critical for factory sustainability.' },
      { term: 'ISO 50001', definition: 'The international standard for Energy Management Systems.' },
      { term: 'SimaPro / GaBi', definition: 'Specialized software tools containing vast databases of global material emission factors used to conduct LCAs.' },
      { term: 'Cradle-to-Grave', definition: 'An assessment that considers impacts at each stage of a product\'s life-cycle, from raw material extraction to disposal.' }
    ]
  },
  {
    id: 'unit-4',
    title: 'Unit 4: Cross - Discipline Considerations',
    description: 'Sanitation, ethical issues, emissions, poverty links, and sustainability traps.',
    file: '/notes/unit4.md',
    rawFile: '/notes/unit4-raw.md',
    type: 'markdown',
    duration: '9 Hours',
    quiz: [
      {
        questionText: 'What is the "Jevons Paradox"?',
        options: ['Efficiency increases lead to consumption decreases', 'Efficiency increases lead to consumption increases', 'Population growth equals resource depletion', 'Emissions are tied only to GDP'],
        correctAnswer: 1,
        explanation: 'The Jevons Paradox shows that as efficiency lowers the cost of using a resource, demand rises, increasing overall consumption.'
      },
      {
        questionText: 'What is a Poverty Trap in the context of climate change?',
        options: ['Lack of ACs in poor nations', 'A mechanism where climate shocks destroy assets, forcing negative coping strategies that trap families in poverty', 'When poor countries emit more carbon', 'High taxes on fossil fuels'],
        correctAnswer: 1,
        explanation: 'Climate shocks destroy subsistence assets, forcing poor populations to sell tools or pull kids from school, trapping them.'
      },
      {
        questionText: 'What is a "Sustainability Trap"?',
        options: ['A failed policy that causes severe unintended harm while trying to solve an environmental issue', 'A greenwashing technique by corporations', 'A method to capture carbon', 'A tax on carbon emissions'],
        correctAnswer: 0,
        explanation: 'A sustainability trap occurs when a policy meant to improve sustainability drastically fails or causes severe ethical/social harm.'
      },
      {
        questionText: 'Why do single-use plastics often cause severe issues in developing nations?',
        options: ['Lack of consumer demand', 'Lack of corresponding municipal waste treatment infrastructure', 'Plastics melt faster in tropical climates', 'Developing nations produce more plastic'],
        correctAnswer: 1,
        explanation: 'Multinational corporations introduced plastic sachets without providing the recycling infrastructure to handle the resulting waste.'
      },
      {
        questionText: 'What is a "Negative Coping Strategy" in the context of climate shocks?',
        options: ['Emigrating to a new country', 'Selling essential tools or pulling kids from school to survive short-term', 'Investing in drought-resistant seeds', 'Buying crop insurance'],
        correctAnswer: 1,
        explanation: 'It involves desperate actions that sacrifice long-term survival and productivity for short-term relief.'
      }
    ],
    flashcards: [
      { term: 'Jevons Paradox', definition: 'Increased efficiency lowers cost, leading to increased demand and overall higher resource consumption.' },
      { term: 'Poverty Trap', definition: 'A mechanism where climate shocks force impoverished individuals to sell productive assets, permanently trapping them in poverty.' },
      { term: 'Sustainability Trap', definition: 'A policy intended to solve an environmental issue that fails long-term, causing severe unintended harm (e.g., forced sterilization).' },
      { term: 'Negative Coping Strategy', definition: 'Actions taken out of desperation (like selling farm tools or stopping education) that sacrifice long-term survival for short-term relief.' },
      { term: 'Sanitation Crisis', definition: 'The lack of safely managed sanitation facilities, leading to severe public health crises and water pollution in developing areas.' },
      { term: 'Planned Obsolescence', definition: 'A policy of producing consumer goods that rapidly become obsolete and require replacing, driving massive E-waste.' },
      { term: 'Material Change without Treatment', definition: 'The introduction of modern materials (like plastic sachets) into regions without the waste management infrastructure to handle them.' },
      { term: 'Population Control Policies', definition: 'Historically failed and unethical "sustainability traps" (e.g., forced sterilization) that violate human rights.' }
    ]
  },
  {
    id: 'unit-5',
    title: 'Unit 5: Socioeconomic Systems',
    description: 'Corporate responsibility, ESG, global policies, and career paths.',
    file: '/notes/unit5.md',
    rawFile: '/notes/unit5-raw.md',
    type: 'markdown',
    duration: '9 Hours',
    quiz: [
      {
        questionText: 'Which Scope of emissions covers indirect emissions from a company\'s supply chain (e.g., raw materials, transportation)?',
        options: ['Scope 1', 'Scope 2', 'Scope 3', 'Scope 4'],
        correctAnswer: 2,
        explanation: 'Scope 3 covers the massive indirect emissions in the value/supply chain.'
      },
      {
        questionText: 'What does ESG stand for?',
        options: ['Energy, Sustainability, Growth', 'Environmental, Social, and Governance', 'Economic, Social, and Green', 'Ecology, Systems, and Government'],
        correctAnswer: 1,
        explanation: 'ESG is the framework used by investors to measure corporate responsibility.'
      },
      {
        questionText: 'What is the primary focus of "Materiality Assessment" in corporate sustainability?',
        options: ['Counting the physical weight of materials used', 'Identifying which ESG issues are most relevant to a specific company\'s industry', 'Assessing the cost of raw materials', 'Marketing green products to consumers'],
        correctAnswer: 1,
        explanation: 'Materiality Assessment helps a company focus its sustainability efforts on the environmental and social issues most impactful to its specific sector.'
      },
      {
        questionText: 'How does the US approach to sustainability policy generally differ from the EU?',
        options: ['The US relies on strict regulatory mandates while the EU uses tax incentives', 'The US relies heavily on market-based tax incentives (like the IRA) while the EU uses strict regulatory mandates', 'There is no difference', 'The US does not have sustainability policies'],
        correctAnswer: 1,
        explanation: 'The US heavily utilizes the "carrot" approach (tax incentives and subsidies), while the EU primarily utilizes the "stick" approach (strict regulatory mandates).'
      },
      {
        questionText: 'What is "Greenwashing"?',
        options: ['Using environmentally friendly soap', 'Misleadingly claiming or exaggerating environmental efforts to appear sustainable', 'A verified green certification', 'Cleaning up oil spills'],
        correctAnswer: 1,
        explanation: 'Greenwashing is a deceptive marketing practice where a company exaggerates its environmental credentials.'
      }
    ],
    flashcards: [
      { term: 'ESG', definition: 'Environmental, Social, and Governance - the framework for measuring corporate sustainability and ethical impact.' },
      { term: 'Scope 1 Emissions', definition: 'Direct greenhouse gas emissions from owned or controlled sources.' },
      { term: 'Scope 3 Emissions', definition: 'Indirect emissions that occur in the value chain (supply chain, product use).' },
      { term: 'Greenwashing', definition: 'When a company misleadingly claims or exaggerates their environmental efforts to appear sustainable.' },
      { term: 'Materiality Assessment', definition: 'The process of identifying which specific environmental and social issues are most relevant to a company\'s specific industry.' },
      { term: 'Inflation Reduction Act (IRA)', definition: 'A massive US policy approach providing market-based tax incentives and subsidies for green energy transition.' },
      { term: 'Scope 2 Emissions', definition: 'Indirect emissions from the generation of purchased electricity, steam, heating, and cooling consumed by the company.' },
      { term: 'Breaking Silos', definition: 'Ensuring cross-departmental collaboration and open access to data within a corporation to achieve sustainability goals.' }
    ]
  },
  {
    id: 'context-comprehensive',
    title: 'Context: Global, Regional & National',
    description: 'A comprehensive look at sustainability in different geographical contexts.',
    file: '/pdfs/sustainability-in-global-regional-and-national-context-a-comprehensive.pdf',
    duration: '45 mins'
  },
  {
    id: 'previous-year-qa',
    title: 'Previous Year Q&A (Original PDF)',
    description: 'CE0404T Previous year questions and answers.',
    file: '/pdfs/ce0404t-principles-of-sustainable-development-previous-year-qa.pdf',
    duration: '60 mins'
  },
  {
    id: 'qa-answers-solved',
    title: 'Previous Year Q&A (Solved)',
    description: 'Detailed, comprehensive answers to the Previous Year Question Paper.',
    file: '/notes/qa-answers.md',
    type: 'markdown',
    duration: '30 mins'
  },
  {
    id: 'unit-3-original-pdf',
    title: 'Unit 3 (Original PDF)',
    description: 'Original PDF study notes for Unit 3.',
    file: '/pdfs/unit-3-principles-of-sustainable-development-comprehensive-study-notes.pdf',
    duration: 'Reference'
  },
  {
    id: 'unit-4-original-pdf',
    title: 'Unit 4 (Original PDF)',
    description: 'Original PDF study notes for Unit 4.',
    file: '/pdfs/unit-4-exam-notes-on-sustainable-development-principles.pdf',
    duration: 'Reference'
  },
  {
    id: 'unit-5-original-pdf',
    title: 'Unit 5 (Original PDF)',
    description: 'Original PDF study notes for Unit 5.',
    file: '/pdfs/unit-5-sustainable-socioeconomic-systems-overview-and-strategies.pdf',
    duration: 'Reference'
  }
];
