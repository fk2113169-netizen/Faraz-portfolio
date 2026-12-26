import lms from './img/lms.webp';import answer from './img/answer.webp';import semantic from './img/semantic.webp';import roast from './img/roast.webp';import arhand from './img/arhand.webp';import fraud from './img/fraud.webp';import churn from './img/churn.webp';
import fr from './img/frreviews.webp';import ay from './img/ayini.webp';import au from './img/aurajob.webp';import bottle from './img/bottle.webp';
export const GH='https://github.com/fk2113169-netizen/';
export const MAIN=[
{id:'knot',n:'Knot',bg:'#c8440a',fg:'#ffeeda',p:"My student team reports to an AI. It plans the work, hands out the next job and bothers me just once a day.",hint:'Push the dots around',u:'https://knot-team.vercel.app',c:'Open Knot',
 d:["Knot talks to me once a day. Then it works out who can do what, and hands each student the next job in the right order.","They sign in, read their letter and start. The hours count themselves."],m:[['My part','Idea, design, build'],['Made with','JavaScript, Postgres, Gemini'],['Status','In use by my team']]},
{id:'tap',n:'FRreviews',bg:'#173fc4',fg:'#fff',p:'People mean to leave a review. Then they walk out the door.',hint:'Bring the phone to the stand',u:'https://frreviews.vercel.app',c:'Visit FRreviews',i:fr,
 d:["A small stand on the counter catches them first. Hold a phone to it and the shop's Google page is already open.","Owners get help writing back too, in English, Urdu or Roman Urdu."],m:[['My part','Product, design, build'],['Made with','Next.js, Supabase, Gemini'],['Status','Live, delivering across Pakistan']]},
{id:'law',n:'Ayini',bg:'#071c14',fg:'#dff2df',p:'The Constitution of Pakistan, ready to answer you.',hint:'Move over the articles',u:GH+'Ayini',c:'Read the code',i:ay,
 d:["Ask about a right, an arrest or a punishment. Ayini finds the exact article or section first, then answers from that text.","It covers the 1973 Constitution and the Penal Code. The code is open to anyone."],m:[['My part','Research, search engine, build'],['Made with','Python, FAISS'],['Status','Open source']]},
{id:'scent',n:'Desire Drop',bg:'#2f77b8',fg:'#fff',p:"You can't smell a perfume through a screen. The page has to do it.",hint:'Tilt the bottle',i:bottle,contain:1,
 d:["The bottle lifts and tilts as you scroll. The sky moves from morning to night, the way the scent does.","I also run the brand's digital marketing and manage it day to day."],m:[['My part','Website, digital marketing, management'],['Made with','Next.js, Framer Motion'],['Status','Redesign']]},
{id:'ride',n:'MEDride',bg:'#f0b91b',fg:'#17130a',p:'The rider names a price. The driver takes it or asks for more. Nobody sits in between.',hint:'Pick a destination',u:GH+'MED-RIDE',c:'Read the code',
 d:["Bikes, rickshaws, cars and parcels, with the fare agreed between two people.","Live tracking, chat, and one tap to reach 15 or 1122."],m:[['My part','App and server'],['Made with','Kotlin, Node.js, PostGIS'],['Status','In progress']]},
{id:'lens',n:'AuraJob',bg:'#0d2b2c',fg:'#d9fff0',p:'Drop in one CV. It finds the jobs, scores them and drafts the letter.',hint:'Look through the lens',u:'https://aurajob.vercel.app',c:'Try AuraJob',i:au,
 d:["AuraJob reads your CV, searches jobs in Pakistan and remote, and shows how well each one fits.","Then it writes the cover letter and keeps track of where you applied."],m:[['My part','Design, build'],['Made with','Next.js, TypeScript, Gemini'],['Status','Live']]}];
export const REST=[
['Terra','Reads a failed Terraform run and repairs it, with a person approving',GH+'TerraformAgent','Code'],
['AnswerEnginePro','Gets brands named in AI answers','https://answer-engine-pro.vercel.app','Live',answer],
['EcoMatch','One factory\u2019s waste, another factory\u2019s raw material',GH+'Eco-MatchAi','Code'],
['Fraud Detection','Catches stolen-card payments and shows its reasons',GH+'Fraud-Detection-project','Code',fraud],
['WhatsApp & Voice','Takes orders by chat and by phone',GH+'Automation','Code'],
['School LMS','Classes, grades and notices in one place','https://school-lms-frontend-seven.vercel.app','Live',lms],
['Resume Roast','Tells you the truth about your CV','https://ai-resume-roast.vercel.app','Live',roast],
['Noir Bloom','A flower that opens when your hands do',GH+'Gesture-controlled-flower','Code'],
['AR Particles','A cloud of light you can hold','https://ar-hand-creator.vercel.app','Live',arhand],
['Churn Engine','Knows which customers are about to leave',GH+'customer-churn-retention-engine','Code',churn],
['SemanticStream','Cuts a prompt down before you pay for it','https://semantic-stream.vercel.app','Live',semantic],
['HireMe Agent','Finds the gap between you and the job',GH+'Hireme-Agent','Code'],
['Bootcamp Builder','Four agents plan, check and pack a course',GH+'Multiple-Agent-system','Code'],
['EcoSort','Photograph the rubbish, learn the bin',GH+'chatbot','Code'],
['Command Center','A playable simulation of coding agents at work',GH+'Agentic-Engineering-Command-Center','Code'],
['RFP Command Center','Reads tenders and drafts the proposal'],
['ChessHub','Tournaments and player rankings',GH+'Chesshub','Code']];
export const LINKS=[['WhatsApp','https://wa.me/923337393471'],['GitHub',GH],['LinkedIn','https://www.linkedin.com/in/faraz-ahmed-78b69b29b']];
