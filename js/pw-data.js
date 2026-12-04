// PromptWise content, taken from the PromptWise team's deliverables: the prompt engineering guide,
// the bias guide, the ethics scenarios, the event activities, the research notes and their deck.
const PW_TEAM=[["Quintin Ampofo","Junior · Computer Science, Math minor","quintin"],["Kimberly Mathieu","Junior · Computer Science, Psych minor","kimberly"],["Pilar Cummings","Senior · Computer Info Systems","pilar"],["Jayden Watson","Senior · Business Management (MIS)","jayden-watson"],["Jayden Musco","Senior · Psychology","jayden-musco"],["Makayla Regis","Senior · Psychology, Business Management","makayla"],["David Godwin","Sophomore · AI & Machine Learning","david"],["Sidney Cerami","Senior · Computer Science","sidney"]];

// deck, "How we can use AI literacy"
const PW_SKILLS=[
 {icon:"pen",t:"Ask clearly",line:"Write clear, simple prompts.",do:"Say what you want, who it’s for and how it should look."},
 {icon:"brief",t:"Pick the right tool",line:"Different AI tools are good at different jobs.",do:"Use a chatbot for writing help and an official site for facts."},
 {icon:"scale",t:"Check facts and bias",line:"AI can be wrong or one-sided.",do:"Double-check anything important, and question answers about groups of people."},
 {icon:"zap",t:"Boost your ideas",line:"Use AI to work faster and be more creative.",do:"Brainstorm, outline and draft, then make it your own."},
 {icon:"sliders",t:"Refine the answer",line:"Your first prompt doesn’t need to be perfect.",do:"Read the answer, then ask a focused follow-up."},
 {icon:"usercheck",t:"Keep thinking",line:"Let AI help you, not think for you.",do:"If you can’t explain the answer in your own words, you’re not done."},
];

// prompt engineering guide §1 and §5: the parts of a strong prompt, and the reusable template
const PW_PARTS=[
 {k:"task",t:"Task",q:"What do you want the AI to do?",eg:"Explain… or Draft…",ph:"Draft an announcement for a campus workshop."},
 {k:"context",t:"Context",q:"What background does it need?",eg:"This is for first-year college students.",ph:"The workshop introduces students to using AI responsibly."},
 {k:"audience",t:"Audience",q:"Who is the answer for?",eg:"Write for a nontechnical audience.",ph:"College students who are new to AI."},
 {k:"limits",t:"Limits",q:"Length, tone, or anything to include or avoid?",eg:"Use plain language and stay under 200 words.",ph:"Welcoming tone. 80 words max. Don’t invent a date, place or sign-up link."},
 {k:"format",t:"Format",q:"How should the answer be laid out?",eg:"Use a numbered list.",ph:"One short paragraph."},
 {k:"check",t:"Accuracy check",q:"What should it flag or not make up?",eg:"Flag anything uncertain; don’t invent sources.",ph:"Put placeholders where details are missing."},
];

// prompt engineering guide §2, plus the deck's "better prompts" slide. `has` is what the clearer prompt adds.
const PW_FIX=[
 {bad:"Write about dogs.",good:"Write three fun facts about dogs for a fifth-grade class, as short bullet points.",has:["limits","audience","format"],why:"It says how many facts, who they’re for and how to lay them out."},
 {bad:"Help with my presentation.",good:"Create a 6-slide outline for a 5-minute presentation about social media and sleep. Include a title and 3 key points per slide.",has:["task","limits","format"],why:"It names the result (an outline), the size of the job and what each slide needs."},
 {bad:"Write an email asking for an extension.",good:"Draft a polite email to my professor asking for a two-day extension on a research paper. I’ve had overlapping deadlines and want to take responsibility. Keep it respectful and short.",has:["context","audience","limits"],why:"It explains the situation and who it’s going to, so the AI doesn’t write something generic."},
 {bad:"Explain budgeting.",good:"Explain budgeting to a college student managing their own money for the first time. Use a supportive tone and give a simple weekly example.",has:["audience","limits","format"],why:"It names the reader, sets the tone and asks for an example."},
 {bad:"Give me study tips.",good:"Give me five study strategies for a student with three exams next week. Each tip should take less than 30 minutes to try. Avoid all-night study sessions.",has:["context","limits"],why:"It sets the situation and the rules every tip has to follow."},
 {bad:"Compare internships and part-time jobs.",good:"Compare internships and part-time jobs in a table with columns for pay, schedule, career experience and drawbacks. End with a short summary.",has:["format","limits"],why:"A table with named columns makes the answer easy to scan."},
 {bad:"Give me facts about this scholarship.",good:"Summarize the scholarship details in the text I paste below. Separate stated facts from anything unclear, and list what I should confirm on the official website. Don’t guess dates or rules.",has:["context","check"],why:"It tells the AI what to work from and not to fill gaps with guesses."},
];

