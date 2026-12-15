import fs from "node:fs";
import {studies} from './studies.mjs';
import cases from './original.json' with {type:'json'};
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../dist/',import.meta.url)));
const {projects,slug,studyLink}=await import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync('projects.js','utf8')+'\nexport {projects,slug,studyLink}').toString('base64'));
const git='https://github.com/xvineet888-bit/';
const list=items=>'<ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const parts=items=>items.map(([a,b])=>'<h3>'+a+'</h3><p>'+b+'</p>').join('');
const html=(title,description)=>'<h3>'+title+'</h3><p>'+description+'</p>';
const link=(href,label)=>'<a href="'+href+'" class="btn" target="_blank" rel="noopener">'+label+'</a>';
const intros={
 cinesoul:'A viewer who loves <i>Us and Them</i> might want another story about two people meeting at the wrong time. I wanted that sentence to work as a search, even if the viewer couldn’t name a single similar film.',
 facenet:'ArcFace returned the strongest identification results in my comparison. FaceNet finished the same processing tasks fastest on my CPU. Those two findings explain why I measured speed alongside accuracy.',
 jarvis:'A coding shortcut that opened three apps at once sounded convenient. After using it, I realized I mostly wanted to choose which tools to open, without having to edit the shortcut every time.',
 mealmate:'A student ordering lunch needs a price per meal. A family hiring a cook needs to know whether someone can come to their kitchen. That difference shaped the search, the comparison page and the database.',
 attendance:'Eight classes attended, two missed, two on approved leave. Should the attendance rate be 66.66% or 80%? I built a register where students, teachers and administrators can see how the answer was calculated.',
 'face-identification':'I led a project to find familiar faces in photos and webcam feeds. The hardest part was deciding when the system had too little evidence to name someone.',
 fitnesspro:'I wanted to see what changed between two weigh-ins. Putting workouts, meals and progress photos on the same timeline made that question easier to answer.'
};
const evaluation=`<p>I used the Labeled Faces in the Wild dataset for a custom open-set experiment. I selected thresholds on 4,870 calibration images and kept 5,904 images separate for evaluation.</p>
<table><caption>Held-out identification results</caption><thead><tr><th>Model</th><th>Known faces identified correctly</th><th>Unknown faces rejected</th><th>Mean CPU time per image</th></tr></thead><tbody>
<tr><th>dlib</th><td>82.55%</td><td>88.62%</td><td>486.3 ms</td></tr><tr><th>FaceNet</th><td>84.93%</td><td>89.23%</td><td><b>130.4 ms</b></td></tr><tr><th>ArcFace</th><td><b>96.04%</b></td><td><b>98.98%</b></td><td>673.1 ms</td></tr></tbody></table>
<p>ArcFace led both recognition measures. FaceNet averaged 130.4 ms per image across three CPU runs of 200 images each. Timing included reading the image, detecting faces, computing embeddings and matching against the gallery.</p>
<p class="note">These results apply to this setup and split. The official LFW verification benchmark uses a different task. <a href="${git}FaceID-FaceNet/blob/main/templates/model_comparison.html">View the experiment record</a></p>`;
for (const [i,p] of projects.entries()){
 const c=cases[slug(p)], next=projects[(i+1)%projects.length],id=p.id;
 const name=p.short||p.name;
 const buttons=(p.url?link(p.url,'Live site'):'')+(p.source?link(git+p.source,'Source code'):'')+(id==='jarvis'?link(git+p.source+'/releases','Windows releases'):'');
 const back='../../?project='+slug(p)+'#work';
 let solution=c.solution,problem=p.challenge,extra=[],workflow=c.workflow;
 if(id==='facenet'){
  c.screens=[];c.security=['Enrollment checks for duplicate identities.','The public project excludes personal images, encodings and local database records.','The application is designed for local research. It requires consent and controlled access to biometric data.'];
  extra=[['From dlib to FaceNet','The earlier application compared 128-dimensional dlib encodings using Euclidean distance. I changed both the representation and the comparison rule, so I calibrated thresholds separately for each model.']];
  c.challenges=['Using a single threshold for every model would make the comparison misleading.','A group photo can require several embedding calculations per frame, which increases CPU time.'];
  c.future=['Add sign-in and access controls for enrolled records.','Test liveness detection and evaluate performance on additional datasets.'];
 }
 if(id==='jarvis'){problem=c.problem;extra=c.implementation.slice(0,1).concat(c.implementation.slice(2))}
 if(id==='cinesoul'){problem='A phrase like “make me cry” can match words in a movie title without matching the feeling behind the request.';extra=c.implementation.slice(1);c.future=['Ask viewers which recommendations fit the mood they described. Compare those choices with the top-ranked results.']}
 if(id==='mealmate'){extra=[c.implementation.at(-1)];workflow='A customer applies to become a provider. After approval, they create a listing and attach meal plans. Customers can book a trial, subscribe or leave a review after a completed trial. Supabase stores these records against the relevant accounts.';c.future=['Verify payment events before marking a subscription paid. Make repeated events safe to process.','Test role changes and booking cancellations against the database access policies.']}
 if(id==='attendance'){
  solution='I built a shared register with separate views for administration, class attendance and student self-service. Approved leave stays visible in the history and is excluded from the percentage calculation.';
  c.features=['Role-specific dashboards','Live OTP sessions','Monthly registers and CSV export','Leave and correction requests','Academic terms and timetables','Exam schedules and printable cards','Activity logs','Installable web app'];
  c.stack=['PHP 8.2','MariaDB','JavaScript','Apache','PWA','Web Speech API'];
  workflow='A teacher selects a subject and class. A session captures the roster at that point in time. Dated attendance entries feed monthly registers, student summaries and exam eligibility. A correction request links to the original entry so a reviewer can see which mark is being disputed.';
  extra=[['Extending an existing database','I added academic terms, assignments, timetables and review history through incremental migrations. A mismatch between the original and new text collations broke timetable lookups. I aligned comparisons and tested the fresh install and upgrade paths separately.']];
  c.limitations=['The register tracks one attendance mark per student, subject and day.','Teacher assignment restrictions start disabled until the institution verifies its assignments.','Email delivery and installed-app sessions need testing in the target environment.'];
  c.future=['Add a period identifier to support repeat classes on the same day.','Test reconnection and session expiry in the installed app.'];c.challenges=c.challenges.slice(0,2);
 }
 if(id==='fitnesspro'){extra=[['An unreliable API','I deferred automatic nutrition estimates after repeated API failures. Manual food entry stays available independently, so a failed request never has to block the daily log.']];workflow='Each measurement is tied to a member and a date. The calendar brings entries together by day. Progress photos have a separate record for their caption, file path and visibility. The app checks ownership before removing a photo.'}
 if(id==='face-identification'){extra=[['Comparing alternatives','The dlib pipeline was my starting point. I later evaluated it alongside two other models in the <a href="../faceid-facenet/#results">FaceNet study</a>.']];workflow='Enrollment pairs each reference image with an identity and stores the resulting encoding. New images are compared against that reference set. The application keeps recognition history for later review.'}
 const sections=[];
 const add=(key,title,body,short=title)=>sections.push({key,title,body,short});
 add('overview','Problem and approach',html('The problem',problem)+html('My approach',solution),'Overview');
 if(id==='facenet')add('results','What the experiment showed',evaluation,'Results');
 add('architecture','System architecture','<ol class="flow">'+c.pipeline.map(v=>'<li>'+v+'</li>').join('')+'</ol><dl>'+c.layers.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')+'</dl>','Architecture');
 add('implementation','How I built it',parts([...studies[id],...extra]),'Implementation');
 add('workflow',id==='jarvis'?'Command and data flow':'Data workflow','<p>'+workflow+'</p>','Data flow');
 if(c.screens?.length)add('screens','Interface gallery','<p class="note">Sample data. Select an image to view it at full size.</p><div class="gallery">'+c.screens.map(([file,title])=>'<figure><a target="_blank" rel="noopener" href="../../media/'+file+'"><img loading="lazy" src="../../media/'+file+'" alt="'+title+'"></a><figcaption>'+title+'</figcaption></figure>').join('')+'</div>','Screens');
 add('security','Security and privacy',list(c.security),'Security');
 add('challenges','Engineering challenges',list(c.challenges),'Challenges');
 add('limits','Limitations and next steps','<h3>Current limits</h3>'+list(c.limitations)+'<h3>What I’d improve next</h3>'+list(c.future),'Next steps');
 add('stack','Features and tools',list(c.features)+'<div class="tags">'+c.stack.map(t=>'<span>'+t+'</span>').join('')+'</div>','Tech stack');
 const page=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name} · Vineet Yadav</title><meta name="description" content="${p.intro}"><script src="../../theme.js"></script><link rel="icon" href="../../media/mark.svg"><link rel="stylesheet" href="../../style.css"><link rel="stylesheet" href="../../study.css"></head>
<body class="case" id="top"><header><div class="wrap head"><a class="mark" href="../../" aria-label="Vineet Yadav home">VY<span>.</span></a><a href="${back}">All projects</a><div class="headtools"><button class="theme" aria-label="Switch color theme"></button><a href="../../#contact" class="btn">Contact</a></div></div></header>
<main class="wrap"><div class="cover"><div><div class="eyebrow">${p.type}</div><h1>${name}<em>.</em></h1><p>${intros[id]}</p><div class="actions">${buttons}</div></div>
<figure><a target="_blank" rel="noopener" href="../../media/${id}.webp"><img src="../../media/${id}.webp" alt="${name} ${p.art?'concept artwork':'application screenshot'}"></a><figcaption>${p.art?'Concept artwork':id==='attendance'||id==='jarvis'?'Application preview with sample data':'Application screenshot'}</figcaption></figure></div>
<div class="reading"><aside><div class="eyebrow">In this study</div><div class="chapters">${sections.map(s=>'<a href="#'+s.key+'">'+s.short+'</a>').join('')}</div></aside>
<article>${sections.map(s=>'<section id="'+s.key+'"><h2>'+s.title+'</h2>'+s.body+'</section>').join('')}
<div class="actions">${buttons}</div></article></div>
<footer class="foot"><a href="${back}">All projects</a><a href="#top">Back to top</a><a class="next" href="../${slug(next)}/">Next study · ${next.short||next.name}</a></footer></main>
<script src="../../reader.js"></script></body></html>`;
 fs.mkdirSync(studyLink(p),{recursive:true});fs.writeFileSync(studyLink(p)+'index.html',page);
}
