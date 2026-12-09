/* Emergency library data. Kept separate from the artifact catalogue by design. */
window.BUREAU_EMERGENCIES = [
  {
    id: "usb-seven-attempts",
    ref: "BUE-TECH-001",
    title: "The Seven-Attempt USB Incident",
    short: "A connector has been presented to a port from seven confidently incorrect directions.",
    category: "Technology",
    severity: "Low inconvenience",
    icon: "↻",
    featured: true,
    intro: "A USB plug has failed to enter its port after repeated attempts. The operator now suspects the port, the laws of geometry, or a coordinated conspiracy among household electronics.",
    trigger: "Repeatedly approaching the port without pausing to inspect the connector; poor visibility; trying to insert the plug while looking at it from an awkward angle; or assuming that the previous attempt must have been correct because it was made with conviction.",
    response: [
      { title: "Stop the sequence", body: "Withdraw the connector and pause. Do not apply more force just to make the seventh attempt feel decisive.", why: "Repeated pressure can bend or damage the connector or port. A pause also breaks the unhelpful cycle of repeating the same movement." },
      { title: "Identify the connector", body: "Look at the metal end and the port. Check whether it is USB-A, USB-C, Micro-USB, or another connector type. USB-C is reversible; USB-A and many older connectors are not.", why: "Different connector shapes have different orientation requirements. A reversible connector that will not fit may indicate a different issue." },
      { title: "Match the shape and orientation", body: "Use the internal plastic tongue, the shape of the opening, and any visible marking to align the plug. Turn a non-reversible plug over once if the first orientation does not match.", why: "The connector's physical profile is a more reliable guide than memory of the previous attempt." },
      { title: "Try gently, once", body: "Keep the plug straight and apply light pressure. It should begin to enter without being forced. If it does not, stop and inspect for obstruction, damage, or a mismatched connector.", why: "A correctly aligned plug normally engages smoothly. Resistance is a reason to reassess, not to increase force." }
    ],
    avoid: ["Do not force the plug or wiggle it aggressively.", "Do not insert tools into the port to clear it.", "Do not keep trying if the connector or port looks bent, cracked, or damaged."],
    reasoning: "This incident is usually caused by a combination of limited visual feedback and motor habit. After several failed attempts, people often repeat the same movement with greater confidence rather than collecting new information. The connector has no knowledge of this confidence and remains unswayed.",
    prevention: "Improve the viewing angle, identify the connector before approaching the port, and treat resistance as useful information. If the connection still fails, check the device manual or ask someone familiar with the equipment.",
    level: "Everyday troubleshooting",
    visual: "usb"
  },
  {
    id: "goose-sandwich",
    ref: "BUE-WLD-014",
    title: "The Goose Has Acquired Your Sandwich",
    short: "A local waterfowl has made an unscheduled claim upon a packed lunch.",
    category: "Wildlife encounters",
    severity: "Moderate inconvenience",
    icon: "G",
    featured: true,
    intro: "A goose has taken, intercepted, or otherwise acquired a sandwich belonging to a human. The human may feel wronged. The goose appears to regard the matter as concluded.",
    trigger: "An accessible food item, a goose accustomed to people, nesting or territorial behavior, or the unfortunate assumption that a bird will respect ordinary lunch ownership conventions.",
    response: [
      { title: "Release the sandwich dispute", body: "Do not chase the goose, grab at the sandwich, corner it, or try to pull the food away. Give the bird space and calmly move away.", why: "Trying to retrieve food can turn a brief theft into a defensive encounter. A sandwich is replaceable; a goose's personal space is best respected." },
      { title: "Keep a respectful distance", body: "Walk around the bird rather than between it and a nest, goslings, or a route it is guarding. Keep children and pets away. Do not feed it more food.", why: "Geese can act defensively, especially when protecting young or territory. Feeding them can encourage unwanted approaches." },
      { title: "Choose a different lunch location", body: "Move to an area away from the geese before unpacking replacement food. Use a closed bag or container to keep food inaccessible.", why: "Removing the food opportunity reduces repeat visits and avoids teaching wildlife that approaching people produces snacks." },
      { title: "Respond appropriately to contact", body: "If someone is bitten, scratched, or injured, move away first, wash the affected area with soap and clean water, and tell a responsible adult. Seek medical advice for a significant injury or signs of infection.", why: "The priority changes from lunch recovery to ordinary wound care and appropriate help." }
    ],
    avoid: ["Do not hit, kick, chase, or corner the goose.", "Do not attempt a tug-of-war over the sandwich.", "Do not feed wildlife to distract it."],
    reasoning: "Geese are opportunistic foragers. A visible, unattended sandwich is simply an unusually convenient food source. Defensive behavior can also occur around nests or young. The goose is not necessarily making a moral statement about your lunch choices.",
    prevention: "Keep food packed away until needed, eat at a respectful distance from wildlife, and follow local park rules. A sandwich consumed indoors is a sandwich with a dramatically improved security posture.",
    level: "Wildlife awareness",
    visual: "goose"
  },
  {
    id: "twenty-in-sink",
    ref: "BUE-HOME-020",
    title: "A Twenty-Dollar Bill Has Entered the Sink",
    short: "Currency has descended into a plumbing fixture, possibly with the assistance of gravity.",
    category: "Household mishaps",
    severity: "Low inconvenience",
    icon: "$",
    featured: true,
    intro: "A twenty-dollar bill has fallen into a sink. The water may still be running, the drain may be open, and the bill may be visible or may have disappeared into the plumbing system.",
    trigger: "A bill placed near the basin, a damp counter, an open drain, or a hand movement that has exceeded the available friction budget.",
    response: [
      { title: "Stop the water", body: "Turn off the faucet. If the bill is visible in the basin, prevent it from being carried toward the drain.", why: "Additional water can move the bill out of reach and make the situation harder to assess." },
      { title: "Check the drain safely", body: "Look into the basin from above. If the bill is simply resting in the sink, retrieve it. Do not put your hand into a garbage disposal or reach blindly into a drain.", why: "A visible object in the basin is different from an object inside plumbing. Blind reaching creates unnecessary risk." },
      { title: "If it has entered the drain, stop", body: "Do not run a garbage disposal, use chemical drain cleaner, or disassemble plumbing. Tell the person responsible for the home and ask a qualified adult or plumber for help if retrieval is worthwhile.", why: "Improvised attempts can damage plumbing, expose someone to sharp or contaminated material, or make the bill harder to recover." },
      { title: "Dry recovered currency", body: "If the bill is wet, place it flat on a clean absorbent surface and let it air-dry. Keep it away from direct heat. Once dry, check that it is intact.", why: "Gentle air-drying avoids unnecessary heat damage and helps preserve the paper." }
    ],
    avoid: ["Never reach into a garbage disposal.", "Do not run the disposal to see whether the bill is still there.", "Do not pour drain chemicals into the sink to retrieve money."],
    reasoning: "The sink is designed to move water away, and a light banknote can travel with it. The incident is generally a matter of placement, moisture, and gravity rather than a failure of the currency system.",
    prevention: "Keep cash, receipts, and other lightweight items away from the edge of wet counters. Close the drain stopper while washing small objects nearby.",
    level: "Household recovery",
    visual: "sink"
  },
  {
    id: "accidental-wave",
    ref: "BUE-SOC-007",
    title: "The Wave Was Intended for Someone Behind You",
    short: "A greeting has been delivered to an unintended recipient, who may now be equally confused.",
    category: "Social misfires",
    severity: "Negligible",
    icon: "H",
    featured: false,
    intro: "You waved at someone who was actually greeting a person behind you. The recipient may have waved back, looked puzzled, or now believes you know each other.",
    trigger: "Peripheral vision, crowded spaces, ambiguous eye contact, and the human tendency to assume a gesture is addressed to the nearest available human-shaped participant.",
    response: [
      { title: "Do not escalate the gesture", body: "Lower your hand naturally. A small acknowledging smile or nod is enough if eye contact continues.", why: "A brief, calm response lets the interaction conclude without creating a second incident." },
      { title: "Continue what you were doing", body: "Return to your previous activity. You do not need to explain the entire chain of mistaken visual assumptions.", why: "Most people quickly forget small social misfires. Extending the moment can make it feel larger than it was." },
      { title: "If they speak to you, be ordinary", body: "A simple 'Sorry, I thought you were waving at me' is sufficient. Then let the conversation move on.", why: "A short clarification resolves the ambiguity without assigning blame to anyone." }
    ],
    avoid: ["Do not pretend the wave was a complex signal.", "Do not accuse the other person of waving incorrectly.", "Do not spend the next hour replaying the event as if it were a tribunal hearing."],
    reasoning: "People are tuned to notice social signals, but a wave contains little information about its intended recipient. The brain makes a quick prediction from gaze direction, proximity, and context. Sometimes the prediction is wrong. This is a routine limitation, not a character defect.",
    prevention: "Look for direct eye contact or a clearly directed gesture before waving enthusiastically. Alternatively, accept that greetings are low-stakes experiments with occasional false positives.",
    level: "Social recovery",
    visual: "wave"
  },
  {
    id: "wrong-group-text",
    ref: "BUE-DIG-009",
    title: "The Message Went to the Wrong Group Chat",
    short: "A message has arrived in a conversation for which it was not intended.",
    category: "Digital mishaps",
    severity: "Variable",
    icon: "#",
    featured: false,
    intro: "A message was sent to the wrong group chat. It may be harmless, embarrassing, or contain information that should not have been shared with that audience.",
    trigger: "Similar chat names, notification-driven replies, a quick tap, or switching conversations without checking the recipient list.",
    response: [
      { title: "Pause before sending another message", body: "Check which group received it and consider whether the message contained private, sensitive, or potentially harmful information.", why: "A rushed second message can create more confusion or expose additional information." },
      { title: "Use the app's built-in controls", body: "If the app offers a delete or unsend option, use it promptly when appropriate. Remember that recipients may already have seen notifications or saved a copy.", why: "Deletion can reduce further exposure, but it cannot guarantee that nobody saw the message." },
      { title: "Clarify briefly if it is harmless", body: "For an ordinary mistaken message, send a short correction such as 'Sorry, wrong chat' and stop there.", why: "A concise clarification is usually enough. Elaborate explanations are rarely necessary." },
      { title: "Get help for sensitive disclosures", body: "If the message exposed someone's private information, a password, account details, or a safety concern, tell a trusted adult or the appropriate account owner promptly. Change exposed credentials through the official service when relevant.", why: "The right response depends on what was disclosed. A trusted person can help limit harm without spreading the information further." }
    ],
    avoid: ["Do not forward the message to more people to explain it.", "Do not assume deleting it means nobody saw it.", "Do not share passwords or verification codes in group chats."],
    reasoning: "Messaging interfaces make switching between conversations fast, while names, icons, and notification previews can look similar. Speed helps communication but also increases the chance of sending to the wrong audience.",
    prevention: "Check the recipient name before sending anything personal. Give important messages a final recipient-and-content check, especially when replying from notifications.",
    level: "Digital privacy",
    visual: "chat"
  },
  {
    id: "printer-jam",
    ref: "BUE-OFF-004",
    title: "The Printer Has Captured a Sheet of Paper",
    short: "A printer has stopped while retaining part of a document in its internal paper path.",
    category: "Technology",
    severity: "Low inconvenience",
    icon: "P",
    featured: false,
    intro: "A printer reports a paper jam or has stopped with a sheet visibly caught in its paper path. The document is incomplete, and the printer has adopted a position of procedural silence.",
    trigger: "Paper loaded unevenly, damp or curled sheets, overfilled trays, debris, or rollers that cannot feed a sheet cleanly.",
    response: [
      { title: "Read the printer's displayed instructions", body: "Check the screen or indicator lights and identify the panel the manufacturer says to open. If the printer is smoking, unusually hot, or making alarming electrical noises, stop using it and get help instead.", why: "Different printers have different paper paths and access points. The model's instructions are safer than guessing." },
      { title: "Open only the intended access panel", body: "Follow the indicated steps. If the printer has been operating and an internal area is hot, allow it to cool as the manual directs.", why: "Some printer components can become hot during operation, and forcing an unlisted panel can cause damage." },
      { title: "Remove visible paper gently", body: "Use both hands where possible and pull slowly in the direction recommended by the manufacturer. Stop if the paper tears or will not move without force.", why: "A torn scrap left inside can cause another jam. Pulling against rollers can damage the paper path." },
      { title: "Close panels and test", body: "Check for loose scraps, close the access panel fully, reload paper neatly, and follow the printer's reset instructions. If the error remains, ask for help or consult the model-specific manual.", why: "The printer needs its covers and sensors returned to their normal positions before it can resume operation." }
    ],
    avoid: ["Do not insert knives, scissors, or other tools into the paper path.", "Do not yank paper that is firmly stuck.", "Do not ignore smoke, burning smells, or abnormal heat."],
    reasoning: "Printers rely on rollers and sensors to move paper through a narrow path. A skewed sheet or an uneven stack can interrupt that sequence. The machine is not being difficult on purpose, although its timing may suggest otherwise.",
    prevention: "Keep paper dry and flat, avoid overfilling the tray, align the guides to the paper width, and use the paper type specified for the printer.",
    level: "Equipment troubleshooting",
    visual: "printer"
  },
  {
    id: "popcorn-smoke",
    ref: "BUE-KIT-011",
    title: "The Popcorn Has Activated the Smoke Alarm",
    short: "A snack preparation process has produced more smoke than the kitchen requested.",
    category: "Household mishaps",
    severity: "Safety concern",
    icon: "!",
    featured: false,
    intro: "A microwave popcorn bag has overheated and smoke has triggered an alarm. The situation may be merely smoky, but any visible flame or spreading fire must be treated as a real emergency.",
    trigger: "Cooking time that is too long, a microwave with different power than expected, an unattended cycle, or a bag that has exceeded its instructions.",
    response: [
      { title: "Stop the heating if it is safe", body: "Turn off the microwave. If there is flame inside, keep the microwave door closed. Do not open it to investigate.", why: "Keeping the door closed can help contain a small fire inside the appliance. Do not put yourself in the path of smoke or flame." },
      { title: "Get people to safety", body: "Tell others nearby. If smoke is building, flames are visible outside the appliance, or you are unsure whether the situation is controlled, leave the building and contact emergency services from a safe place.", why: "People matter more than the appliance or snack. Never stay in a smoky area to save food or belongings." },
      { title: "Do not restart the appliance", body: "Once the area is safe and the situation has been handled, do not use the microwave again until it has been checked and cleaned according to its manual. Ask an adult for help.", why: "Burnt residue or damage may create further problems if the appliance is used again." }
    ],
    avoid: ["Do not open the microwave door if there is a flame inside.", "Do not throw water into an appliance fire.", "Do not remain in a smoke-filled room to investigate."],
    reasoning: "Microwave popcorn has a narrow cooking window. Once enough moisture has escaped, the contents can overheat quickly. The smoke alarm is not criticizing the recipe; it is warning that the environment may be unsafe.",
    prevention: "Follow the package directions, stay nearby, stop when the popping slows as directed, and adjust for the microwave's power. Never leave food heating unattended.",
    level: "Safety first",
    visual: "microwave"
  }
];

