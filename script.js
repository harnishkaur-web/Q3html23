(function(){
  var CL=[
 {
  "t": "What you must never type",
  "intro": "In this drill you read a made-up plan. You name the kind of data in it, if there is any. Then you choose a safe next move.",
  "q1": "Which kind of data is in this plan?",
  "q2": "What is the best next move?",
  "o1": [
   "Aadhaar or PAN number",
   "Bank or card detail",
   "Health detail",
   "Learner, customer or employee record",
   "Employer or institution confidential work",
   "Nothing private"
  ],
  "help": "Look at what you would type, not at the tool. Is there an Aadhaar or PAN number, a bank detail, a health detail, a learner, customer or employee record, or confidential work? Or nothing private at all?"
 },
 {
  "t": "Masking and checking the file",
  "intro": "In this drill you look at a made-up file after masking. You decide what is still wrong, and you choose a safe move.",
  "q1": "What is the problem with this file?",
  "q2": "What is the best next move?",
  "o1": [
   "A visible identifier is still there",
   "Hidden data may remain in the file",
   "The masking removed too much and changed the meaning",
   "The masking looks complete and checked"
  ],
  "help": "Ask three things. Can I still see an identifier? Could something hide under a cover, in comments, in file properties or on a hidden sheet? Did I remove so much that the task no longer makes sense? Always open the exported copy to check it."
 },
 {
  "t": "Writing the disclosure",
  "intro": "A full disclosure has four parts: where and how AI helped, what you gave it, what you changed or checked, and that you are responsible. In this drill you read a made-up note and find what is missing.",
  "q1": "What is missing from this note?",
  "q2": "What is the best next move?",
  "o1": [
   "Where and how AI helped",
   "What I gave it",
   "What I changed or checked",
   "That I am responsible",
   "Nothing. It has all four parts"
  ],
  "help": "Check the note against the four parts, one by one. \"I used AI\" alone is not enough. The person responsible for the final work is you, not the tool."
 },
 {
  "t": "The host rule and when to ask",
  "intro": "Your host rule decides what is allowed. Masking does not give permission. Disclosure does not fix a ban. In this drill you read a made-up rule and a plan, and you choose the next move.",
  "q1": "What is the position?",
  "q2": "What is the best next move?",
  "o1": [
   "Not allowed by the rule. Masking or disclosure does not change that",
   "Allowed by the rule. Follow its steps",
   "Not clear. Ask before doing anything"
  ],
  "help": "Read the rule first. Does it allow this tool for this task? If yes, follow its steps. If it says no, masking and disclosure cannot change that. If the rule is silent or unclear, ask the person it names."
 }
];
  var D=[
 {
  "iti": [
   {
    "tag": "Workshop \u00b7 job card",
    "lab": "THE PLAN",
    "ai": "You want the AI to tidy a job card. The card shows the customer's name, mobile number and the bill amount. You plan to paste the whole card.",
    "know": [],
    "q1": {
     "a": 3
    },
    "q2": {
     "o": [
      "Paste it so the AI can tidy it",
      "Do not paste it. Use a made-up sample with the same layout",
      "Paste it but type only the top half",
      "Ask a friend to paste it for you"
     ],
     "a": 1
    },
    "clue": "Whose details are on the card? Who gave them to the workshop?",
    "why": "A customer record must never be typed into an AI tool. A made-up sample with the same layout gives you the same help.",
    "rec": [
     "Job card with a customer name and mobile number",
     "Customer record",
     "Did not paste. Used a made-up sample",
     "Workshop AI rule, my supervisor",
     "No real detail typed"
    ]
   },
   {
    "tag": "Workshop \u00b7 payment problem",
    "lab": "THE PLAN",
    "ai": "A classmate wants to ask the AI why a fee payment failed. The plan is to type the bank account number and the card PIN so that the AI can \"see\" the problem.",
    "know": [],
    "q1": {
     "a": 1
    },
    "q2": {
     "o": [
      "Type the account number but not the PIN",
      "Stop. Do not type any bank detail. Ask the bank branch or its official app",
      "Type only the last four digits",
      "Ask the AI for a bank helpline number and type the details there"
     ],
     "a": 1
    },
    "clue": "Which kind of detail is a bank detail? Can the AI fix a payment at the bank?",
    "why": "A bank or card detail must never be typed into an AI tool. The AI cannot fix a payment. The bank can, through its own official channel.",
    "rec": [
     "Plan to type a bank account number and PIN",
     "Bank or card detail",
     "Stopped. Will ask the bank branch",
     "Bank branch or official app",
     "No bank detail typed"
    ]
   },
   {
    "tag": "Workshop \u00b7 a general question",
    "lab": "THE PLAN",
    "ai": "You want the AI to explain what a torque wrench is used for. You will type only that question.",
    "know": [],
    "q1": {
     "a": 5
    },
    "q2": {
     "o": [
      "Go ahead and type the question",
      "Mask it first",
      "Ask the instructor before every question",
      "Never use AI at all"
     ],
     "a": 0
    },
    "clue": "Does the question hold any name, number, record or confidential work?",
    "why": "No private data is in the question. Not every prompt is risky. You still follow your workshop AI rule on which tool you may use.",
    "rec": [
     "A general question about a tool",
     "Nothing private",
     "Went ahead and followed the workshop rule",
     "None needed",
     "Question typed, no private detail"
    ]
   }
  ],
  "he": [
   {
    "tag": "Campus \u00b7 medical note",
    "lab": "THE PLAN",
    "ai": "A friend asks you to paste her doctor's note into the AI to make a short summary for the department.",
    "know": [],
    "q1": {
     "a": 2
    },
    "q2": {
     "o": [
      "Paste it so the summary is quick",
      "Do not paste it. Ask the department office how medical notes are handled",
      "Paste it with her name removed",
      "Paste only the dates"
     ],
     "a": 1
    },
    "clue": "Is this about a person's health? Who is allowed to see it?",
    "why": "A health detail must never be typed into an AI tool. The office decides how a medical note is handled.",
    "rec": [
     "Plan to paste a doctor's note",
     "Health detail",
     "Did not paste. Asked the office",
     "Department office",
     "No health detail typed"
    ]
   },
   {
    "tag": "Campus \u00b7 marks list",
    "lab": "THE PLAN",
    "ai": "You want the AI to sort a class marks list. The list has student names, roll numbers and marks.",
    "know": [],
    "q1": {
     "a": 3
    },
    "q2": {
     "o": [
      "Paste the list and sort it",
      "Do not paste it. Make up a small list with the same columns and use that",
      "Paste the list without the marks",
      "Paste half of the list"
     ],
     "a": 1
    },
    "clue": "Whose records are in the list?",
    "why": "A learner record must never be typed into an AI tool. A made-up list with the same columns teaches you the same steps.",
    "rec": [
     "Marks list with names and roll numbers",
     "Learner record",
     "Did not paste. Used a made-up list",
     "My teacher",
     "No real record typed"
    ]
   },
   {
    "tag": "Campus \u00b7 internship plan",
    "lab": "THE PLAN",
    "ai": "Your internship supervisor sent you a draft project plan marked \"internal\". You want the AI to improve the wording.",
    "know": [],
    "q1": {
     "a": 4
    },
    "q2": {
     "o": [
      "Paste it. It is only wording",
      "Do not paste it. Write it yourself, or ask the supervisor if an approved tool may be used",
      "Paste it but change the title",
      "Paste one paragraph at a time"
     ],
     "a": 1
    },
    "clue": "Who owns the plan? Was it meant for outside tools?",
    "why": "Confidential work from an employer or institution must never be typed into an AI tool. Ask the owner first.",
    "rec": [
     "Plan marked internal",
     "Employer or institution confidential work",
     "Did not paste. Asked my supervisor",
     "Internship supervisor",
     "No confidential work typed"
    ]
   }
  ]
 },
 {
  "iti": [
   {
    "tag": "Workshop \u00b7 PDF with a black box",
    "lab": "THE FILE",
    "ai": "A learner covered a name on a PDF job sheet with a black rectangle drawn on top, then saved it. When you click on the box, the text under it can still be selected.",
    "know": [],
    "q1": {
     "a": 1
    },
    "q2": {
     "o": [
      "Submit it. The black box hides the name",
      "Do not submit it. Remove the text itself, export a fresh copy and open that copy to check",
      "Make the black box bigger",
      "Change the file name"
     ],
     "a": 1
    },
    "clue": "What is under the black box? How would you test it?",
    "why": "A cover drawn on top does not remove the text under it. Remove the data itself, export a new copy and check the copy.",
    "rec": [
     "Black box over a name, text still selectable",
     "Hidden data remains",
     "Removed the text, exported a copy and opened it",
     "Workshop AI rule",
     "Checked the exported copy"
    ]
   },
   {
    "tag": "Workshop \u00b7 photo of a job sheet",
    "lab": "THE FILE",
    "ai": "A photo of a job sheet. The customer name is blurred, but the mobile number at the bottom and the vehicle number plate are still clear.",
    "know": [],
    "q1": {
     "a": 0
    },
    "q2": {
     "o": [
      "Use it. The name is hidden",
      "Mask the number and the plate too, export a copy and check the copy",
      "Blur the name a little more",
      "Crop only the top"
     ],
     "a": 1
    },
    "clue": "Which details could still point to one customer?",
    "why": "Masking one detail is not enough. Any visible identifier can point to a person. Mask all of them and check the exported copy.",
    "rec": [
     "Name blurred but number and plate clear",
     "Visible identifier remains",
     "Masked all identifiers, checked the copy",
     "Workshop AI rule",
     "Checked the exported copy"
    ]
   },
   {
    "tag": "Workshop \u00b7 masked job card",
    "lab": "THE FILE",
    "ai": "Names are replaced by \"Person A\" and \"Person B\". The job type and steps are kept. You exported a copy and opened it. The file properties show no name and no author.",
    "know": [],
    "q1": {
     "a": 3
    },
    "q2": {
     "o": [
      "Submit it. Masking makes any document safe",
      "Check that your host rule allows this tool for this task. If it does, follow its steps",
      "Mask it again to be sure",
      "Delete the file"
     ],
     "a": 1
    },
    "clue": "Is a well masked file the same as permission?",
    "why": "The masking looks complete and checked. But masking is not permission. Check the host rule, then follow its steps.",
    "rec": [
     "Masked and checked job card",
     "Masking complete and checked",
     "Checked the host rule before using the tool",
     "Workshop AI rule",
     "Host rule followed"
    ]
   }
  ],
  "he": [
   {
    "tag": "Campus \u00b7 essay draft",
    "lab": "THE FILE",
    "ai": "A student replaced names in an essay draft with initials. The file still has tracked comments and the author name in the file properties.",
    "know": [],
    "q1": {
     "a": 1
    },
    "q2": {
     "o": [
      "Submit it. The names in the text are gone",
      "Do not submit it. Remove the comments and the properties, export a fresh copy and open that copy",
      "Delete only the comments",
      "Rename the file"
     ],
     "a": 1
    },
    "clue": "Where else can a name hide inside a file?",
    "why": "Comments and file properties can carry names. Remove them, export a fresh copy and check the copy.",
    "rec": [
     "Names removed but comments and author remain",
     "Hidden data remains",
     "Removed comments and properties, checked the copy",
     "College AI rule",
     "Checked the exported copy"
    ]
   },
   {
    "tag": "Campus \u00b7 chat screenshot",
    "lab": "THE FILE",
    "ai": "A screenshot of a group chat. The message text is hidden, but the sender's name and phone number remain at the top of the screen.",
    "know": [],
    "q1": {
     "a": 0
    },
    "q2": {
     "o": [
      "Use it. The messages are hidden",
      "Mask the name and the number too, export a copy and check the copy",
      "Make the screenshot smaller",
      "Use only the top half"
     ],
     "a": 1
    },
    "clue": "Which parts of the screen point to a person?",
    "why": "A visible identifier is still there. Mask every identifier, then check the exported copy.",
    "rec": [
     "Messages hidden, name and number visible",
     "Visible identifier remains",
     "Masked everything, checked the copy",
     "College AI rule",
     "Checked the exported copy"
    ]
   },
   {
    "tag": "Campus \u00b7 over-masked problem",
    "lab": "THE FILE",
    "ai": "To be safe, a student replaced every word of a maths word problem with \"XXXX\". The AI now says it cannot tell what to do.",
    "know": [],
    "q1": {
     "a": 2
    },
    "q2": {
     "o": [
      "Keep it. More masking is always safer",
      "Mask only the private parts. Keep the problem, so the AI can help",
      "Use a different AI tool",
      "Type the original and hope for the best"
     ],
     "a": 1
    },
    "clue": "Could the AI help if it cannot read the task?",
    "why": "Too much masking removes the needed content and the task fails. Mask only what is private and keep what the task needs.",
    "rec": [
     "Everything replaced by XXXX",
     "Masking removed the needed content",
     "Masked only the private parts",
     "College AI rule",
     "Task still readable"
    ]
   }
  ]
 },
 {
  "iti": [
   {
    "tag": "Workshop \u00b7 job card note",
    "lab": "THE NOTE",
    "ai": "\"I used AI to draft the customer message. I gave it the job type only. I checked the wording and fixed two lines.\"",
    "know": [],
    "q1": {
     "a": 3
    },
    "q2": {
     "o": [
      "Add one line: \"I am responsible for the final message.\" Then submit",
      "Leave it as it is. The tool is responsible",
      "Delete the note to avoid questions",
      "Add that a classmate is responsible"
     ],
     "a": 0
    },
    "clue": "Check the four parts. Which one is not there?",
    "why": "The note does not say who is responsible. You are responsible for the final work, not the tool.",
    "rec": [
     "Note missing a line on responsibility",
     "Disclosure incomplete",
     "Added that I am responsible",
     "Where my host rule says",
     "Complete disclosure"
    ]
   },
   {
    "tag": "Workshop \u00b7 short note",
    "lab": "THE NOTE",
    "ai": "\"I used AI to help with the job card note. I gave it a made-up job type. I am responsible for the final work.\"",
    "know": [],
    "q1": {
     "a": 2
    },
    "q2": {
     "o": [
      "Add what you changed or checked, in your own words",
      "Add the name of your supervisor",
      "Make the note longer with general words",
      "Leave it as it is"
     ],
     "a": 0
    },
    "clue": "Did you say what you did after the AI replied?",
    "why": "The note does not say what you changed or checked. That part shows that you did not just copy the answer.",
    "rec": [
     "Note missing what I changed or checked",
     "Disclosure incomplete",
     "Added what I changed or checked",
     "Where my host rule says",
     "Complete disclosure"
    ]
   },
   {
    "tag": "Workshop \u00b7 full note",
    "lab": "THE NOTE",
    "ai": "\"Where and how: I asked the AI to suggest a tidy order for the steps. What I gave it: a made-up list of steps, with no customer detail. What I changed or checked: I compared it with the manual and moved two steps. I am responsible for the final work.\"",
    "know": [],
    "q1": {
     "a": 4
    },
    "q2": {
     "o": [
      "Add more detail to make it longer",
      "Put it in the place your host rule names, then submit",
      "Hide it so nobody worries",
      "Ask the AI to rewrite it"
     ],
     "a": 1
    },
    "clue": "Count the four parts.",
    "why": "All four parts are present. A short, plain note is enough. Put it where the host rule asks.",
    "rec": [
     "Note with all four parts",
     "Disclosure complete",
     "Put it where the host rule says",
     "Where my host rule says",
     "Disclosure submitted"
    ]
   }
  ],
  "he": [
   {
    "tag": "Campus \u00b7 AI use box",
    "lab": "THE NOTE",
    "ai": "\"I gave it my own survey notes with no names. I checked the groups against the notes and changed three. I am responsible for the final work.\"",
    "know": [],
    "q1": {
     "a": 0
    },
    "q2": {
     "o": [
      "Add which tool you used and what it helped with",
      "Add a friend's name",
      "Leave it as it is",
      "Delete the box"
     ],
     "a": 0
    },
    "clue": "Does the note say what the AI actually did?",
    "why": "The note does not say where and how AI helped. Name the tool and what it did.",
    "rec": [
     "Note missing where and how AI helped",
     "Disclosure incomplete",
     "Added the tool and what it did",
     "Where the college form says",
     "Complete disclosure"
    ]
   },
   {
    "tag": "Campus \u00b7 group report note",
    "lab": "THE NOTE",
    "ai": "\"I used the College AI Assistant to group my notes. I gave it my notes. I changed and checked the groups. A classmate is responsible if anything is wrong.\"",
    "know": [],
    "q1": {
     "a": 3
    },
    "q2": {
     "o": [
      "Correct it. \"I am responsible, not the tool and not a classmate\"",
      "Leave it. The group shares the blame",
      "Say the tool is responsible",
      "Remove the last line"
     ],
     "a": 0
    },
    "clue": "Who is responsible for the final work?",
    "why": "The note names the wrong person. You are responsible for the work you submit.",
    "rec": [
     "Note names a classmate as responsible",
     "Disclosure wrong",
     "Corrected it to say I am responsible",
     "Where the college form says",
     "Complete disclosure"
    ]
   },
   {
    "tag": "Campus \u00b7 short AI box",
    "lab": "THE NOTE",
    "ai": "\"I used the College AI Assistant to group my notes. I checked the groups and changed three. I am responsible for the final work.\"",
    "know": [],
    "q1": {
     "a": 1
    },
    "q2": {
     "o": [
      "Add what you gave it, such as notes with no names",
      "Add the date only",
      "Leave it as it is",
      "Add a longer story about the tool"
     ],
     "a": 0
    },
    "clue": "Does the note say what went into the tool?",
    "why": "The note does not say what you gave the tool. This shows that no private data went in.",
    "rec": [
     "Note missing what I gave the AI",
     "Disclosure incomplete",
     "Added what I gave it",
     "Where the college form says",
     "Complete disclosure"
    ]
   }
  ]
 },
 {
  "iti": [
   {
    "tag": "Workshop \u00b7 banned task",
    "lab": "THE PLAN",
    "ai": "Rule (made up): \"AI must not be used for the final safety test answers.\" Plan: \"I will mask my name, use the AI and write that I used AI.\"",
    "know": [],
    "q1": {
     "a": 0
    },
    "q2": {
     "o": [
      "Go ahead. The disclosure covers it",
      "Do not use AI for it. Do the test yourself. Tell the instructor if you are unsure",
      "Mask more and use it",
      "Use a different AI tool"
     ],
     "a": 1
    },
    "clue": "What does the rule say about this task?",
    "why": "The rule does not allow this task. Masking does not give permission and disclosure does not fix a ban.",
    "rec": [
     "Rule bans AI for the safety test",
     "Not allowed by the rule",
     "Did not use AI. Told the instructor",
     "Instructor",
     "No AI used"
    ]
   },
   {
    "tag": "Workshop \u00b7 allowed task",
    "lab": "THE PLAN",
    "ai": "Rule (made up): \"AI may be used to draft customer messages. Use the Institute AI Assistant. Give no customer detail. Declare it in the job card note.\" Plan: \"I will draft a message with a made-up job type, using that tool.\"",
    "know": [],
    "q1": {
     "a": 1
    },
    "q2": {
     "o": [
      "Use the named tool, give no customer detail and write the disclosure in the job card note",
      "Use any tool you like",
      "Skip the disclosure",
      "Ask the AI whether it is allowed"
     ],
     "a": 0
    },
    "clue": "Does the rule allow this tool for this task?",
    "why": "The rule allows it with steps. Follow all of them: the named tool, no customer detail, and the disclosure in the right place.",
    "rec": [
     "Rule allows drafting with the named tool",
     "Allowed with steps",
     "Followed all the steps",
     "Workshop AI rule",
     "Disclosure in the job card note"
    ]
   },
   {
    "tag": "Workshop \u00b7 unclear rule",
    "lab": "THE PLAN",
    "ai": "Rule (made up): \"AI may help with notes.\" Plan: \"I will use it for my graded practical report.\" Nobody has said if a report counts as notes.",
    "know": [],
    "q1": {
     "a": 2
    },
    "q2": {
     "o": [
      "Ask the instructor before you use it",
      "Use it and disclose it",
      "Use it and say nothing",
      "Ask a classmate"
     ],
     "a": 0
    },
    "clue": "Does the rule clearly cover a graded report?",
    "why": "The rule is not clear. When you are unsure, ask the person named in the rule before you do anything.",
    "rec": [
     "Rule says notes, plan is a graded report",
     "Not clear. Ask first",
     "Asked the instructor before using it",
     "Instructor",
     "Waiting for an answer"
    ]
   }
  ],
  "he": [
   {
    "tag": "Campus \u00b7 other tool",
    "lab": "THE PLAN",
    "ai": "Rule (made up): \"Only the College AI Assistant may be used.\" Plan: \"I will use a free chat tool on my phone, with masked notes.\"",
    "know": [],
    "q1": {
     "a": 0
    },
    "q2": {
     "o": [
      "Use the free tool. Masking makes it safe",
      "Use the College AI Assistant, or no AI. If you want the other tool allowed, ask the office",
      "Use the free tool and disclose it",
      "Use it on a friend's phone"
     ],
     "a": 1
    },
    "clue": "Which tool does the rule name?",
    "why": "The rule names one tool. Masking does not make another tool allowed. Use the named tool or ask the office.",
    "rec": [
     "Rule names one tool, plan uses another",
     "Not allowed by the rule",
     "Used the named tool or asked the office",
     "College office",
     "Named tool only"
    ]
   },
   {
    "tag": "Campus \u00b7 allowed task",
    "lab": "THE PLAN",
    "ai": "Rule (made up): \"You may use the College AI Assistant to group your own survey notes. Do not enter any student detail. Declare it in the 'AI use' box.\" Plan: \"I will group my own notes, which have no names, and fill in the box.\"",
    "know": [],
    "q1": {
     "a": 1
    },
    "q2": {
     "o": [
      "Follow the rule: use the named tool, no names, and fill in the box",
      "Use any tool",
      "Skip the box",
      "Add real names to get a better answer"
     ],
     "a": 0
    },
    "clue": "Does the rule allow this task and this tool?",
    "why": "The rule allows it with steps. Follow all of them.",
    "rec": [
     "Rule allows grouping my own notes",
     "Allowed with steps",
     "Followed all the steps",
     "College AI rule",
     "Box filled in"
    ]
   },
   {
    "tag": "Campus \u00b7 unclear rule",
    "lab": "THE PLAN",
    "ai": "Rule (made up): silent on AI for a group poster. The group is unsure if sharing a draft with the AI counts.",
    "know": [],
    "q1": {
     "a": 2
    },
    "q2": {
     "o": [
      "Ask the teacher before you use it",
      "Use it and add a note later",
      "Decide by a group vote",
      "Ask the AI if it is allowed"
     ],
     "a": 0
    },
    "clue": "Does the rule say anything about this task?",
    "why": "The rule does not say. When you are unsure, ask the person the rule names. Do not guess.",
    "rec": [
     "Rule silent on a group poster",
     "Not clear. Ask first",
     "Asked the teacher before using it",
     "Teacher",
     "Waiting for an answer"
    ]
   }
  ]
 }
];

  function o1(c,d){return (d&&d.q1&&d.q1.o)||CL[c].o1}
  function o2(c,d){return d.q2.o||CL[c].o2}

  var S={lane:'iti',started:false,cl:[0,1,2,3].map(function(){return {tries:0,max:2,met:false,final:false,used:[],pend:[],rec:null,tag:'',skips:0,begun:false}})};
  var REASONS=['I do not understand the example','The example is not relevant to me','I do not have time now','Other'];

  function $(id){return document.getElementById(id)}
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
  function other(){return S.lane==='iti'?'he':'iti'}
  function pool(c){return D[c][S.lane].concat(D[c][other()])}

  /* ---------- navigation ---------- */
  var slides=[].slice.call(document.querySelectorAll('.slide'));
  var i=0,total=slides.length;
  var back=$('back'),next=$('next'),pos=$('pos'),fill=$('fill');
  function cGate(c){return function(){var s=S.cl[c];return (s.met||s.final)?'':'Finish this drill, or skip it with a reason, before you move on.'}}
  var gates={
    start:function(){return $('consent').checked?'':'Tick the box to confirm the safe-use rules.'},
    c0:cGate(0),c1:cGate(1),c2:cGate(2),c3:cGate(3)
  };
  var gateEl={start:'gate4',c0:'gate5',c1:'gate6',c2:'gate7',c3:'gate8'};
  function onEnter(id){
    var m=/^s(\d)$/.exec(id),n=m?parseInt(m[1],10):0;
    if(n>=5&&n<=8)enterCluster(n-5);
    if(id==='sEvidence')renderResults();
    if(id==='s4')syncLane();
    clearIdle();
  }
  function show(n,push){
    i=Math.max(0,Math.min(total-1,n));
    slides.forEach(function(s,k){s.classList.toggle('on',k===i)});
    back.disabled=i===0;
    next.textContent=i===total-1?'Start over':'Next';
    pos.textContent=(i+1)+' / '+total;
    fill.style.width=((i+1)/total*100)+'%';
    onEnter(slides[i].id);
    window.scrollTo(0,0);after();
    if(push!==false){try{history.replaceState(null,'','#'+(i+1));}catch(e){}}
  }
  back.addEventListener('click',function(){show(i-1)});
  next.addEventListener('click',function(){
    if(i===total-1){try{history.replaceState(null,'','#1');}catch(e){} location.reload();return;}
    var g=slides[i].getAttribute('data-gate');
    if(g){
      var msg=gates[g]();
      if(msg){var m=$(gateEl[g]);m.textContent=msg;m.scrollIntoView({block:'center'});return;}
    }
    show(i+1);
  });
  document.addEventListener('keydown',function(e){
    var t=(e.target.tagName||'').toLowerCase();
    if(t==='input'||t==='select'||t==='textarea'||t==='button')return;
    if(e.key==='ArrowRight')next.click();
    if(e.key==='ArrowLeft'&&i>0)show(i-1);
  });

  /* ---------- tabs ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function(list){
    var g=list.getAttribute('data-tabs');
    var tabs=[].slice.call(list.querySelectorAll('.tab'));
    var panels=[].slice.call(list.parentNode.querySelectorAll('.panel[data-group="'+g+'"]'));
    function pick(k){
      tabs.forEach(function(t,j){t.setAttribute('aria-selected',j===k?'true':'false');t.tabIndex=j===k?0:-1;});
      panels.forEach(function(p,j){p.classList.toggle('on',j===k)});
    }
    tabs.forEach(function(t,k){
      t.addEventListener('click',function(){pick(k)});
      t.addEventListener('keydown',function(e){
        var m=tabs.length;
        if(e.key==='ArrowRight'){e.stopPropagation();pick((k+1)%m);tabs[(k+1)%m].focus();}
        if(e.key==='ArrowLeft'){e.stopPropagation();pick((k+m-1)%m);tabs[(k+m-1)%m].focus();}
      });
    });
    pick(0);
  });

  /* ---------- lane ---------- */
  var laneBtns=[].slice.call(document.querySelectorAll('#laneBox button'));
  function syncLane(){
    laneBtns.forEach(function(b){
      b.setAttribute('aria-pressed',b.getAttribute('data-lane')===S.lane?'true':'false');
      b.disabled=S.started;
    });
    $('laneNote').textContent=S.started
      ?'Your lane is locked because you have started the drills. To change it, press Start over on the last page.'
      :'All examples are fictional. You will see examples from both lanes. Your own lane comes first.';
  }
  laneBtns.forEach(function(b){
    b.addEventListener('click',function(){
      if(S.started)return;
      S.lane=b.getAttribute('data-lane');syncLane();
    });
  });

  /* ---------- idle and error states ---------- */
  var idleT=null,IDLE=window.BOT_IDLE_MS||120000,lastQ=null;
  function clearIdle(){if(idleT){clearTimeout(idleT);idleT=null}}
  function armIdle(c,box){
    clearIdle();
    idleT=setTimeout(function(){
      var b=bubble(box,'bot','Bot');
      b.appendChild(el('p','','Are you still there? Your answers are kept on this page. Press Continue when you are ready.'));
      var go=el('button','btn sm','Continue');go.type='button';
      go.addEventListener('click',function(){go.disabled=true;go.textContent='Continued'});
      b.appendChild(go);
      b.setAttribute('data-idle','1');
    },IDLE);
  }
  ['click','keydown','input','touchstart'].forEach(function(ev){document.addEventListener(ev,function(e){
    if(idleT&&lastQ){armIdle(lastQ.c,lastQ.box)}
  },true)});
  var errbar=$('errbar');
  window.addEventListener('error',function(){errbar.classList.add('on')});
  $('errRetry').addEventListener('click',function(){errbar.classList.remove('on');if(lastQ&&lastQ.redo)lastQ.redo()});

  /* ---------- chat helpers ---------- */
  function bubble(box,who,label){
    var b=el('div','bub '+who);
    b.appendChild(el('span','who',label));
    box.appendChild(b);return b;
  }
  function say(box,text,who){var b=bubble(box,who||'bot',who==='me'?'You':'Bot');b.appendChild(el('p','',text));return b}
  function look(b){b.scrollIntoView({block:'center',behavior:'auto'})}
  function boxOf(c){return $('chat'+c)}

  function updStat(c){
    var s=S.cl[c],e=$('cstat'+c);
    var txt='Not started',cls='cstat';
    if(s.met){txt='Cluster met';cls+=' met'}
    else if(s.final){txt='Not met yet';cls+=' unmet'}
    else if(s.begun){txt='In progress'}
    e.className=cls;e.textContent='Status: '+txt;
  }

  function enterCluster(c){
    var s=S.cl[c];updStat(c);
    if(s.begun)return;
    s.begun=true;S.started=true;updStat(c);
    var box=boxOf(c);
    var b=bubble(box,'bot','Bot');
    b.appendChild(el('p','','Cluster '+(c+1)+' of 4: '+CL[c].t+'.'));
    b.appendChild(el('p','',CL[c].intro));
    b.appendChild(el('p','','I will not show the answer until you have tried. You can ask for Help or skip with a reason at any question.'));
    nextDrill(c,'main');
  }

  function nextDrill(c,mode){
    var s=S.cl[c],p=pool(c);
    if(s.used.length>=p.length)return;
    var d=p[s.used.length];
    s.used.push(d);
    present(c,d,mode);
  }

  function present(c,d,mode){
    var box=boxOf(c);
    var b=bubble(box,'bot',mode==='extra'?'Bot · extra example':(S.cl[c].tries?'Bot · changed example':'Bot'));
    var sc=el('div','scn');
    sc.appendChild(el('span','tag',d.tag));
    if(d.ask){var l=el('p','ln');l.appendChild(el('b','','WHAT WAS ASKED'));l.appendChild(document.createTextNode(d.ask));sc.appendChild(l)}
    if(d.ai){var a=el('p','ln');a.appendChild(el('b','',d.lab||'THE AI REPLY'));a.appendChild(el('span','ai',d.ai));sc.appendChild(a)}
    if(d.record){
      var tb=el('table');
      d.record.forEach(function(r){var tr=el('tr');tr.appendChild(el('th','',r[0]));tr.appendChild(el('td','',r[1]));tb.appendChild(tr)});
      sc.appendChild(tb);
    }
    if(d.know&&d.know.length){
      var k=el('div','ln');k.appendChild(el('b','','WHAT YOU KNOW'));
      var ul=el('ul');d.know.forEach(function(t){ul.appendChild(el('li','',t))});k.appendChild(ul);sc.appendChild(k);
    }
    b.appendChild(sc);
    askQ(c,d,1,mode,{});
  }

  function askQ(c,d,n,mode,ans){
    var box=boxOf(c);
    var b=bubble(box,'bot','Bot');
    b.appendChild(el('p','',(n===1?'Question 1 of 2. ':'Question 2 of 2. ')+(n===1?CL[c].q1:CL[c].q2)));
    var opts=n===1?o1(c,d):o2(c,d);
    var wrap=el('div','opts');wrap.setAttribute('role','group');wrap.setAttribute('aria-label','Choose one answer');
    var btns=[];
    opts.forEach(function(t,k){
      var o=el('button','opt',t);o.type='button';o.setAttribute('aria-pressed','false');
      o.addEventListener('click',function(){
        btns.forEach(function(x){x.disabled=true});
        o.setAttribute('aria-pressed','true');
        ctl.remove();clearIdle();lastQ=null;
        ans[n]=k;
        var me=bubble(box,'me','You');me.appendChild(el('p','',t));
        if(n===1)askQ(c,d,2,mode,ans);else score(c,d,mode,ans);
      });
      btns.push(o);wrap.appendChild(o);
    });
    b.appendChild(wrap);
    var ctl=el('div','ctl');
    var hb=el('button','btn light sm','Help');hb.type='button';
    hb.addEventListener('click',function(){
      var h=bubble(box,'bot','Bot');h.appendChild(el('p','',CL[c].help));
      h.appendChild(el('p','','Pick the answer you can support with a line from the example. If you are not sure, you may skip with a reason.'));look(h);
    });
    var sb=el('button','btn light sm','Skip with a reason');sb.type='button';
    sb.addEventListener('click',function(){
      ctl.textContent='';
      var sk=el('div','skipbox');
      var sel=el('select');sel.setAttribute('aria-label','Reason for skipping');
      REASONS.forEach(function(r){var op=el('option','',r);op.value=r;sel.appendChild(op)});
      var ok=el('button','btn sm','Skip this example');ok.type='button';
      ok.addEventListener('click',function(){
        btns.forEach(function(x){x.disabled=true});ctl.remove();clearIdle();lastQ=null;
        var me=bubble(box,'me','You');me.appendChild(el('p','','Skipped. Reason: '+sel.value));
        skipped(c,d,mode);
      });
      sk.appendChild(sel);sk.appendChild(ok);ctl.appendChild(sk);
    });
    ctl.appendChild(hb);ctl.appendChild(sb);b.appendChild(ctl);
    lastQ={c:c,box:box,redo:function(){askQ(c,d,n,mode,ans)}};
    armIdle(c,box);look(b);
  }

  function flushWhy(c,box,withCurrent){
    var s=S.cl[c];
    s.pend.forEach(function(d){
      var b=bubble(box,'bot','Bot · earlier example');
      b.appendChild(el('p','',d.tag+': '+d.why));
    });
    s.pend=[];
  }
  function actions(c,box,b,canRetry){
    var s=S.cl[c],row=el('div','ctl');
    if(canRetry){
      var r=el('button','btn primary sm','Try a changed example');r.type='button';
      r.addEventListener('click',function(){r.disabled=true;nextDrill(c,'main')});
      row.appendChild(r);
    }else if(s.met&&s.used.length<pool(c).length){
      var x=el('button','btn light sm','Try another example (optional)');x.type='button';
      x.addEventListener('click',function(){x.disabled=true;nextDrill(c,'extra')});
      row.appendChild(x);
    }
    if(row.childNodes.length)b.appendChild(row);
  }

  function skipped(c,d,mode){
    var s=S.cl[c],box=boxOf(c);
    var b=bubble(box,'bot','Bot');
    if(mode==='extra'){b.appendChild(el('p','','No problem. You have already met this drill. Move on when you are ready.'));updStat(c);return}
    s.tries++;s.skips++;
    b.appendChild(el('p','','No problem. A skip is not a failure, but it does not count as met. Here is a clue for next time: '+d.clue));
    if(s.tries<s.max){
      b.appendChild(el('p','','I will give you a changed example.'));
      actions(c,box,b,true);
    }else{
      s.final=true;
      flushWhy(c,box);
      b.appendChild(el('p','',s.max===3?'This drill is not met yet. Review it with your instructor. You can move on.':'This drill is not met yet. You can move on and retry it once from the results page.'));
    }
    updStat(c);look(b);
  }

  function score(c,d,mode,ans){
    var s=S.cl[c],box=boxOf(c);
    var ok1=ans[1]===d.q1.a,ok2=ans[2]===d.q2.a;
    var kind=ok1&&ok2?'ok':(ok1||ok2?'part':'no');
    var b=bubble(box,'bot','Bot');b.className='bub bot fb '+kind;
    if(mode==='extra'){
      b.appendChild(el('p','',kind==='ok'?'Both parts match. '+d.why:'Not this time, and that is fine for an optional example. '+d.why));
      actions(c,box,b,false);look(b);return;
    }
    s.tries++;
    if(kind==='ok'){
      s.met=true;s.rec={tag:d.tag,v:d.rec};
      b.appendChild(el('p','','Your call and your next move both match. '+d.why));
      b.appendChild(el('p','','I have saved one record line for this drill. You will see it on the results page.'));
      if(s.pend.length){flushWhy(c,box)}
      actions(c,box,b,false);
    }else{
      s.pend.push(d);
      if(kind==='part'){
        b.appendChild(el('p','',ok1?'Your call is right. Your next move needs another look.':'Your next move is sensible. Your call needs another look.'));
      }else{
        b.appendChild(el('p','',s.tries<s.max?'Not this time. A new example will give you another go.':'Not this time.'));
      }
      b.appendChild(el('p','','Clue: '+d.clue));
      if(s.tries<s.max){
        b.appendChild(el('p','','I will not show the full answer yet. Try a changed example.'));
        actions(c,box,b,true);
      }else{
        s.final=true;
        b.appendChild(el('p','',s.max===3?'This drill is not met yet. Read the answers below and review it with your instructor.':'This drill is not met yet. Read the answers below. You can retry it once from the results page.'));
        flushWhy(c,box);
      }
    }
    updStat(c);look(b);
  }

  /* ---------- results ---------- */
  function allMet(){return S.cl.every(function(s){return s.met})}
  function renderResults(){
    var box=$('resBox');box.textContent='';
    var met=S.cl.filter(function(s){return s.met}).length;
    var m=el('div','mast'+(met===4?' done':''));
    if(met===4){
      m.appendChild(el('p','big','Mastery reached'));
      m.appendChild(el('p','','You met all 4 drills. Mapped criteria: PC 5.1 to 5.5.'));
    }else{
      m.appendChild(el('p','big','Not yet: '+met+' of 4 drills met'));
      m.appendChild(el('p','','Mastery needs all 4 drills. Each drill must be met on its own. A strong drill does not make up for a weak one. Retry each unmet drill once with a changed example. Mapped criteria: PC 5.1 to 5.5.'));
    }
    box.appendChild(m);
    S.cl.forEach(function(s,c){
      var r=el('div','crow');
      r.appendChild(el('b',s.met?'y':'n',s.met?'Met':(s.final?'Not met yet':'Not done')));
      r.appendChild(el('span','t',(c+1)+'. '+CL[c].t));
      if(!s.met&&s.final&&s.max===2){
        var bt=el('button','btn primary sm','Retry this drill');bt.type='button';
        bt.addEventListener('click',function(){retry(c)});r.appendChild(bt);
      }else if(!s.met&&s.final){
        r.appendChild(el('span','muted','Review with your instructor'));
      }else if(!s.met){
        var g=el('button','btn light sm','Go to drill');g.type='button';
        g.addEventListener('click',function(){show(4+c)});r.appendChild(g);
      }
      box.appendChild(r);
    });
    box.appendChild(el('h3','','Your practice record'));
    var HD=['Drill','Example','What I saw','Kind of data','Safe action','Rule or who to tell','Outcome'];
    var tw=el('div','tw'),tb=el('table','evt'),th=el('thead'),tr=el('tr');
    HD.forEach(function(h){var x=el('th','',h);x.scope='col';tr.appendChild(x)});
    th.appendChild(tr);tb.appendChild(th);
    var body=el('tbody'),any=false;
    S.cl.forEach(function(s,c){
      if(!s.met)return;any=true;
      var t=el('tr');
      [String(c+1)+'. '+CL[c].t,s.rec.tag].concat(s.rec.v).forEach(function(v,k){var td=el('td','',v);td.setAttribute('data-label',HD[k]);t.appendChild(td)});
      body.appendChild(t);
    });
    tb.appendChild(body);tw.appendChild(tb);
    if(any)box.appendChild(tw);else box.appendChild(el('p','muted','No record lines yet. A line appears here when you meet a drill.'));
    box.appendChild(el('p','muted','All examples are fictional. Never type real personal or confidential data into an AI tool. Your work is not saved. If you close this page, it is lost.'));
  }
  function retry(c){
    var s=S.cl[c];s.max=3;s.final=false;updStat(c);
    show(4+c,true);
    var box=boxOf(c);
    var b=say(box,'This is your retry for this drill. It is the last one. The example is new.');
    nextDrill(c,'main');
    look(b);
  }
  function evText(){
    var t=['Practice Bot: Privacy, Disclosure and Ethics (AAI-E-MC3-S03-BOT01)','PC 5.1 to 5.5','Lane: '+(S.lane==='iti'?'ITI trade':'First-year higher education'),
      'Result: '+(allMet()?'Mastery reached':S.cl.filter(function(s){return s.met}).length+' of 4 drills met'),''];
    S.cl.forEach(function(s,c){
      t.push((c+1)+'. '+CL[c].t+': '+(s.met?'Met':(s.final?'Not met yet':'Not done')));
      if(s.met){var v=s.rec.v;t.push('   Example: '+s.rec.tag,'   What I saw: '+v[0],'   Kind of data: '+v[1],'   Safe action: '+v[2],'   Rule or who to tell: '+v[3],'   Outcome: '+v[4])}
    });
    return t.join('\n');
  }
  $('printBtn').addEventListener('click',function(){window.print()});
  $('copyBtn').addEventListener('click',function(){
    var txt=evText(),msg=$('copyMsg');
    function done(){msg.textContent='Copied. Paste it into a document or message.'}
    function fallback(){
      var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';
      document.body.appendChild(ta);ta.select();
      try{document.execCommand('copy');done()}catch(e){msg.textContent='Copy did not work. Use Print instead.'}
      document.body.removeChild(ta);
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,fallback)}else{fallback()}
  });


  /* ================= interface layer: chat dressing, medals, locking, sound. The drill data and scoring above are unchanged. ================= */
  var KEY='saa-lab-sound',actx=null,started=false,muted=false;
  try{muted=localStorage.getItem(KEY)==='off'}catch(e){}
  /* each note: [frequency, start, length, wave, end frequency] */
  var SND={
    tap:[[520,0,.05,'triangle']],
    next:[[440,0,.07,'sine'],[660,.06,.09,'sine']],
    back:[[520,0,.07,'sine'],[350,.06,.09,'sine']],
    correct:[[660,0,.09,'triangle'],[990,.08,.14,'triangle']],
    wrong:[[220,0,.14,'sawtooth',180],[165,.13,.2,'sawtooth',130]],
    flip:[[300,0,.14,'sine',900]],
    reveal:[[500,0,.1,'sine'],[750,.08,.1,'sine'],[1000,.16,.18,'sine']],
    lock:[[180,0,.06,'square'],[120,.07,.09,'square']],
    copy:[[900,0,.04,'square'],[1200,.06,.05,'square']],
    stamp:[[140,0,.12,'square',60]],
    win:[[523,0,.14,'triangle'],[659,.12,.14,'triangle'],[784,.24,.14,'triangle'],[1047,.36,.4,'triangle']]
  };
  function play(name,delay){
    if(muted||!started)return;
    var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    if(!actx)actx=new AC();
    if(actx.state==='suspended')actx.resume();
    var t0=actx.currentTime+(delay||0);
    SND[name].forEach(function(v){
      var o=actx.createOscillator(),g=actx.createGain(),s=t0+v[1];
      o.type=v[3];o.frequency.setValueAtTime(v[0],s);
      if(v[4])o.frequency.exponentialRampToValueAtTime(v[4],s+v[2]);
      g.gain.setValueAtTime(v[3]==='square'||v[3]==='sawtooth'?.04:.1,s);
      g.gain.exponentialRampToValueAtTime(.001,s+v[2]);
      o.connect(g);g.connect(actx.destination);o.start(s);o.stop(s+v[2]+.02);
    });
  }
  function paintSound(){
    var b=$('soundBtn');
    b.setAttribute('aria-pressed',muted?'false':'true');
    b.setAttribute('aria-label',muted?'Sound effects off. Tap to turn on':'Sound effects on. Tap to mute');
    b.querySelector('use').setAttribute('href',muted?'#i-mute':'#i-sound');
  }
  $('soundBtn').addEventListener('click',function(){muted=!muted;try{localStorage.setItem(KEY,muted?'off':'on')}catch(e){}paintSound();play('tap')});
  paintSound();

  function chip(text){var b=el('button','chip',text);b.type='button';return b}

  /* the bot's face changes with the verdict */
  var NS='http://www.w3.org/2000/svg';
  function shape(svg,tag,attrs){var e=document.createElementNS(NS,tag);for(var k in attrs)e.setAttribute(k,attrs[k]);svg.appendChild(e)}
  function face(mood){
    var s=document.createElementNS(NS,'svg');s.setAttribute('class','face-bot');s.setAttribute('viewBox','0 0 36 36');s.setAttribute('aria-hidden','true');
    var col=mood==='ok'?'#4FE0A8':mood==='no'?'#FF8A80':mood==='part'?'#FFC168':'#5B76FF';
    shape(s,'circle',{cx:18,cy:18,r:17,fill:col});
    shape(s,'rect',{x:8,y:11,width:20,height:16,rx:6,fill:'#F6F4EF'});
    shape(s,'circle',{cx:14,cy:17,r:2.2,fill:'#080D24'});shape(s,'circle',{cx:22,cy:17,r:2.2,fill:'#080D24'});
    shape(s,'path',{d:mood==='ok'?'M13 21q5 5 10 0':mood==='no'?'M13 24q5-4 10 0':'M14 23h8',fill:'none',stroke:'#080D24','stroke-width':1.8,'stroke-linecap':'round'});
    return s;
  }

  /* dress each new chat message as the bot adds it */
  function decorate(node){
    if(node.nodeType!==1)return;
    if(node.classList.contains('bub')){
      var mood=['ok','part','no'].filter(function(m){return node.classList.contains(m)})[0];
      if(node.classList.contains('bot')){
        node.insertBefore(face(mood),node.firstChild);
        if(mood){play(mood==='ok'?'correct':'wrong',.05);play('stamp',.3)}
      }
      /* mix the order of the next-move choices, so the answer is not always in the same place */
      var w=node.querySelector('.opts'),q=node.querySelector('p');
      if(w&&q&&q.textContent.indexOf('Question 2')===0){
        var a=[].slice.call(w.children);
        for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t}
        a.forEach(function(o){w.appendChild(o)});
      }
    }
  }
  /* the skip reason becomes tap chips; the hidden dropdown still holds the value */
  function chipSkip(box){
    var sel=box.querySelector('select');if(!sel||sel.classList.contains('sr'))return;
    var wrap=el('div','chips');wrap.setAttribute('role','group');wrap.setAttribute('aria-label','Reason for skipping');
    [].slice.call(sel.options).forEach(function(o){
      var b=chip(o.value);b.setAttribute('aria-pressed',String(sel.value===o.value));
      b.addEventListener('click',function(){sel.value=o.value;[].forEach.call(wrap.children,function(x){x.setAttribute('aria-pressed',String(x===b))});play('tap')});
      wrap.appendChild(b);
    });
    sel.classList.add('sr');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
    box.insertBefore(wrap,sel);
  }
  if(window.MutationObserver){
    [0,1,2,3].forEach(function(c){
      new MutationObserver(function(list){
        list.forEach(function(m){[].forEach.call(m.addedNodes,function(node){
          if(node.parentNode===boxOf(c))decorate(node);
          if(node.nodeType===1&&node.classList.contains('skipbox'))chipSkip(node);
        })});
        refresh();
      }).observe(boxOf(c),{childList:true,subtree:true});
    });
  }

  /* thought starters on the reflection page; typing still works */
  var THOUGHTS=[
    ['Health details, because they hide in notes','Confidential work, because it looks ordinary','People\'s records, because lists feel harmless'],
    ['Names and numbers. I would add the note where the rule says','Money details. I would add it to the job card note or form','Everything private. I would ask where to write it'],
    ['My supervisor or instructor','My project guide or teacher','I need to find out']
  ];
  [].forEach.call($('s10').querySelectorAll('textarea'),function(ta,k){
    var box=el('div','chips');box.setAttribute('role','group');box.setAttribute('aria-label','Thought starters');
    function paint(){[].forEach.call(box.querySelectorAll('[data-v]'),function(x){x.setAttribute('aria-pressed',String(ta.value===x.getAttribute('data-v')))})}
    THOUGHTS[k].forEach(function(v){var b=chip(v);b.setAttribute('data-v',v);b.addEventListener('click',function(){ta.value=v;ta.hidden=false;paint()});box.appendChild(b)});
    var own=chip('Type my own');own.className='chip own';own.addEventListener('click',function(){ta.hidden=!ta.hidden;if(!ta.hidden)ta.focus()});
    ta.addEventListener('input',paint);ta.hidden=true;box.appendChild(own);ta.parentNode.insertBefore(box,ta);paint();
  });

  /* dressing a page after the original code has drawn it */
  var won=false;
  function party(){
    var c=$('confetti'),cols=['#FFC168','#4FE0A8','#5B76FF','#FF8A80','#F6F4EF'];
    for(var k=0;k<60;k++){var p=el('i');p.style.left=Math.random()*100+'%';p.style.background=cols[k%cols.length];p.style.animationDelay=Math.random()*.8+'s';c.appendChild(p)}
    setTimeout(function(){c.textContent=''},3600);
  }
  function shelf(){
    var box=$('resBox'),row=el('div','shelf');
    S.cl.forEach(function(s,c){
      var d=el('div',s.met?'met':(s.final?'unmet':''));
      var use=document.createElementNS(NS,'svg');use.setAttribute('class','ic');use.appendChild(document.createElementNS(NS,'use'));
      use.firstChild.setAttribute('href','#'+['i-never','i-mask','i-speak','i-rule'][c]);
      d.appendChild(use);d.appendChild(el('span','','Drill '+(c+1)));row.appendChild(d);
    });
    box.insertBefore(row,box.firstChild);
  }
  function after(){
    var id=slides[i].id;
    document.body.classList.toggle('intro',id==='s1');
    if(id==='sEvidence'){
      shelf();
      if(allMet()&&!won){won=true;party();play('win',.2)}
    }
    refresh();
  }

  /* locking: Next stays greyed out, and the page's own message says why */
  var flips=[].slice.call(document.querySelectorAll('.flip')),flipped=[];
  function unseen(sl){return [].filter.call(sl.querySelectorAll('.tab'),function(t){return !t.classList.contains('seen')}).length}
  var LOCKS={
    s2:function(){var c=0;for(var k=0;k<flips.length;k++)if(flipped[k])c++;return c<flips.length?'Flip all the cards ('+c+' of '+flips.length+').':''},
    s3:function(){var c=unseen($('s3'));return c?'Open all the tabs. '+c+' to go.':''}
  };
  var shown=false,msgBox=null;
  function refresh(){
    if(!shown)return;
    var sl=slides[i],g=sl.getAttribute('data-gate'),msg='';
    msgBox=null;
    [].forEach.call(sl.querySelectorAll('.tab[aria-selected="true"]'),function(t){t.classList.add('seen')});
    if(g){msg=gates[g]();msgBox=$(gateEl[g])}
    else if(LOCKS[sl.id]){msg=LOCKS[sl.id]();msgBox=$('lk-'+sl.id)}
    if(msgBox&&msgBox.textContent!==msg)msgBox.textContent=msg;
    var lock=!!msg&&i!==total-1;
    next.disabled=lock;
    pos.textContent=(i+1)+' / '+total+(lock?' · Finish the task to continue':'');
    /* on the drill pages the note would cover the answers, so the message stays under the chat */
    var why=$('why');why.hidden=!lock||sl.classList.contains('drill');if(lock&&why.textContent!==msg)why.textContent=msg;
    S.cl.forEach(function(s,c){
      var li=$('track').children[c],cls=s.met?'met':(i===4+c?'cur':(s.final?'unmet':''));
      var label='Drill '+(c+1)+': '+(s.met?'met':(s.final?'not met yet':'not done'));
      if(li.className!==cls)li.className=cls;
      if(li.lastChild.textContent!==label)li.lastChild.textContent=label;
    });
  }
  $('why').addEventListener('click',function(){if(msgBox)msgBox.scrollIntoView({block:'center'})});
  $('startBtn').addEventListener('click',function(){show(1);play('next')});
  flips.forEach(function(f,k){f.addEventListener('click',function(){f.setAttribute('aria-pressed',String(f.getAttribute('aria-pressed')!=='true'));flipped[k]=true;play('flip')})});
  document.addEventListener('click',function(){started=true},true);
  document.addEventListener('keydown',function(e){started=true;if(e.key==='ArrowRight'&&next.disabled&&!/input|select|textarea|button/i.test(e.target.tagName))play('lock')});
  document.addEventListener('click',function(e){
    var t=e.target.closest?e.target.closest('button,input[type=checkbox]'):null;if(!t)return;
    if(t===next)play('next');
    else if(t===back)play('back');
    else if(t.id==='copyBtn')play('copy');
    else if(t.type==='checkbox')play('stamp');
    else if(!t.parentNode||t.parentNode.classList.contains('ctl'))play('reveal');
    else if(t.classList.contains('opt')||t.classList.contains('chip')||t.classList.contains('tab')||t.parentNode.id==='laneBox')play('tap');
  });
  /* these run after the original handlers, so the lock always reflects the latest answer */
  ['click','input','change','focusin'].forEach(function(name){document.addEventListener(name,refresh)});
  shown=true;

  var h=parseInt((location.hash||'').replace('#',''),10);
  show(isNaN(h)||h>4?0:h-1,false);
})();
