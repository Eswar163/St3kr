const projects = {
  comply: {
    title: 'ComplyGeM',
    label: '03 / EVIDENCE ENGINEERING',
    image: 'comply',
    url: 'https://github.com/Eswar163/ComplyGem',
    body: '<p>I worked on ComplyGeM for Smart India Hackathon 2026 to make tender compliance reviews easier to check against the original documents.</p><h4>How it works</h4><p>The prototype reads tender and bidder PDFs, extracts requirements, and uses TF-IDF to retrieve relevant passages. Rules then compare numbers, dates, counts, and required documents against those requirements.</p><h4>What the reviewer sees</h4><p>Each result includes its supporting passage. Reviewers can inspect the source and generate a printable compliance report.</p><h4>Stack and limitations</h4><p>Python, FastAPI, SQLite, and TF-IDF. GST and PAN verification are simulated, scanned PDFs need OCR, and optional model-assisted extraction requires an API key.</p>'
  },
  phishing: {
    title: 'StrikerAI',
    label: '04 / EMAIL SECURITY',
    image: 'phishing',
    body: '<p>I built StrikerAI to help an analyst triage suspicious emails and links and understand the evidence behind a risk score.</p><h4>How it works</h4><p>The Flask app accepts email text and supported uploads, including .eml, .txt, and PDF files. It combines pattern matching with Groq model analysis and can enrich the review with VirusTotal lookups.</p><h4>What the analyst sees</h4><p>The report groups suspicious indicators, extracted entities, recommendations, and the overall risk score so the analyst can decide what to investigate next.</p><h4>Stack and limitations</h4><p>Python, Flask, Groq, and VirusTotal. The two services require separate API keys. The report supports analyst review and should be checked against the underlying evidence.</p>',
    url: 'https://github.com/Eswar163/AI-Email-Phishing-Analyser'
  },
  clone: {
    title: 'CloneGuard',
    label: '01 / DARK WEB RESEARCH',
    image: 'clone',
    body: '<p>I built CloneGuard to explore whether structural similarity can help surface possible copies of .onion sites.</p><h4>How it works</h4><p>The tool retrieves pages through Tor, extracts structural features with BeautifulSoup, and compares the resulting fingerprints. The Flask dashboard brings the matches together for review.</p><h4>What the reviewer sees</h4><p>The dashboard surfaces candidate matches and preserves detection history. HTML and JSON reports support follow-up review.</p><h4>Stack and limitations</h4><p>Python, Flask, Tor, and BeautifulSoup. Pages must be reachable for comparison, and similar layouts require human review before calling a site a clone.</p>',
    url: 'https://github.com/Eswar163/CloneGaurd'
  },
  cardio: {
    title: 'CardioPredict-ML',
    label: '02 / MACHINE LEARNING',
    image: 'cardio',
    imageAlt: 'CardioPredict-ML deployed demo showing a sample result',
    url: 'https://github.com/Eswar163/CardioPredict-ML',
    body: '<p>I built CardioPredict-ML to show how a trained classification model can run inside a web app. The demo takes 11 profile inputs and runs predictions in the browser.</p><h4>How it works</h4><p>I trained a logistic regression model in Python. Categorical features are one-hot encoded, and numeric values use their original units.</p><h4>Evaluation</h4><p>The model correctly classified 164 of 184 profiles in a held-out test set, or 89.13% accuracy. This is an educational demo, and its model score is not a medical diagnosis.</p><a class="text-link" href="https://eswar163.github.io/CardioPredict-ML/" target="_blank" rel="noopener noreferrer">Open live demo <span aria-hidden="true">↗</span></a>'
  },
  yara: {
    title: 'YARA Malware Detector',
    label: '05 / THREAT HUNTING',
    image: 'yara',
    body: '<p>I wrote a YARA rule set and Python scanner to practise identifying suspicious file patterns and reviewing matches.</p><h4>How it works</h4><p>The scanner applies custom rules to files and records which rule matched each sample. The repository includes test samples and maps rules to relevant MITRE ATT&CK techniques.</p><h4>What the analyst sees</h4><p>Text and JSON reports capture matching rule names and scan totals for review or further analysis.</p><h4>Stack and limitations</h4><p>Python and YARA. Findings depend on the loaded rules and tested files. A match warrants investigation, and files can still be suspicious when no rule matches.</p>',
    url: 'https://github.com/Eswar163/YARA-Malware-Detector'
  }
};
const achievements=[
{id:'tryhackme-top4',title:'Top 4% on TryHackMe',category:'learning',rank:'4',suffix:'%',team:'TryHackMe',detail:'Platform ranking milestone',body:'<p>I reached the top 4% on TryHackMe.</p><a class="text-link" href="https://tryhackme.com/p/Eswar3" target="_blank" rel="noopener noreferrer">View my TryHackMe profile</a>'},
{id:'l3m0n',ctftime:'https://ctftime.org/event/3485',title:'L3m0n CTF',category:'ranked',rank:'20',suffix:'th',team:'BreakingBad',detail:'20th of 544 | 9,373 TRP',image:'l3m0n',body:'<p>I competed as captain of BreakingBad at L3m0n CTF. We finished 20th out of 544 teams with 9,373 TRP.</p>'},
{id:'platypwn',ctftime:'https://ctftime.org/event/3082/',title:'Platypwn 2026',category:'ranked',rank:'57',suffix:'th',team:'BreakingBad',detail:'4,119 points',body:'<p>BreakingBad finished 57th with 4,119 points.</p>'},
{id:'hackon',ctftime:'https://ctftime.org/event/3464/',title:'HackOn',category:'ranked',rank:'54',suffix:'th',team:'',detail:'54th place',body:'<p>I finished 54th at HackOn CTF.</p>'},
{id:'tandav',post:'https://lnkd.in/p/g7QjtbGf',title:'Tandav CTF 2026',category:'ranked',rank:'14',suffix:'th',team:'BreakingBad',detail:'1,380 points / 58 solves',image:'tandav',body:'<p>I registered with one teammate and handled most of the challenges while preparing for an exam the next day. BreakingBad finished 14th with 58 solves and 1,380 points.</p>'},
{id:'cruxipher',image:'cruxipher',ctftime:'https://ctftime.org/event/3369/',title:'cruXipher 2026',category:'ranked',rank:'05',suffix:'th',team:'BreakingBad',detail:'ATMoS 2026, BITS Hyderabad',body:'<p>I focused on cruXipher while my end semester exams were going on. We finished 5th as BreakingBad at ATMoS 2026.</p>'},
{id:'hacklu',ctftime:'https://ctftime.org/event/3207/',title:'Hack.lu CTF',category:'ranked',rank:'51',suffix:'st',team:'BreakingBad',detail:'51st overall',body:'<p>I played Hack.lu CTF with BreakingBad alongside my exams. We finished 51st overall with 1,689 points.</p>'},
{id:'hi-cyber-con',ctftime:'https://ctftime.org/event/3460/',title:'HI Cyber Con 2026',category:'ranked',rank:'47',suffix:'th',team:'BreakingBad',detail:'More than 1,100 teams',body:'<p>We finished 47th out of more than 1,100 teams at HI Cyber Con 2026. I played with BreakingBad while juggling exams.</p>'},
{id:'blackout',post:'https://lnkd.in/p/gKMWYXBR',title:'Blackout Sector CTF',category:'ranked',rank:'03',suffix:'rd',team:'BreakingBad',detail:'19,158 points · 59 solves',image:'blackout',body:"<p>I teamed up with Janaki Vallabh Adluri for this 54-hour CTF. We solved 59 challenges, earned 19,158 points, and finished 3rd overall and 2nd among duos.</p>"},
{id:'nullorigin',ctftime:'https://ctftime.org/event/3454/',post:'https://lnkd.in/p/g4r-d7Ub',title:'NULL ORIGIN CTF 2026',category:'ranked',rank:'10',suffix:'th',team:'BreakingBad',detail:'Grand Finale · 14,850 points · 39 solves',image:'nullorigin',body:"<p>BreakingBad placed 14th out of more than 1,500 teams in the qualifier. We went on to finish 10th in the Grand Finale with 39 solves and 14,850 points. <a href=\"https://lnkd.in/p/gCbY6yNB\" target=\"_blank\" rel=\"noopener noreferrer\">Read my qualifier recap ↗</a></p>"},
{id:'deccan',post:'https://lnkd.in/p/giZKtrPy',title:'Deccan CTF · Infinium 2026',category:'ranked',rank:'11',suffix:'th',team:'BreakingBad',detail:'IIIT Hyderabad · 6,326 points',image:'deccan',body:"<p>I competed onsite at IIIT Hyderabad with Janaki Vallabh Adluri, Sudeep Challa, and Aravind Chinthakindi. We finished 11th with 6,326 points.</p>"},
{id:'trivarna',post:'https://lnkd.in/p/g9EUr2S6',title:'TRIVARNA 2.0',category:'ranked',rank:'13',suffix:'th',team:'spirit',detail:'ASTITWAM · 24-hour CTF',image:'trivarna',body:"<p>TRIVARNA 2.0 was our first CTF together. We played under the name Team Spirit and finished 13th overall in ASTITWAM’s 24-hour event. My teammates were Janaki Vallabh Adluri, Aravind Chinthakindi, and Sai Charan Reddy Padigepati.</p>"},
{id:'kbxac',title:'kBxAc CTF',category:'ranked',rank:'13',suffix:'th',team:'BreakingBad',detail:'18,468 points · 33 solves',image:'kbxac',body:"<p>We finished 13th as BreakingBad with 18,468 points and 33 solves.</p>"},
{id:'fortid',post:'https://lnkd.in/p/gaNwT67i',title:'FortID CTF',category:'ranked',rank:'65',suffix:'th',team:'BreakingBad',detail:'Global · 832 teams · 3,292 points',image:'fortid',body:"<p>BreakingBad joined with 12 hours left in the 48-hour event. We solved 30 challenges, earned 3,292 points, and finished 65th out of 832 teams.</p>"},
{id:'holidays',post:'https://lnkd.in/p/gcjRf9aK',title:'Hacker Holidays 2026',category:'learning',rank:'14',suffix:'/14',team:'TryHackMe',detail:'Completed all 14 rooms',body:"<p>I completed all 14 rooms in TryHackMe’s Hacker Holidays 2026.</p>"},
{id:'ruby',post:'https://lnkd.in/p/gEZ8Fd8K',title:'Ruby League & 100+ day streak',category:'learning',rank:'100',suffix:'+',team:'TryHackMe',detail:'TryHackMe learning milestone',body:"<p>I reached Ruby League on TryHackMe and passed 100 days on my learning streak.</p>"},
];
const dialog=document.querySelector('#detail-dialog');
let previousFocus;
function openDetail(item,label){previousFocus=document.activeElement;document.querySelector('#dialog-label').textContent=label||item.label;document.querySelector('#dialog-content').innerHTML=`<h2>${item.title}</h2>${item.image && item.label ? `<img class="project-detail-image" src="assets/projects/${item.image}-repo.webp" alt="${item.imageAlt || item.title + ' on GitHub'}" width="590" height="325">` : ''}${item.body}${item.url?`<a class="text-link" href="${item.url}" target="_blank" rel="noopener noreferrer">View source on GitHub <span>↗</span></a>`:''}`;dialog.showModal();document.body.style.overflow='hidden';document.querySelector('#close-dialog').focus();}
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>openDetail(projects[button.dataset.project])));
document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.style.overflow='';previousFocus?.focus();});
function openAchievement(item){
 const proof=item.image?`<figure class="score-proof"><img src="assets/achievements/${item.image}.webp" alt="${item.title} scoreboard showing ${item.team} ${item.rank}${item.suffix} place" loading="lazy"><figcaption>Competition scorecard</figcaption></figure><a class="text-link" href="assets/achievements/${item.image}.webp" target="_blank" rel="noopener noreferrer">Open full scorecard <span>↗</span></a>`:'';
 openDetail({title:item.title,body:`<div class="dialog-result"><strong>${item.rank}<small>${item.suffix}</small></strong><span>${item.team}<br>${item.detail}</span></div>${item.body}${proof}${item.ctftime?`<a class="text-link" href="${item.ctftime}" target="_blank" rel="noopener noreferrer">View event on CTFtime <span aria-hidden="true">&#8599;</span></a>`:''}${item.post?`<a class="text-link" href="${item.post}" target="_blank" rel="noopener noreferrer">Read my LinkedIn recap <span>↗</span></a>`:''}`},item.category==='ranked'?'CTF result':item.category==='participation'?'CTF participation':'Learning milestone');
}
function renderAchievements(filter='all'){
 const list = document.querySelector('#achievement-list');
 const selected = achievements.filter(item => filter === 'all' || item.category === filter || (filter === 'ranked' && item.category === 'participation'));
 selected.sort((a, b) => {
  const order = { ranked: 0, participation: 1, learning: 2 };
  if (a.category !== b.category) return order[a.category] - order[b.category];
  return a.category === 'ranked' ? Number(a.rank) - Number(b.rank) : 0;
 });
 const visible = list.dataset.limit ? selected.slice(0, Number(list.dataset.limit)) : selected;
 list.replaceChildren();
 visible.forEach(item=>{const button=document.createElement('button');button.className='achievement-row';const thumbnail=list.dataset.limit&&item.image?`<img class="record-thumbnail" src="assets/achievements/${item.image}.webp" alt="" loading="lazy" decoding="async">`:'';button.innerHTML=`<span class="record-rank">${item.rank}<small>${item.suffix}</small></span><span class="record-event"><strong>${item.title}</strong><span>${item.detail}</span></span><span class="record-team mono">${item.team}<small>${item.category==='ranked'?'TEAM RESULT':item.category==='participation'?'CTF PARTICIPATION':'LEARNING MILESTONE'}</small></span><span class="record-evidence">${item.image?'Scorecard':'Details'} <span aria-hidden="true">↗</span></span>${thumbnail}`;button.addEventListener('click',()=>openAchievement(item));list.append(button);});
 const count = document.querySelector('#result-count');
 if (count) count.textContent = `${visible.length} RECORDS`;
}
document.querySelectorAll('[data-result-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-result-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderAchievements(button.dataset.resultFilter);}));
if (document.querySelector("#achievement-list")) renderAchievements();
document.querySelector('#copy-email')?.addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText('eswargorjila3@gmail.com');status.textContent='Email copied to clipboard.';}catch{status.textContent='Email: eswargorjila3@gmail.com';}});
document.querySelector('#year').textContent=new Date().getFullYear();

