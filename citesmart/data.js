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
  ]
};