// prompt engineering guide §3, common mistakes
const PW_MISTAKES=[
 ["Being too vague","“Make it better.” Say what better means: clearer, shorter, more formal."],
 ["Conflicting directions","“Explain everything in detail in exactly 20 words.” Decide what matters most."],
 ["Assuming it knows you","Give the context it needs instead of expecting it to guess."],
 ["Adding details that don’t help","Include what the task needs; leave out the rest, especially anything private."],
 ["Taking the first answer","Read it, then refine it with a follow-up."],
 ["Trusting confident wording","Sounding sure isn’t the same as being right. Check important claims."],
];

// prompt engineering guide §6, quick checklist before you send
const PW_SENDCHECK=["Is the task clear and specific?","Did I give the context it needs?","Did I say the audience, tone or format?","Are my requirements realistic and not in conflict?","Did I leave out private information?","Will I check the facts and look for bias?"];

// bias guide §2. Sources are as the team cited them.
const PW_BIAS=[
 {id:"health",icon:"heart",t:"A health algorithm that missed sick patients",what:"A hospital risk tool used how much patients were expected to spend on care as a stand-in for how sick they were. Black patients had historically spent less than equally sick White patients, so the tool rated them as healthier and fewer were picked for extra care.",why:"The tool never used race, but it still produced racial bias through what it measured.",fix:["Measure the thing you actually care about, like medical need.","Test whether results differ across groups.","Have health professionals review AI recommendations."],src:"Stanford HAI, “How Bias Hides in ‘Kitchen Sink’ Approaches to Data”"},
 {id:"dialect",icon:"globe",t:"Judging people by how they talk",what:"Researchers found language models rated people who wrote in African American English as less competent, educated or trustworthy than people who wrote in Standardized American English, and linked them to lower-prestige jobs. This happened even when race was never mentioned.",why:"Dialect says nothing about intelligence or skill. If AI screens job applications, hidden bias like this can cost people opportunities.",fix:["Test the same content in different dialects and compare.","Don’t treat one way of talking as the standard for competence.","Review AI hiring suggestions for unfair assumptions."],src:"Hofmann et al. (2024), Nature"},
 {id:"gender",icon:"users",t:"Gender stereotypes in stories and careers",what:"AI models often link women to home and caregiving roles, and men to leadership, science and technology. Ask for a story about a company executive and it may default to a man, with a woman as the assistant.",why:"Seeing the same roles over and over can shape what people think they, or others, can do.",fix:["Ask for diverse people in different roles.","Review stories, images and career advice for stereotypes.","Don’t assume abilities or interests from gender."],src:"UNESCO (2024), “Systematic Prejudices”"},
 {id:"faces",icon:"image",t:"Face recognition that works worse for some people",what:"Systems trained mostly on lighter-skinned faces can be less accurate for darker-skinned people, especially darker-skinned women.",why:"Used by police or employers, a wrong match can have serious consequences.",fix:["Train on faces that cover a wide range of skin tones.","Check accuracy separately for each group.","Require a person to review important matches."],src:"Holmes-Iverson (2023), Howard Magazine; Baker (2025), CUNY Academic Works"},
 {id:"politics",icon:"scale",t:"Different models, different politics",what:"A study of 14 major language models found they lean in different political directions. Two models can explain the same issue differently, or disagree on what counts as misinformation.",why:"People may expect AI to be neutral when its answers reflect how it was trained and tuned.",fix:["Compare answers with several reliable sources.","Ask the AI to explain more than one side.","Check political claims before you repeat them."],src:"MIT Technology Review, “AI language models are rife with different political biases”"},
];
// bias guide §3, the GRIT framework
const PW_GRIT=[["G","Goal","Say exactly what you want."],["R","Role","Give it a fitting role, like an inclusive career adviser."],["I","Instructions","Ask it to avoid stereotypes and include different perspectives."],["T","Tone","Ask for a respectful, objective tone."]];

