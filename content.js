/* SafeWeb Uganda learning content.
   2 pathways x 3 units x (3 lessons + 1 scenario + 1 knowledge check).
   Plain data only: no personal information is collected or stored. */
window.SAFEWEB_CONTENT = {
  pathways: {
    kids: {
      id: "kids",
      name: "Young Digital Explorers",
      short: "Explorers",
      audience: "For children and young internet users",
      page: "kids.html"
    },
    adults: {
      id: "adults",
      name: "Parent and Guardian Academy",
      short: "Academy",
      audience: "For parents, guardians and teachers",
      page: "adults.html"
    }
  },

  units: [
    /* ---------------- KIDS UNIT 1 ---------------- */
    {
      id: "k1", pathway: "kids", number: 1,
      title: "Understanding the Digital World",
      summary: "What the internet is, the trail you leave, and how to be kind online.",
      badge: "k1",
      lessons: [
        {
          title: "What is the internet?", minutes: 3,
          learn: [
            "The internet joins phones, tablets and computers all over the world.",
            "You can use it to learn, play games, watch videos and talk to family.",
            "Most people online are kind. But some people are not who they say they are."
          ],
          lists: [
            { heading: "Your three safety rules", items: [
              "Stop and think before you click or share.",
              "Keep your private things private.",
              "Tell a trusted adult if something feels wrong."
            ] }
          ],
          example: {
            title: "Meet Brian",
            text: "Brian is 10. He uses his aunt's phone to watch a science video for homework. A pop-up says he has won a free phone. Brian stops. He does not tap it. He shows his aunt, and she closes it."
          },
          questions: [
            { q: "What does the internet do?", options: [
              { t: "It joins phones and computers all over the world", ok: true, why: "Yes! That is how you can talk to family far away or watch a video made in another country." },
              { t: "It only works inside your school", why: "The internet is not in just one place. It reaches the whole world." },
              { t: "It is a game for adults only", why: "Children and adults both use the internet to learn and play." }
            ] },
            { q: "Who is a trusted adult?", options: [
              { t: "A parent, guardian or teacher you know well", ok: true, why: "Right. A trusted adult is someone in your real life who keeps you safe." },
              { t: "Anyone online who says they are kind", why: "People online can say anything. A trusted adult is someone you know in real life." },
              { t: "A person who sends you gifts in a game", why: "Gifts from strangers online can be a trick. Tell a trusted adult about them." }
            ] }
          ]
        },
        {
          title: "Your digital footprint", minutes: 3,
          learn: [
            "When you walk on wet ground, your feet leave marks. The internet works the same way.",
            "Every photo, comment and like you post leaves a mark. This trail is called your digital footprint.",
            "Other people can copy, save and share what you post. Even if you delete it, a copy may stay."
          ],
          lists: [
            { heading: "Before you post, ask", items: [
              "Is it true?",
              "Is it kind?",
              "Is it safe to share?"
            ] }
          ],
          example: {
            title: "Meet Amani",
            text: "Amani takes a photo in her school uniform at the school gate. The school name is easy to read. If she posts it, strangers can learn where she is each day. She picks a different photo with no uniform and no name."
          },
          questions: [
            { q: "What is your digital footprint?", options: [
              { t: "The trail of things you post and do online", ok: true, why: "Correct. Your footprint is made of what you post, like and share." },
              { t: "The size of your shoes", why: "Good guess! But this footprint is about what you leave online." },
              { t: "A secret only you can see", why: "Your footprint is often public. Other people can see and copy it." }
            ] },
            { q: "Which photo is safer to post?", options: [
              { t: "A photo of your drawing, with no names in it", ok: true, why: "Yes. It shows your talent but not where you are." },
              { t: "A photo of you at your school gate in uniform", why: "This shows strangers where you are each day." },
              { t: "A photo of your house with the gate number", why: "This shows where you live. Keep it private." }
            ] }
          ]
        },
        {
          title: "Be kind, be fair online", minutes: 3,
          learn: [
            "Treat people online the way you treat them face to face.",
            "Words on a screen can hurt as much as words said out loud.",
            "Ask before you post a photo of a friend. It is their face, so it is their choice.",
            "Take breaks. Play outside, read a book and rest your eyes."
          ],
          lists: [
            { heading: "Good habits", items: [
              "Think before you type.",
              "Do not forward mean jokes or photos.",
              "Stand up for others. Say it is not okay, or tell an adult."
            ] }
          ],
          example: {
            title: "Meet Joel",
            text: "Joel's class group shares a photo of a boy who fell down. Joel does not laugh or share it. He writes, “That is not kind. Let's delete it.” Then he tells his teacher."
          },
          questions: [
            { q: "Your friend looks silly in a photo. What should you do?", options: [
              { t: "Ask your friend before you share it", ok: true, why: "Great. It is their face, so it is their choice." },
              { t: "Post it, because it is funny", why: "It might hurt your friend's feelings. Always ask first." },
              { t: "Send it to the whole class", why: "Many people would see it. Your friend may feel hurt or shy." }
            ] },
            { q: "Why should you take breaks from screens?", options: [
              { t: "To rest, play and spend time with family", ok: true, why: "Yes. Breaks keep your body and mind healthy." },
              { t: "Because the internet runs out", why: "The internet does not run out, but your eyes and body need rest." },
              { t: "Because games are always bad", why: "Games can be fun. Breaks just help you keep a good balance." }
            ] }
          ]
        }
      ],
      scenario: {
        title: "The group chat photo",
        from: "Class 5 group",
        messages: [
          "Haha look at Daniel's face in this photo 😂",
          "Share it with your cousins too!"
        ],
        prompt: "What do you do?",
        choices: [
          { t: "Share it. Everyone else is laughing.", why: "Sharing makes the hurt bigger and the photo spreads further." },
          { t: "Do not share it. Say it is unkind and tell a trusted adult.", best: true, why: "Great choice. You protect Daniel and help stop the bullying." },
          { t: "Save it on your phone just in case.", why: "A saved photo can still be shared later. It is better not to keep it." }
        ]
      },
      check: {
        questions: [
          { q: "Which person is a trusted adult?", why: "A trusted adult is someone you know in real life who keeps you safe.", options: [
            { t: "A teacher you know well", ok: true }, { t: "A new online friend" }, { t: "A pop-up message" } ] },
          { q: "What should you ask before you post?", why: "True, kind and safe: three quick checks before anything goes online.", options: [
            { t: "Is it true, kind and safe?", ok: true }, { t: "Will it get many likes?" }, { t: "Is it the funniest thing?" } ] },
          { q: "A pop-up says you won a free phone. What do you do?", why: "Free prizes in pop-ups are often tricks. Do not tap. Show an adult.", options: [
            { t: "Do not tap it. Show an adult.", ok: true }, { t: "Tap it fast before it goes" }, { t: "Type your name and school" } ] },
          { q: "Can a photo still be online after you delete it?", why: "Someone may have saved or shared a copy before you deleted it.", options: [
            { t: "Yes, someone may have saved a copy", ok: true }, { t: "No, it is gone forever" }, { t: "Only if it was a selfie" } ] }
        ]
      }
    },

    /* ---------------- KIDS UNIT 2 ---------------- */
    {
      id: "k2", pathway: "kids", number: 2,
      title: "Protect Your Secrets",
      summary: "Private information, strong passwords and safe accounts.",
      badge: "k2",
      lessons: [
        {
          title: "What is private information?", minutes: 3,
          learn: [
            "Some facts about you are private. They are like the key to your house.",
            "If a stranger gets them, they could find you, trick you or pretend to be you."
          ],
          lists: [
            { heading: "Keep these private", items: [
              "Your full name and birthday",
              "Your home address and your school",
              "Your phone number",
              "Your passwords and PINs",
              "Photos that show where you live or study"
            ] }
          ],
          example: {
            title: "Meet Sarah",
            text: "A game asks Sarah to make a username. She wants to use SarahNakato2015. That shows her real name and the year she was born. She picks BlueMango77 instead."
          },
          questions: [
            { q: "Which of these is private information?", options: [
              { t: "Your home address", ok: true, why: "Yes. Your address shows where you live, so keep it private." },
              { t: "Your favourite colour", why: "Your favourite colour is fine to share. It does not show where you are." },
              { t: "Your favourite fruit", why: "That is fine to share. It cannot be used to find you." }
            ] },
            { q: "Which username is safest?", options: [
              { t: "BlueMango77", ok: true, why: "Correct. It is fun and shows nothing about who you are." },
              { t: "SarahNakato2015", why: "This shows a real name and a birth year." },
              { t: "Sarah_Kampala_P5", why: "This shows a name, a town and a class." }
            ] }
          ]
        },
        {
          title: "Strong passwords", minutes: 4,
          learn: [
            "A password is like a lock on your account.",
            "A weak lock is easy to break. A strong lock keeps people out."
          ],
          lists: [
            { heading: "How to make a strong password", items: [
              "Make it long. Three random words work well, like MangoRadioCloud.",
              "Add a number or a symbol, like MangoRadioCloud7!",
              "Do not use your name, your birthday or 123456.",
              "Use a different password for each account.",
              "Only share it with your parent or guardian."
            ] }
          ],
          example: {
            title: "Meet Peter",
            text: "Peter's best friend asks for his game password to help him win. Peter says no. Even good friends can share a password by mistake. He keeps it between him and his mum."
          },
          questions: [
            { q: "Which password is the strongest?", options: [
              { t: "MangoRadioCloud7!", ok: true, why: "Yes. It is long, has random words, a number and a symbol." },
              { t: "123456", why: "This is one of the first passwords people guess." },
              { t: "peter2015", why: "Names and birth years are easy to guess." }
            ] },
            { q: "Who can you share your password with?", options: [
              { t: "Your parent or guardian", ok: true, why: "Right. They can help you if you get locked out." },
              { t: "Your best friend", why: "Even good friends can share it by mistake. Keep it private." },
              { t: "Someone who says they work for the game", why: "Real game staff will never ask for your password." }
            ] }
          ]
        },
        {
          title: "Keep your accounts safe", minutes: 3,
          learn: [
            "Your accounts are your own spaces online, like your games, email or school apps.",
            "A few good habits keep them safe."
          ],
          lists: [
            { heading: "Good account habits", items: [
              "Log out when you use a shared phone or school computer.",
              "Ask an adult before you download a new app or game.",
              "If your account does strange things, tell an adult and change your password.",
              "Turn on extra login checks with an adult's help."
            ] }
          ],
          example: {
            title: "Meet Grace",
            text: "Grace uses a computer at the library. When she finishes, she logs out of her email and closes the browser. The next person cannot open her account."
          },
          questions: [
            { q: "You finish using a school computer. What should you do?", options: [
              { t: "Log out of your accounts", ok: true, why: "Yes. Then the next person cannot use your account." },
              { t: "Leave it open for the next person", why: "The next person could read or change your things." },
              { t: "Write your password on a note by the screen", why: "Anyone could read the note and use your account." }
            ] },
            { q: "Your game account sends messages you did not write. What do you do?", options: [
              { t: "Tell an adult and change your password", ok: true, why: "Correct. Someone may be using your account, so act fast." },
              { t: "Ignore it", why: "Someone may be using your account. Act quickly with an adult." },
              { t: "Make a new account and say nothing", why: "The old account could still be used to trick your friends. Tell an adult." }
            ] }
          ]
        }
      ],
      scenario: {
        title: "Free coins offer",
        from: "GameMaster_Official",
        messages: [
          "Hi! You are our lucky player today 🎉",
          "Send me your password and I will add 1,000 free coins to your account!"
        ],
        prompt: "What do you do?",
        choices: [
          { t: "Send the password. Free coins are great!", why: "This is a trick. Real game staff never ask for your password. They want to steal your account." },
          { t: "Do not reply. Block and report the account, then tell an adult.", best: true, why: "Well done. You kept your account safe and helped stop the trick." },
          { t: "Send only half of your password.", why: "Even part of a password helps someone guess the rest. Never share any of it." }
        ]
      },
      check: {
        questions: [
          { q: "Which of these should you keep private?", why: "Your school name tells strangers where to find you.", options: [
            { t: "Your school name", ok: true }, { t: "Your favourite song" }, { t: "Your favourite animal" } ] },
          { q: "Which is a strong password?", why: "Long, random words with a number are hard to guess.", options: [
            { t: "TigerPencilRain9", ok: true }, { t: "password" }, { t: "Your first name" } ] },
          { q: "Someone from “the game team” asks for your password. What is true?", why: "Real game staff never ask for your password.", options: [
            { t: "Real game staff never ask for your password", ok: true }, { t: "You must give it to them" }, { t: "It is fine if they say please" } ] },
          { q: "When should you ask an adult first?", why: "Some apps are not safe or cost money. An adult can check first.", options: [
            { t: "Before you download a new app or game", ok: true }, { t: "Never, all apps are safe" }, { t: "Only after you pay for it" } ] }
        ]
      }
    },

    /* ---------------- KIDS UNIT 3 ---------------- */
    {
      id: "k3", pathway: "kids", number: 3,
      title: "Spot the Danger and Stay Safe",
      summary: "Tricky messages, fake profiles, cyberbullying and where to get help.",
      badge: "k3",
      lessons: [
        {
          title: "Tricky messages and unsafe links", minutes: 4,
          learn: [
            "Some messages are made to trick you. They want you to click a link, share a secret or send money.",
            "These tricks are called scams."
          ],
          lists: [
            { heading: "Warning signs", items: [
              "You won a prize you did not enter.",
              "They tell you to hurry: “Click now!”",
              "They ask for a password, PIN or code.",
              "The sender is someone you do not know.",
              "The message has odd spelling or a strange link."
            ] },
            { heading: "What to do", items: [ "Stop. Do not click. Show a trusted adult." ] }
          ],
          example: {
            title: "Meet Ivan",
            text: "Ivan gets an SMS. It says he has won 500,000 shillings and must send his mum's mobile money PIN. Ivan knows a PIN is secret. He shows the SMS to his mum, and she deletes it."
          },
          questions: [
            { q: "Which is a warning sign of a scam?", options: [
              { t: "It says you won a prize you never entered", ok: true, why: "Yes. You cannot win a game you never played." },
              { t: "A message from your teacher about homework", why: "This is usually normal. If you are not sure, ask an adult." },
              { t: "A birthday wish from your grandma", why: "That is a normal, kind message." }
            ] },
            { q: "A message says, “Click this link now or lose your game!” What should you do?", options: [
              { t: "Stop, do not click, and show an adult", ok: true, why: "Correct. Hurry-up messages are a common trick." },
              { t: "Click it quickly", why: "Scammers rush you so you do not stop to think." },
              { t: "Send it to all your friends", why: "That could trick your friends too." }
            ] }
          ]
        },
        {
          title: "Fake profiles and online strangers", minutes: 4,
          learn: [
            "On the internet, anyone can pretend. A person can use a fake name, a fake age and a fake photo.",
            "Someone who says they are 11 could really be an adult."
          ],
          lists: [
            { heading: "Warning signs from an online stranger", items: [
              "They ask you to keep your chats a secret.",
              "They offer gifts, airtime or money.",
              "They ask for photos of you.",
              "They want to move to a private app.",
              "They ask to meet you in person."
            ] },
            { heading: "If this happens", items: [ "Stop chatting and tell a trusted adult. It is never your fault." ] }
          ],
          example: {
            title: "Meet Esther",
            text: "Esther gets a friend request from “Mia, 11”. Mia's page has only one photo and no friends Esther knows. Esther does not accept. She shows her dad, and he helps her block the account."
          },
          questions: [
            { q: "An online friend says, “Let's keep our chats secret.” What does this mean?", options: [
              { t: "It is a warning sign. Tell a trusted adult.", ok: true, why: "Yes. Safe friends do not ask you to hide things from your family." },
              { t: "They really like you", why: "Safe friends do not ask you to hide things from your family." },
              { t: "You must never tell anyone", why: "You can always tell a trusted adult. You will not be in trouble." }
            ] },
            { q: "Someone you met online asks to meet you at the shops. What should you do?", options: [
              { t: "Say no and tell a trusted adult", ok: true, why: "Correct. Never meet someone you only know online." },
              { t: "Go alone to see if they are nice", why: "They may not be who they say. Never go alone." },
              { t: "Go, but do not tell anyone", why: "This is the most unsafe choice. Always tell a trusted adult." }
            ] }
          ]
        },
        {
          title: "Cyberbullying and getting help", minutes: 4,
          learn: [
            "Cyberbullying is when someone uses phones or the internet to hurt, scare or shame someone again and again.",
            "It can be mean messages, lies, fake accounts or leaving someone out on purpose."
          ],
          lists: [
            { heading: "If it happens to you or a friend", items: [
              "Do not reply or hit back.",
              "Save the messages with a screenshot.",
              "Block the person and report them.",
              "Tell a trusted adult.",
              "In Uganda, you can call Sauti 116 for free."
            ] }
          ],
          example: {
            title: "Meet Musa",
            text: "Someone makes a fake page with Musa's photo and posts mean jokes. Musa wants to write something mean back. Instead, he takes screenshots and tells his teacher. The page gets reported."
          },
          questions: [
            { q: "Someone keeps sending you mean messages. What should you do first?", options: [
              { t: "Do not reply. Save the messages and tell an adult.", ok: true, why: "Yes. Saved messages help adults stop the bullying." },
              { t: "Send mean messages back", why: "Hitting back can make things worse." },
              { t: "Delete everything and say nothing", why: "Saved messages help adults stop the bullying. Do not stay silent." }
            ] },
            { q: "Which number can a child in Uganda call for free to get help?", options: [
              { t: "116", ok: true, why: "Correct. Sauti 116 is the free Uganda Child Helpline." },
              { t: "Any number shown in a pop-up", why: "Pop-up numbers can be scams. Use 116." },
              { t: "An online friend's number", why: "Call 116 or tell a trusted adult you know in real life." }
            ] }
          ]
        }
      ],
      scenario: {
        title: "A new game friend",
        from: "Star_Player_12",
        messages: [
          "You're so good at this game! I'm 12 too 😊",
          "I can send you free airtime. Just send me a photo of you first.",
          "Don't tell your parents about our chats, ok?"
        ],
        prompt: "What do you do?",
        choices: [
          { t: "Send a photo. They seem nice and the airtime is free.", why: "A gift, a secret and a photo request together are big warning signs. Do not send photos." },
          { t: "Stop chatting and send nothing. Tell a trusted adult, then block and report.", best: true, why: "Excellent. Asking for secrets and photos are big warning signs. A trusted adult can help you report it." },
          { t: "Ask them to send their photo first.", why: "Their photo could be fake. The safest step is to stop and tell an adult." }
        ]
      },
      check: {
        questions: [
          { q: "Which is a warning sign from an online stranger?", why: "Safe people do not ask children to keep secrets from their family.", options: [
            { t: "They ask you to keep secrets", ok: true }, { t: "They say “good game”" }, { t: "They play the same game as you" } ] },
          { q: "A message says you won money and asks for a PIN. What is it?", why: "A prize plus a request for a PIN is a scam.", options: [
            { t: "A scam", ok: true }, { t: "A real prize" }, { t: "A message from your school" } ] },
          { q: "What should you do if you are bullied online?", why: "Save, block, report and tell. Do not hit back.", options: [
            { t: "Save the messages, block, report and tell an adult", ok: true }, { t: "Reply with something meaner" }, { t: "Keep it a secret" } ] },
          { q: "Something online makes you scared or upset. Whose fault is it?", why: "It is never your fault. A trusted adult will help you.", options: [
            { t: "It is not your fault. Tell an adult.", ok: true }, { t: "It is your fault" }, { t: "Nobody should know" } ] }
        ]
      }
    },

    /* ---------------- ADULTS UNIT 1 ---------------- */
    {
      id: "a1", pathway: "adults", number: 1,
      title: "Understanding Children's Digital Environment",
      summary: "Where children spend time online, the four Cs of risk, and how to keep them talking.",
      badge: "a1",
      lessons: [
        {
          title: "Where children spend time online", minutes: 4,
          learn: [
            "Children's online lives usually span several spaces: video platforms, online games, messaging apps, social media and school or learning apps. In many homes one shared phone holds several family members' accounts.",
            "Most major social media services set a minimum age of 13 in their terms. Younger children still use them, sometimes through an adult's account, so the age rule alone does not protect them."
          ],
          lists: [
            { heading: "Features that raise risk, whatever the app", items: [
              "Open chat or voice with strangers, common in multiplayer games",
              "Live streaming and video calls",
              "Location sharing and check-ins",
              "Disappearing messages, which make evidence hard to keep",
              "In-app purchases and gifts of game currency"
            ] }
          ],
          example: {
            title: "A family in Mukono",
            text: "Ruth's 9-year-old plays a building game on the family phone. Ruth assumed the game was offline, then noticed a chat window. She sat with her son, set chat to friends only, and they agreed he plays in the sitting room."
          },
          questions: [
            { q: "Which app feature most increases contact risk for a child?", options: [
              { t: "Open chat with players the child does not know", ok: true, why: "Correct. Open chat lets any stranger reach the child directly." },
              { t: "A colourful home screen", why: "Design does not create contact risk. Open chat does." },
              { t: "An offline single-player mode", why: "Offline play removes contact with strangers." }
            ] },
            { q: "What minimum age do most major social media services set in their terms?", options: [
              { t: "13 years", ok: true, why: "Yes. Most major platforms set 13 as the minimum age." },
              { t: "6 years", why: "No major platform sets an age this low for a standard account." },
              { t: "There is never an age limit", why: "Most services do set a minimum age in their terms." }
            ] }
          ]
        },
        {
          title: "Risks and benefits in balance", minutes: 4,
          learn: [
            "The internet gives children real benefits: learning, creativity, friendship and access to help. The aim is to reduce harm, not to remove these benefits.",
            "Researchers often group online risks into four Cs. Naming the type of risk helps you choose the right response.",
            "Risk is not the same as harm. Children who know how to respond, and who feel able to tell an adult, are much better protected."
          ],
          lists: [
            { heading: "The four Cs of online risk", items: [
              "Content: seeing harmful material, such as violent or sexual content",
              "Contact: being approached by adults or peers who mean harm",
              "Conduct: the child's own behaviour or peers' behaviour, such as bullying or oversharing",
              "Contract: commercial exploitation, such as scams, hidden costs or misuse of data"
            ] }
          ],
          example: {
            title: "Using the four Cs",
            text: "An advert promises a free phone if a parent's mobile money number is entered. That is a contract risk. A stranger in a game offering airtime in exchange for photos is a contact risk."
          },
          questions: [
            { q: "A stranger in a game offers a child airtime. Which C is this?", options: [
              { t: "Contact", ok: true, why: "Correct. Someone the child does not know is reaching them directly." },
              { t: "Content", why: "Content risk is about material the child sees, not who approaches them." },
              { t: "Contract", why: "Contract risk is about commercial exploitation, such as scams or hidden costs." }
            ] },
            { q: "What best protects children from harm online?", options: [
              { t: "Knowing how to respond and feeling able to tell an adult", ok: true, why: "Yes. Skills and trust turn risk into a problem that can be handled." },
              { t: "Banning all devices forever", why: "Total bans often push use out of sight, where adults cannot help." },
              { t: "Checking the phone once a year", why: "Occasional checks miss most problems. Ongoing conversation works better." }
            ] }
          ]
        },
        {
          title: "Talking with children about their online lives", minutes: 4,
          learn: [
            "Children tell adults about problems when they expect a calm, helpful response.",
            "A common reason children stay silent is fear of losing the phone or being blamed."
          ],
          lists: [
            { heading: "Habits that keep children talking", items: [
              "Ask open questions, such as “What did you enjoy online today?”",
              "Show interest in their games and apps, and try them together",
              "Agree simple family rules: where devices are used, when they are switched off, what is never shared",
              "Promise that telling you will not lead to punishment",
              "Name other trusted adults they can go to if they cannot come to you"
            ] }
          ],
          example: {
            title: "A conversation that works",
            text: "Mr Okello asks his daughter to teach him her favourite game. While they play, he asks who she chats with. Later that week she tells him about a stranger who asked for her school name."
          },
          questions: [
            { q: "Why do many children hide online problems from adults?", options: [
              { t: "They fear losing their device or being blamed", ok: true, why: "Correct. Removing that fear is the first step to hearing about problems early." },
              { t: "They never meet problems online", why: "Many children meet risks online. Silence is the bigger danger." },
              { t: "Adults already know everything", why: "Adults often do not know what happens online unless children tell them." }
            ] },
            { q: "Which of these is an open question?", options: [
              { t: "What was the best thing you saw online today?", ok: true, why: "Yes. It invites a story, not a yes or no." },
              { t: "Did you break the rules again?", why: "This is closed and sounds like blame." },
              { t: "Are you on that phone?", why: "This is a yes/no question and can sound like a telling-off." }
            ] }
          ]
        }
      ],
      scenario: {
        title: "Something scary online",
        from: "Your child, age 10",
        messages: [
          "Mum, I saw a video on the phone that scared me.",
          "Please don't take the phone away."
        ],
        prompt: "What is your best first response?",
        choices: [
          { t: "Take the phone away so it cannot happen again.", why: "This teaches the child that telling you leads to punishment, so they may stay silent next time." },
          { t: "Stay calm, thank them for telling you, and ask them to show you what happened.", best: true, why: "This keeps them talking. You can then report the video, adjust settings and reassure them." },
          { t: "Tell them they should not have been watching videos.", why: "Blame makes children less likely to come to you again." }
        ]
      },
      check: {
        questions: [
          { q: "Which of these is a “contract” risk?", why: "Contract risks are commercial: scams, hidden costs and data misuse.", options: [
            { t: "A game that pushes hidden in-app purchases", ok: true }, { t: "A classmate posting a mean comment" }, { t: "A violent video" } ] },
          { q: "Which family rule helps most with younger children?", why: "Shared spaces make it natural for adults to notice and help.", options: [
            { t: "Devices are used in shared family spaces", ok: true }, { t: "Devices are used alone at night" }, { t: "No rules are needed" } ] },
          { q: "Why does setting game chat to “friends only” help?", why: "It limits who can contact the child.", options: [
            { t: "It limits contact from strangers", ok: true }, { t: "It makes the game faster" }, { t: "It deletes old messages" } ] },
          { q: "A child tells you about a problem online. What should come first?", why: "Thanks and calm keep children telling you in future.", options: [
            { t: "Thank them and stay calm", ok: true }, { t: "Take away the device" }, { t: "Post about it on social media" } ] }
        ]
      }
    },

    /* ---------------- ADULTS UNIT 2 ---------------- */
    {
      id: "a2", pathway: "adults", number: 2,
      title: "Recognising Online Threats",
      summary: "Cyberbullying, grooming and exploitation, phishing, impersonation and harmful content.",
      badge: "a2",
      lessons: [
        {
          title: "Cyberbullying", minutes: 4,
          learn: [
            "Cyberbullying is repeated, deliberate harm through digital tools. Unlike playground bullying, it can follow a child home, reach a large audience quickly and hide behind anonymous accounts."
          ],
          lists: [
            { heading: "Common forms", items: [
              "Mean or threatening messages",
              "Spreading rumours or edited photos",
              "Fake accounts that pretend to be the child",
              "Deliberately leaving a child out of groups"
            ] },
            { heading: "Signs to watch for", items: [
              "Upset or quiet after using a device",
              "Hiding the screen or deleting apps",
              "Avoiding school or friends",
              "Changes in sleep or appetite"
            ] },
            { heading: "How to respond", items: [
              "Listen and reassure: it is not their fault",
              "Keep evidence: screenshots with dates and usernames",
              "Block and report on the platform",
              "Involve the school when classmates are involved",
              "Do not retaliate online"
            ] }
          ],
          example: {
            title: "A parent in Gulu",
            text: "Akello's son receives anonymous messages calling him names after a football match. His mother screenshots them, reports the account to the platform and meets the class teacher, who identifies the group involved."
          },
          questions: [
            { q: "Which is a likely sign of cyberbullying?", options: [
              { t: "A child seems upset after using the phone and hides the screen", ok: true, why: "Correct. Mood changes linked to device use are a common sign." },
              { t: "A child asks for help with homework", why: "This is ordinary behaviour." },
              { t: "A child plays a game with cousins", why: "Playing with known family is usually low risk." }
            ] },
            { q: "What should you do with bullying messages?", options: [
              { t: "Keep screenshots as evidence, then block and report", ok: true, why: "Yes. Evidence helps the school or platform act." },
              { t: "Delete them immediately", why: "Deleting removes the evidence you may need." },
              { t: "Reply publicly to shame the bully", why: "Retaliation can escalate the situation and expose your child further." }
            ] }
          ]
        },
        {
          title: "Online grooming and exploitation", minutes: 5,
          learn: [
            "Grooming is when someone builds a relationship with a child to gain trust and then exploit or abuse them. Offenders may pretend to be another child and often reach children through games and social media.",
            "In sextortion, an offender threatens to share an image unless the child sends more images or money. Children often feel trapped and ashamed. They need to hear clearly that it is not their fault."
          ],
          lists: [
            { heading: "Warning signs in the pattern", items: [
              "Heavy flattery, attention or gifts such as airtime, game credits or money",
              "Requests to keep the friendship secret",
              "Moving the chat to a private or encrypted app",
              "Turning the child against parents or friends",
              "Requests for images or to meet in person"
            ] },
            { heading: "How to respond", items: [
              "Stay calm and tell the child they are not to blame",
              "Stop contact, but keep the account and chat history",
              "Never pay and never send more images",
              "Never copy, save or forward a sexual image of a child, even as evidence",
              "Report to the police (999 or 112), Sauti 116 and the platform; report abuse images to the IWF Uganda portal"
            ] }
          ],
          example: {
            title: "What a parent noticed",
            text: "Daudi, 13, suddenly had extra airtime and grew secretive about a “friend” from a game. His father asked calmly and learned the friend wanted Daudi to switch apps and keep their chats secret. Together they reported the account."
          },
          questions: [
            { q: "Which is a common sign of grooming?", options: [
              { t: "Gifts and a request to keep the friendship secret", ok: true, why: "Correct. Gifts plus secrecy is a classic pattern." },
              { t: "A teacher posting homework in a class group", why: "This is ordinary school communication." },
              { t: "A cousin sending a birthday message", why: "This is normal family contact." }
            ] },
            { q: "A child is being threatened with an image unless they pay. What is the right step?", options: [
              { t: "Do not pay. Keep the chat history and report to the police and the platform.", ok: true, why: "Yes. Paying usually leads to more demands; reporting can stop the offender." },
              { t: "Pay quickly to make it stop", why: "Paying rarely ends it. Offenders usually come back with more demands." },
              { t: "Forward the image to friends for advice", why: "Never share the image. This spreads the harm and can be a crime." }
            ] }
          ]
        },
        {
          title: "Phishing, impersonation and harmful content", minutes: 4,
          learn: [
            "Families are targeted by scams that copy trusted brands, friends or officials. In Uganda these often involve mobile money, airtime or fake prizes.",
            "Children may also meet violent, sexual, hateful or dangerous content, including risky online challenges. Age ratings and filters help, and so does talking through anything upsetting they see."
          ],
          lists: [
            { heading: "Red flags", items: [
              "Urgency: “act now or lose your account”",
              "Requests for PINs, passwords or one-time codes",
              "Prizes or jobs you never applied for",
              "A “friend” writing from a new number and asking for money",
              "Links that look slightly wrong"
            ] }
          ],
          example: {
            title: "A fake mobile money message",
            text: "An SMS says: “You have received UGX 150,000 by mistake. Please send it back.” The balance has not changed. This is a reversal scam. Check your balance through your provider's official menu before acting."
          },
          questions: [
            { q: "Which is a red flag for phishing?", options: [
              { t: "A message asking for your mobile money PIN", ok: true, why: "Correct. No genuine provider asks for your PIN by message." },
              { t: "A school newsletter with no links", why: "This is low risk." },
              { t: "A contact asking how your day went", why: "This is ordinary conversation." }
            ] },
            { q: "A “friend” messages from a new number asking for money urgently. What should you do?", options: [
              { t: "Call the friend on the number you already know", ok: true, why: "Yes. Checking through a second channel defeats impersonation." },
              { t: "Send the money quickly", why: "Urgency is a pressure tactic. Check first." },
              { t: "Share your PIN so they can withdraw it", why: "Never share your PIN with anyone." }
            ] }
          ]
        }
      ],
      scenario: {
        title: "A threat against your child",
        from: "Your child, age 14",
        messages: [
          "Someone I met in a game has a photo of me.",
          "They say they will send it to my school unless I pay them. I'm scared."
        ],
        prompt: "What do you do?",
        choices: [
          { t: "Pay them quickly so it goes away.", why: "Paying rarely ends it. Offenders usually come back with more demands." },
          { t: "Tell your child it is not their fault. Stop contact, keep the chat history, do not pay, and report to the police and the platform.", best: true, why: "This is the safest response. Your child needs support and the offender needs to be reported. Do not save or share the image itself." },
          { t: "Tell your child they brought this on themselves.", why: "Blame increases shame and silence. The offender is responsible, not the child." }
        ]
      },
      check: {
        questions: [
          { q: "What makes cyberbullying different from playground bullying?", why: "It follows children home and spreads fast to large audiences.", options: [
            { t: "It can follow the child home and spread quickly", ok: true }, { t: "It is never serious" }, { t: "It only happens to adults" } ] },
          { q: "Which is a grooming warning sign?", why: "Secrecy and moving to private apps are core grooming tactics.", options: [
            { t: "Moving the chat to a private app and asking for secrecy", ok: true }, { t: "Playing in a public game lobby" }, { t: "Asking about homework" } ] },
          { q: "In a sextortion case, which action is correct?", why: "Report it, keep the chat history and never pay.", options: [
            { t: "Report it and keep the chat history", ok: true }, { t: "Pay the demand" }, { t: "Delete everything immediately" } ] },
          { q: "A message asks for a one-time code “to verify your account”. What is it most likely to be?", why: "One-time codes are for you alone. Requests for them are phishing.", options: [
            { t: "A phishing attempt", ok: true }, { t: "A routine bank check" }, { t: "A prize notification" } ] }
        ]
      }
    },

    /* ---------------- ADULTS UNIT 3 ---------------- */
    {
      id: "a3", pathway: "adults", number: 3,
      title: "Protecting and Supervising Children Online",
      summary: "Privacy settings, parental controls, safe search and a step-by-step incident response.",
      badge: "a3",
      lessons: [
        {
          title: "Privacy settings and digital footprints", minutes: 4,
          learn: [
            "Most apps are set to share more than a child needs. A few minutes in the settings, done together with the child, removes many of the biggest risks.",
            "Your own posts count too. Photos that parents share build a child's footprint. Avoid school uniforms, full names and locations, and ask older children before you post about them."
          ],
          lists: [
            { heading: "Settings to check together", items: [
              "Account set to private",
              "Who can message, comment or tag: friends only",
              "Location sharing off, including on photos",
              "Friend lists reviewed: only people known in real life",
              "Strong, unique passwords with two-step login"
            ] }
          ],
          example: {
            title: "Before and after",
            text: "Joan's 13-year-old had a public profile showing her school badge. Together they made the account private, removed the badge photo and turned off location tagging."
          },
          questions: [
            { q: "Which setting reduces contact risk most?", options: [
              { t: "Messages from friends only", ok: true, why: "Correct. It stops strangers from messaging the child." },
              { t: "Dark mode", why: "Dark mode changes how the app looks, not who can reach the child." },
              { t: "Larger text", why: "Text size does not affect who can make contact." }
            ] },
            { q: "Which family photo is safest to post?", options: [
              { t: "A photo at home with no names, uniform or location", ok: true, why: "Yes. It shares the moment without identifying details." },
              { t: "A photo in school uniform with the school name", why: "This tells strangers where the child is every weekday." },
              { t: "A photo captioned with the child's full name and class", why: "Full name and class make the child easy to find." }
            ] }
          ]
        },
        {
          title: "Parental controls and safe search", minutes: 4,
          learn: [
            "Parental controls are tools that limit what a device or app can do. They work best as support for conversation, not as a replacement for it.",
            "Filters miss things, and children can find ways around them. Older children need more trust and more conversation, not just tighter controls."
          ],
          lists: [
            { heading: "Common options", items: [
              "Built-in device controls, such as Google Family Link on Android and Screen Time on iPhone",
              "SafeSearch in search engines and restricted mode in video apps",
              "Child-specific apps for young children, such as YouTube Kids",
              "App store age ratings, with adult approval before downloads",
              "Screen-time limits and device-free times, such as meals and bedtime"
            ] }
          ],
          example: {
            title: "Setting up a shared phone",
            text: "Brenda shares her phone with her two children. She sets up a separate child profile, turns on SafeSearch, requires her approval for downloads and keeps the phone charging in the sitting room at night."
          },
          questions: [
            { q: "What is the main limit of parental controls?", options: [
              { t: "They miss things and cannot replace conversation", ok: true, why: "Correct. Controls reduce risk; conversation handles what gets through." },
              { t: "They are illegal in Uganda", why: "Parental controls are ordinary, legal features of devices and apps." },
              { t: "They work perfectly for all ages", why: "No filter is perfect, and older children can often bypass them." }
            ] },
            { q: "Which is a good first step on a shared family phone?", options: [
              { t: "Require approval before apps are downloaded", ok: true, why: "Yes. It stops unsuitable or costly apps arriving unnoticed." },
              { t: "Remove the screen lock", why: "This makes the phone and its accounts easier to misuse." },
              { t: "Share your mobile money PIN with the children", why: "Never share PINs. This exposes your money to scams and mistakes." }
            ] }
          ]
        },
        {
          title: "Responding to online incidents", minutes: 5,
          learn: [
            "When something goes wrong, a calm and structured response protects the child and the evidence. Work through these steps in order."
          ],
          lists: [
            { heading: "A six-step response", ordered: true, items: [
              "Make sure the child is safe, and reassure them",
              "Keep evidence: screenshots of messages, usernames, links and dates (never of sexual images of a child)",
              "Stop contact: block the account",
              "Report to the platform",
              "Bring in others as needed: the school, the police (999 or 112), Sauti 116, the IWF portal for abuse images, CERT.UG for hacked accounts",
              "Follow up on the child's wellbeing in the days after"
            ] }
          ],
          example: {
            title: "A worked case",
            text: "A girl's photo is edited and shared in a school group. Her uncle comforts her, takes screenshots, reports the posts and meets the head teacher. A week later he checks in again; she tells him the group was closed."
          },
          questions: [
            { q: "What should you capture as evidence?", options: [
              { t: "Screenshots of messages, usernames and dates", ok: true, why: "Correct. These help platforms, schools and police act." },
              { t: "Copies of any sexual image of the child", why: "Never copy such images. Report where they are instead." },
              { t: "Nothing; just delete the app", why: "Without evidence it is harder to stop the person responsible." }
            ] },
            { q: "Where can people in Uganda report online child sexual abuse images?", options: [
              { t: "The IWF Uganda reporting portal", ok: true, why: "Yes. It is the dedicated, confidential reporting route for these images." },
              { t: "The child's classmates", why: "Children should never be asked to handle this." },
              { t: "A social media comment section", why: "Posting publicly spreads harm. Use the reporting portal." }
            ] }
          ]
        }
      ],
      scenario: {
        title: "An edited photo at school",
        from: "Class parents' group",
        messages: [
          "Has anyone seen the edited picture of your child going around the P6 group?",
          "It's being shared a lot."
        ],
        prompt: "What do you do first?",
        choices: [
          { t: "Post an angry message in the group naming the children you suspect.", why: "Public retaliation can escalate things and expose your child further." },
          { t: "Comfort your child, screenshot the posts, report them to the platform and contact the school.", best: true, why: "This protects your child, keeps evidence and brings in the people who can stop it." },
          { t: "Ignore it. It will die down.", why: "Without action the image can keep spreading, and your child may feel unsupported." }
        ]
      },
      check: {
        questions: [
          { q: "Which setting should a child's account usually have?", why: "Private with friends-only messages limits who can reach the child.", options: [
            { t: "Private, with messages from friends only", ok: true }, { t: "Public, so anyone can follow" }, { t: "Location always on" } ] },
          { q: "What is SafeSearch for?", why: "It filters explicit results from search engines.", options: [
            { t: "Filtering explicit search results", ok: true }, { t: "Speeding up the internet" }, { t: "Blocking all videos" } ] },
          { q: "What is the first step when an incident happens?", why: "Safety and reassurance come before anything else.", options: [
            { t: "Make sure the child is safe and reassured", ok: true }, { t: "Post about it online" }, { t: "Delete all the child's accounts" } ] },
          { q: "Why follow up in the days after an incident?", why: "The effects on a child can last well after the event.", options: [
            { t: "Effects on the child's wellbeing can last", ok: true }, { t: "To punish the child" }, { t: "It is not needed" } ] }
        ]
      }
    }
  ],

  badges: [
    { id: "first-lesson", icon: "👣", name: "First steps", desc: "Finish your first lesson." },
    { id: "k1", icon: "🌍", name: "Web Wanderer", desc: "Pass the Unit 1 check in Young Digital Explorers." },
    { id: "k2", icon: "🔐", name: "Secret Keeper", desc: "Pass the Unit 2 check in Young Digital Explorers." },
    { id: "k3", icon: "🔎", name: "Danger Spotter", desc: "Pass the Unit 3 check in Young Digital Explorers." },
    { id: "a1", icon: "🧭", name: "Digital Guide", desc: "Pass the Unit 1 check in the Parent and Guardian Academy." },
    { id: "a2", icon: "🚨", name: "Threat Spotter", desc: "Pass the Unit 2 check in the Parent and Guardian Academy." },
    { id: "a3", icon: "🛡️", name: "Safety Guardian", desc: "Pass the Unit 3 check in the Parent and Guardian Academy." },
    { id: "smart-chooser", icon: "🧠", name: "Smart Chooser", desc: "Pick the safest answer in three scenario challenges." },
    { id: "sharp-mind", icon: "⭐", name: "Sharp Mind", desc: "Score 4 out of 4 on any knowledge check." },
    { id: "explorer-grad", icon: "🎓", name: "Young Digital Explorer", desc: "Finish every lesson, scenario and check for children." },
    { id: "academy-grad", icon: "🏅", name: "Academy Graduate", desc: "Finish every lesson, scenario and check for adults." }
  ],

  xp: { lesson: 10, firstTryCorrect: 5, scenarioBest: 15, checkCorrect: 5, checkPass: 20 },
  passMark: 3
};