const menuToggle=document.querySelector('.menu-toggle');
const sectionNav=document.querySelector('#site-nav');
function closeNavigation(){sectionNav.classList.remove('is-open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation');}
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';sectionNav.classList.toggle('is-open',open);menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
sectionNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>closeNavigation()));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuToggle.getAttribute('aria-expanded')==='true'){closeNavigation();menuToggle.focus();}});
const sectionLinks = [...sectionNav.querySelectorAll('a')]
  .filter(link => link.hash && document.getElementById(link.hash.slice(1)))
  .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }));

if (sectionLinks.length) {
  let activeLink;
  let navFrame = 0;

  function updateActiveSection() {
    navFrame = 0;
    const marker = window.innerHeight * 0.38;
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const active = atBottom ? sectionLinks.at(-1) :
      sectionLinks.findLast(({ section }) => section.getBoundingClientRect().top <= marker) ?? sectionLinks[0];

    if (active.link === activeLink) return;
    sectionLinks.forEach(({ link }) => {
      if (link === active.link) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    activeLink = active.link;
  }

  function scheduleActiveSection() {
    if (!navFrame) navFrame = requestAnimationFrame(updateActiveSection);
  }

  window.addEventListener('scroll', scheduleActiveSection, { passive: true });
  window.addEventListener('resize', scheduleActiveSection);
  window.addEventListener('pageshow', scheduleActiveSection);
  scheduleActiveSection();
}