// Jayden Watson's research notes: three checks, the flag system and citation checking
const PW_AUDITS=[
 {icon:"sliders",t:"Check the numbers",d:"Percentages, totals, calculations and sample sizes."},
 {icon:"book",t:"Check the facts",d:"Names, dates, places and events."},
 {icon:"globe",t:"Check the connections",d:"Does X really cause Y? Did that person really say that, or write that paper?"},
];
const PW_CITE=["Look up each source yourself.","Make sure it actually exists.","Make sure it says what the AI claims.","Cross out anything made up.","Replace it with a source you checked."];

// ethics doc, "Quick guide on ethical AI use"
const PW_SCHOOL=[
 {t:"You can",c:"var(--c5)",d:"Use AI to brainstorm, outline, get language help or tutoring, if your instructor allows it."},
 {t:"You must",c:"var(--c1)",d:"Check AI content for accuracy, say when you used AI if your syllabus asks, and never enter personal or restricted information."},
 {t:"You can’t",c:"var(--c3)",d:"Use AI on exams, assignments or graded work without permission. That breaks academic integrity rules."},
];

// event activity 4 and the ethics scenarios. ok: true = responsible, false = not, null = it depends.
const PW_CASES=[
 {s:"A student asks AI to brainstorm ideas for a history paper. It gives a great outline and three citations, and the student puts the citations in the bibliography without checking them.",ok:false,why:"Brainstorming can be fine. But AI can invent sources that sound real, so every citation has to be looked up before it’s used.",ask:"Where’s the line between brainstorming and academic dishonesty?"},
 {s:"An HR team uses AI to screen cover letters, assuming it will remove human bias from hiring.",ok:false,why:"AI learns from human data, so it can carry hidden bias. It can even judge people by their dialect when names are removed. A person still needs to own the decision.",ask:"If the tool turns out to be unfair, who is responsible: the developer, HR, or the AI?"},
 {s:"With their instructor’s OK, a student uses AI to quiz themselves before an exam, then checks anything they’re unsure of in the textbook.",ok:true,why:"Tutoring is an allowed use here, the instructor agreed, and the student checks answers against a trusted source."},
 {s:"A campaign posts a realistic AI-made photo of its opponent shaking hands with a known criminal, to sway an election.",ok:false,why:"It’s deliberately misleading. Deepfakes can spread fast and change how people vote before anyone corrects them.",ask:"Should creating or sharing deceptive AI content have legal consequences?"},
 {s:"A university team trains a summary tool on copyrighted papers, student essays and private blogs it scraped online, saying it’s for education.",ok:false,why:"Being public online doesn’t mean the authors agreed. A good cause doesn’t cancel out taking people’s work and private writing without consent.",ask:"Does an educational goal justify how the data was collected?"},
 {s:"Someone pastes a scholarship page into AI and asks for a summary, plus a list of anything to confirm on the official website.",ok:true,why:"They gave it the source to work from, asked it to flag what’s unclear, and plan to check the official site."},
 {s:"A teacher asks AI to write a story about a scientist, and adds “Include people of different genders and backgrounds, and avoid stereotypes.”",ok:true,why:"Vague prompts let AI fall back on stereotypes. Asking for different perspectives up front is one of the simplest fixes."},
];

// event activities slides, the five challenges
const PW_CHALLENGES=[
 ["Human or AI?","Read short answers and decide which a person wrote. What gave it away?"],
 ["Fix the prompt","Take a vague prompt and add context, an audience, a format and limits."],
 ["Find the problem","Spot the mistakes, missing details and bias in an AI answer, and say how you’d check it."],
 ["Responsible or not?","Decide whether real-world AI uses are responsible, and why."],
 ["AI and inclusion","Look at who AI answers leave out, and how tools could be fairer."],
];
const PW_SURVEY={pre:"https://docs.google.com/forms/d/e/1FAIpQLSfwQ_gRMscHilNxWBKlbdGXzDK5b6bzE0Uu3EXKBnCzln8rKQ/viewform",post:"https://docs.google.com/forms/d/e/1FAIpQLSfTGiQWlLtNTDuQ-E1guu3uAfaJSlktlydcf9yotbH-G3GHdQ/viewform"};
