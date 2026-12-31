/* CiteSmart Educational Data & Presets */

window.CITESMART_DATA = {
  tips: [
    {
      category: "Myth Buster",
      title: "Credit does NOT equal permission",
      body: "Writing 'Image via Google' or tagging the creator shows courtesy, but it doesn’t legally grant permission to use copyrighted material without a license or valid fair use basis."
    },
    {
      category: "Fair Use",
      title: "There is no universal '30-second' or '10%' rule",
      body: "Fair use depends on all four factors together—purpose, nature, amount, and market effect. Even a tiny clip can infringe if it takes the 'heart' of a creative work and harms its market."
    },
    {
      category: "Open Licensing",
      title: "Remember TASL for Creative Commons",
      body: "When reusing CC-licensed content, include Title, Author, Source link, and License name (e.g., CC BY 4.0) so others know where the work came from and how they can reuse it."
    },
    {
      category: "Academic Integrity",
      title: "Copyright vs. Plagiarism",
      body: "Plagiarism is claiming someone else’s ideas or words as your own (an ethical violation). Copyright infringement is copying protected expression without legal permission."
    },
    {
      category: "Digital Assets",
      title: "Publicly visible ≠ Public Domain",
      body: "Just because a photo, chart, or song is free to view online does not mean it is free to copy, modify, or redistribute. Always check for an explicit license or Public Domain mark."
    },
    {
      category: "AI Literacy",
      title: "Disclose AI assistance clearly",
      body: "When using AI tools to draft, summarize, or generate images, check your institution’s policy and cite the tool name, model version, date, and prompt context."
    }
  ],

  presets: {
    "student-deck": {
      title: "History class slide deck with 1 chart",
      license: "arr",
      purpose: "2",
      nature: "2",
      amount: "2",
      market: "2"
    },
    "youtube-clip": {
      title: "Monetized YouTube review using full song chorus",
      license: "arr",
      purpose: "0",
      nature: "0",
      amount: "0",
      market: "0"
    },
    "blog-photo": {
      title: "Reposting a breaking news photo on a personal blog",
      license: "unknown",
      purpose: "1",
      nature: "1",
      amount: "0",
      market: "1"
    },
    "cc-remix": {
      title: "Remixing an open-licensed poster for a campus club",
      license: "cc-by-sa",
      purpose: "2",
      nature: "1",
      amount: "1",
      market: "2"
    }
  },

  quizQuestions: [
    {
      category: "Copyright Basics",
      question: "A photo has no © symbol and no license listed on a website. What is its copyright status?",
      options: [
        "It is automatically Public Domain and free to use.",
        "It is still protected by copyright by default in most countries.",
        "It can be used commercially as long as you resize it.",
        "It is fair use for any blog or social media post."
      ],
      answer: 1,
      explanation: "Under modern copyright law (including the Berne Convention), original works are automatically protected the moment they are fixed in tangible form—no © symbol or registration is required."
    },
    {
      category: "Attribution",
      question: "If you repost a copyrighted image on your website and write 'Credit to the owner', is that legal permission?",
      options: [
        "Yes, giving credit always waives copyright.",
        "Yes, as long as you add a link to Google Images.",
        "No—credit helps avoid plagiarism, but does not replace permission or a license.",
        "Only if the image has fewer than 1,000 views."
      ],
      answer: 2,
      explanation: "Attribution prevents plagiarism and shows good faith, but it is NOT a substitute for getting permission, following a license, or qualifying for a legal exception like fair use."
    },
    {
      category: "Creative Commons",
      question: "What does the 'NC' condition in a CC BY-NC 4.0 license mean?",
      options: [
        "No Copies allowed under any circumstances.",
        "Non-Commercial use only—you cannot use it primarily for monetary gain.",
        "No Credits required when sharing.",
        "New Content must be added before publishing."
      ],
      answer: 1,
      explanation: "NC stands for Non-Commercial. You may share and adapt the work with attribution, but not for commercial advantage or monetary compensation."
    },
    {
      category: "Creative Commons",
      question: "You remix a graphic licensed under CC BY-SA 4.0. How must you license your finished remix?",
      options: [
        "All Rights Reserved so others can’t copy your edits.",
        "Public Domain (CC0) only.",
        "Under the same or a compatible ShareAlike license (CC BY-SA).",
        "No license is needed for remixes."
      ],
      answer: 2,
      explanation: "SA means ShareAlike. Any adaptations or remixes of a CC BY-SA work must be distributed under the same (or compatible) license terms."
    },
    {
      category: "Fair Use",
      question: "Which of the following is NOT one of the four statutory fair use factors?",
      options: [
        "Purpose and character of the use",
        "Whether the creator replied to your email within 48 hours",
        "Amount and substantiality of the portion used",
        "Effect of the use on the potential market for the original"
      ],
      answer: 1,
      explanation: "The four fair use factors are: Purpose & Character, Nature of the Work, Amount & Substantiality, and Market Effect. Silence from a creator never creates permission."
    },
    {
      category: "Myths vs Facts",
      question: "Which statement about the '30-second music rule' is true?",
      options: [
        "Using under 30 seconds of any pop song is always legal.",
        "It is a myth—courts evaluate quality/substantiality and market impact, not a fixed timer.",
        "It applies only to videos uploaded on weekends.",
        "It covers commercial advertisements automatically."
      ],
      answer: 1,
      explanation: "There is no bright-line 30-second (or 10%) rule in copyright law. Copying even a short, recognizable hook can infringe if it harms the market for the original."
    },
    {
      category: "Creative Commons",
      question: "What does 'ND' (NoDerivatives) prohibit you from doing?",
      options: [
        "Sharing the original unedited work with proper credit.",
        "Reading or displaying the work in a browser.",
        "Distributing modified, cropped, translated, or remixed versions of the work.",
        "Linking to the creator’s homepage."
      ],
      answer: 2,
      explanation: "With ND (NoDerivatives), you may copy and redistribute the material verbatim with credit, but you may NOT distribute adaptations or remixes."
    },
    {
      category: "Open Licensing",
      question: "In the TASL attribution framework for Creative Commons, what does each letter stand for?",
      options: [
        "Time, Author, Size, Link",
        "Title, Author, Source, License",
        "Topic, Access, Summary, Location",
        "Text, Audio, Script, Logo"
      ],
      answer: 1,
      explanation: "TASL stands for Title, Author, Source (URL), and License—the gold-standard checklist for attributing openly licensed works."
    },
    {
      category: "Public Domain",
      question: "Which license/dedication allows creators to waive copyright so anyone can use the work freely, even commercially, with no attribution legally required?",
      options: [
        "All Rights Reserved",
        "CC BY-NC-ND 4.0",
        "CC0 1.0 (Public Domain Dedication)",
        "Academic Fair Use Only"
      ],
      answer: 2,
      explanation: "CC0 dedicates a work as closely as legally possible to the Public Domain, allowing reuse for any purpose without permission. Giving credit is still polite practice!"
    },
    {
      category: "Plagiarism & Ethics",
      question: "How is plagiarism different from copyright infringement?",
      options: [
        "They are the exact same legal term.",
        "Plagiarism is failing to credit someone’s ideas/words (ethical/academic); copyright infringement is unauthorized copying of protected expression (legal).",
        "Plagiarism only applies to videos; copyright only applies to books.",
        "Copyright infringement is allowed in college essays."
      ],
      answer: 1,
      explanation: "You can infringe copyright even if you credit the author (if you lacked permission), and you can plagiarize Public Domain work if you pretend you wrote it yourself."
    }
  ],

  guides: [
    {
      id: "google-images",
      tag: "Myth Buster",
      title: "Why 'Google Images' Isn’t a Free Source",
      body: "Search engines index copyrighted content belonging to photographers, publishers, and brands. Use the Usage Rights filter, or source visuals from verified open libraries like Wikimedia Commons, Unsplash, or Pexels—and always keep the license link."
    },
    {
      id: "four-factors",
      tag: "Fair Use",
      title: "Understanding the 4 Factors of Fair Use",
      body: "Courts weigh (1) transformative/educational purpose, (2) factual vs. creative nature, (3) amount used relative to the whole, and (4) market harm. Transformative critique, parody, and classroom analysis lean favorably; commercial reposting leans against."
    },
    {
      id: "credit-permission",
      tag: "Ethics & Law",
      title: "Attribution ≠ Permission",
      body: "Citing a source protects your academic integrity and prevents plagiarism. However, copyright law still requires either permission from the rightsholder, a compatible license (like Creative Commons), or a valid exception such as fair use."
    },
    {
      id: "tasl-guide",
      tag: "How-To",
      title: "Writing Clean TASL Attributions",
      body: "Include four details whenever reusing open-licensed media: Title of the work, Author name, Source link (URL), and License name linked to its deed. Example: 'Sunset Pier' by Alex Rivera, via OpenGallery, licensed under CC BY 4.0."
    },
    {
      id: "public-domain",
      tag: "Open Culture",
      title: "Public Domain & CC0 Explained",
      body: "Works enter the Public Domain when copyright expires, when created by eligible government agencies, or when released under CC0. You can copy, adapt, and remix them freely—though citing them still helps readers verify facts."
    },
    {
      id: "ai-ethics",
      tag: "Emerging Tech",
      title: "AI-Assisted Work & Responsible Citation",
      body: "Always verify AI outputs for factual accuracy and avoid prompting models to copy living artists’ exact protected works. Disclose when AI assisted with brainstorming, drafting, or visuals, and follow your school or publisher’s citation style."
    }
  ],

  examples: [
    {
      category: "Images",
      title: "Using a Photo in a Student Presentation",
      verdict: "Caution — Cite & Verify",
      badgeClass: "badge-warning",
      dont: "Copying a watermarked stock photo or random Google Image result without checking its license or crediting the photographer.",
      do: "Selecting a CC BY or CC0 image (e.g., from Wikimedia Commons) and placing a short TASL credit beneath the slide.",
      why: "Even in classrooms, respecting licenses builds strong habits—and publishing the deck online without permission can violate copyright."
    },
    {
      category: "Music & Video",
      title: "Background Song in a Campus Event Reel",
      verdict: "High Risk if Unlicensed",
      badgeClass: "badge-danger",
      dont: "Adding 25 seconds of a trending chart song because of the '30-second rule' myth.",
      do: "Using royalty-free or CC BY music from a verified library and crediting the artist in the video caption.",
      why: "There is no universal 30-second exception. Automated Content ID systems can mute, block, or flag unauthorized music clips."
    },
    {
      category: "School & Research",
      title: "Quoting a Research Paper in an Essay",
      verdict: "Allowed with Citation",
      badgeClass: "badge-success",
      dont: "Pasting two paragraphs verbatim without quotation marks or changing a few words without naming the author.",
      do: "Using a brief direct quote or accurate paraphrase with an in-text citation and full APA/MLA/Chicago reference.",
      why: "Brief quotation for commentary or analysis is standard scholarly practice and avoids both plagiarism and infringement."
    },
    {
      category: "Social Media",
      title: "Reposting Another Creator's Infographic",
      verdict: "Ask Permission First",
      badgeClass: "badge-danger",
      dont: "Cropping out the creator's watermark and reposting with only 'DM for credit'.",
      do: "Sharing via the platform's built-in repost button or asking written permission before uploading a copy.",
      why: "Removing attribution and uploading someone else's full graphic directly substitutes for the original post."
    },
    {
      category: "Creative Commons",
      title: "Remixing a CC BY-SA Poster for a Club",
      verdict: "Allowed with ShareAlike",
      badgeClass: "badge-success",
      dont: "Editing the poster and slapping 'All Rights Reserved' on your club's new version.",
      do: "Crediting the original designer, noting your changes, and sharing the remix under CC BY-SA.",
      why: "ShareAlike (SA) keeps open works open—every adapted version must carry the same or a compatible license."
    },
    {
      category: "AI & Tech",
      title: "Using AI-Generated Diagrams in a Report",
      verdict: "Disclose Transparently",
      badgeClass: "badge-teal",
      dont: "Submitting AI-created text or visuals as purely your own original research without telling your instructor.",
      do: "Adding a clear note with the AI tool name, date, and how you used it, plus verifying all factual claims.",
      why: "Transparency protects academic integrity and helps readers evaluate the reliability and authorship of your work."
    }
  ],

  resources: [
    {
      type: "Media Library",
      name: "Wikimedia Commons",
      desc: "Millions of freely usable images, sounds, and videos with clear Creative Commons or Public Domain tags.",
      url: "https://commons.wikimedia.org/"
    },
    {
      type: "Search Engine",
      name: "Openverse (CC Search)",
      desc: "Search across 800M+ openly licensed images and audio files filtered by commercial use or modification rights.",
      url: "https://openverse.org/"
    },
    {
      type: "Photography",
      name: "Unsplash",
      desc: "High-resolution photographs free to use under the Unsplash License (attribution is still appreciated!).",
      url: "https://unsplash.com/"
    },
    {
      type: "License Deeds",
      name: "Creative Commons Licenses",
      desc: "Official plain-language summaries and legal deeds for CC BY, NC, SA, ND, and CC0 licenses.",
      url: "https://creativecommons.org/share-your-work/cclicenses/"
    },
    {
      type: "Public Domain",
      name: "Library of Congress Free to Use",
      desc: "Historical photos, maps, and recordings identified as having no known copyright restrictions.",
      url: "https://www.loc.gov/free-to-use/"
    },
    {
      type: "Citation Guide",
      name: "Purdue OWL Citation Style Guide",
      desc: "Trusted reference examples for formatting APA 7th, MLA 9th, and Chicago-style bibliographies.",
      url: "https://owl.purdue.edu/"
    },
    {
      type: "Global IP Agency",
      name: "WIPO (World Intellectual Property Organization)",
      desc: "International copyright treaties, Berne Convention guidance, and student-friendly IP learning guides.",
      url: "https://www.wipo.int/copyright/en/"
    },
    {
      type: "Official Authority",
      name: "Copyright Office of India",
      desc: "Official government resource for the Indian Copyright Act, 1957, rules, FAQs, and registration info.",
      url: "https://copyright.gov.in/"
    },
    {
      type: "Official Authority",
      name: "U.S. Copyright Office",
      desc: "Authoritative circulars, Fair Use Index, and plain-language explanations of copyright basics.",
      url: "https://www.copyright.gov/"
    },
    {
      type: "University Guide",
      name: "Stanford Copyright & Fair Use Center",
      desc: "In-depth academic guides, charts, and case summaries covering fair use and academic permissions.",
      url: "https://fairuse.stanford.edu/"
    },
    {
      type: "Open Courses",
      name: "MIT OpenCourseWare",
      desc: "Thousands of free university courses and lecture notes shared openly under Creative Commons licenses.",
      url: "https://ocw.mit.edu/"
    },
    {
      type: "Public Domain Books",
      name: "Project Gutenberg",
      desc: "Over 70,000 free classic eBooks in the Public Domain for reading, research, and study.",
      url: "https://www.gutenberg.org/"
    }
  ],

  scenarios: [
    {
      id: "campus-poster",
      context: "Campus Event Poster",
      situation: "Your college club downloads a high-resolution photo from a random news website, crops out the small photographer credit at the corner, and prints it on 200 fest posters.",
      answer: "avoid",
      explanation: "Cropping out a credit and reusing a copyrighted news photo without a license violates both economic and moral rights. Use a CC0/CC BY photo or ask the publisher for permission."
    },
    {
      id: "essay-quote",
      context: "Academic Essay",
      situation: "While writing a paper on renewable energy, you quote two short sentences from a journal article inside quotation marks and include an APA in-text citation plus full reference.",
      answer: "safe",
      explanation: "Brief quotation for commentary or academic analysis with proper citation is standard scholarly practice and avoids both plagiarism and infringement."
    },
    {
      id: "cc-nc-merch",
      context: "Student Startup Merch",
      situation: "A student designs college tote bags to sell at a fundraiser using an illustration licensed under CC BY-NC 4.0.",
      answer: "avoid",
      explanation: "The NC (Non-Commercial) condition prohibits selling products or earning commercial revenue from the work without separate permission from the creator."
    },
    {
      id: "wiki-slide",
      context: "Class Slide Deck",
      situation: "You place a CC BY 4.0 diagram from Wikimedia Commons onto your presentation slide and plan to add the author, title, link, and license underneath.",
      answer: "caution",
      explanation: "This is allowed as long as you actually follow the CC BY 4.0 terms—include a complete TASL attribution (Title, Author, Source, License) and note any edits."
    },
    {
      id: "youtube-song",
      context: "Department Promo Video",
      situation: "You add 25 seconds of a trending movie soundtrack behind your college department’s public YouTube promo video, thinking it’s safe because it’s under 30 seconds.",
      answer: "avoid",
      explanation: "There is no universal '30-second rule' in copyright law. Publicly uploading copyrighted music without a sync license can trigger muting, claims, or takedowns."
    }
  ],

  glossary: [
    { term: "Attribution", def: "Crediting the original creator, source, and license when reusing or referencing a work." },
    { term: "Berne Convention", def: "International treaty giving automatic copyright protection across 180+ member countries without registration." },
    { term: "Copyright", def: "Legal protection granted automatically to original creative expression fixed in tangible or digital form." },
    { term: "Creative Commons (CC)", def: "Standardized open licenses that let creators share works publicly under clear permission rules." },
    { term: "Derivative Work", def: "A new creation adapted from an existing work, such as a remix, translation, collage, or edited video." },
    { term: "DMCA", def: "Digital Millennium Copyright Act — law governing online copyright takedown notices and platform safe harbors." },
    { term: "Fair Dealing", def: "Copyright exception (used in India, UK, and others) allowing limited reuse for private study, research, and critique." },
    { term: "Fair Use", def: "US legal doctrine allowing limited reuse without permission, weighed across purpose, nature, amount, and market effect." },
    { term: "Intellectual Property (IP)", def: "Creations of the mind protected by law, including copyright, patents, trademarks, and industrial designs." },
    { term: "License", def: "Official permission granted by a rightsholder specifying how others may copy, share, or modify a work." },
    { term: "Moral Rights", def: "Creator rights to be credited as author (attribution) and to object to harmful distortion of their work (integrity)." },
    { term: "Open Access", def: "Research, textbooks, and articles made freely available online with minimal or no access restrictions." },
    { term: "Plagiarism", def: "Presenting someone else’s words, ideas, visuals, or code as your own without proper credit." },
    { term: "Public Domain", def: "Works no longer restricted by copyright (expired, waived via CC0, or ineligible) that anyone may reuse freely." },
    { term: "Royalty-Free", def: "A license where you pay once (or get free access) to use media multiple times without ongoing per-use fees." },
    { term: "ShareAlike (SA)", def: "Creative Commons rule requiring adaptations of a work to be shared under the same or a compatible license." },
    { term: "Sync License", def: "Permission to pair a musical composition with moving images in a film, YouTube video, or advertisement." },
    { term: "TASL", def: "Attribution checklist standing for Title, Author, Source (URL), and License name." },
    { term: "Watermark", def: "Visible logo or text overlaid on an image/video to signal ownership; removing it is prohibited." },
    { term: "Work-for-Hire", def: "Content created by an employee or contractor where copyright ownership belongs to the employer or client." }
  ]
};