/* Artifact catalogue: intentionally independent from the emergency library. */
window.BUREAU_ARTIFACTS = [
  { id: "spoon-report", ref: "BUE-AR-001", title: "The Spoon Report", subtitle: "Why the spoon remains important", description: "A formal inquiry into the functional, cultural, and domestic significance of the spoon. Includes findings, duties, failure conditions, and an official determination.", file: "The_Spoon_Report.pdf", format: "PDF", size: "2 pages", kind: "report", tag: "Domestic research" },
  { id: "toaster-certificate", ref: "BUE-AR-002", title: "Toaster Operator Certificate", subtitle: "An entirely honorary qualification", description: "A printable certificate acknowledging your introduction to the ordinary operation of a domestic toaster. Space is provided for the distinguished operator's name.", file: "Toaster_Operator_Certificate.pdf", format: "PDF", size: "1 page", kind: "certificate", tag: "Official-looking paperwork" },
  { id: "average-rock", ref: "BUE-AR-003", title: "The Average Rock", subtitle: "A wallpaper of exceptional mediocrity", description: "A 1920 x 1080 desktop wallpaper featuring a remarkably ordinary rock. It has not requested recognition.", file: "The_Average_Rock_1920x1080.png", format: "PNG", size: "1920 x 1080", kind: "image", tag: "Desktop decoration" },
  { id: "box-dossier", ref: "BUE-AR-017", title: "The Cardboard Box Dossier", subtitle: "17 pages of structural consideration", description: "A seventeen-page technical examination of corrugated cardboard: anatomy, material, geometry, closure, stacking, inspection, failure modes, and final determination.", file: "The_Cardboard_Box_Dossier_17_Pages.pdf", format: "PDF", size: "17 pages", kind: "report", tag: "Technical documentation" }
];
