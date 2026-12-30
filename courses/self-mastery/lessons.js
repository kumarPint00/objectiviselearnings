// Original educational curriculum. Stable IDs; append rather than reorder.
const extraLab = {
  "key": "objectiveSelfMastery.v1",
  "models": [
    {
      "id": 1,
      "group": "Identity",
      "title": "Self-concept",
      "meaning": "Self-concept is your organized understanding of who you are, including abilities, roles and traits. It is shaped by experiences and feedback and can evolve when new evidence contradicts an old identity.",
      "scenario": "You label yourself a bad speaker after one awkward presentation.",
      "correct": "Describe specific skills and observations instead of a global identity label.",
      "incorrect": "Treat one performance as proof of an unchangeable character.",
      "why": "A flexible identity permits targeted learning instead of turning a setback into a verdict.",
      "limits": "Positive labels alone do not replace practice or evidence.",
      "exercise": "List three identity beliefs, evidence for each and one skill you can develop.",
      "steps": [
        "Experience",
        "Identity belief",
        "Evidence check",
        "Update"
      ],
      "prompt": "Coach me through this reflection on Self-concept. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: List three identity beliefs, evidence for each and one skill you can develop.",
      "risk": "A single performance becomes a global identity judgment."
    },
    {
      "id": 2,
      "group": "Identity",
      "title": "Self-image",
      "meaning": "Self-image is the mental picture you hold of yourself, including perceived appearance, competence and social presence. It can diverge from how others see you and may be influenced by selective attention.",
      "scenario": "You avoid a video meeting because you think you look unprofessional.",
      "correct": "Use a neutral description and assess whether your communication serves its purpose.",
      "incorrect": "Judge your whole worth from how one camera angle looks.",
      "why": "Separating appearance from worth and performance reduces overgeneralization.",
      "limits": "Do not use body comparison or appearance tracking as a measure of human value.",
      "exercise": "Write one neutral observation, one valued quality and one action unrelated to appearance.",
      "steps": [
        "Perception",
        "Interpretation",
        "Neutral description",
        "Action"
      ],
      "prompt": "Coach me through this reflection on Self-image. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Write one neutral observation, one valued quality and one action unrelated to appearance.",
      "risk": "Appearance concerns may crowd out the purpose of communication."
    },
    {
      "id": 3,
      "group": "Identity",
      "title": "Core beliefs",
      "meaning": "Core beliefs are broad assumptions about self, others and the world. They can influence attention and interpretations automatically. Test a belief with a balanced set of examples instead of forcing a positive replacement.",
      "scenario": "You believe asking for help proves incompetence.",
      "correct": "Compare situations where asking for help improved everyone's work.",
      "incorrect": "Avoid help to protect the belief.",
      "why": "Examining counterexamples makes a rigid assumption more testable and nuanced.",
      "limits": "Some beliefs reflect real conditions; changing them does not remove structural barriers.",
      "exercise": "Write one belief, its evidence, counterevidence and a more precise alternative.",
      "steps": [
        "Belief",
        "Selective attention",
        "Counterevidence",
        "Revision"
      ],
      "prompt": "Coach me through this reflection on Core beliefs. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Write one belief, its evidence, counterevidence and a more precise alternative.",
      "risk": "Avoiding help may preserve an assumption and impede learning."
    },
    {
      "id": 4,
      "group": "Identity",
      "title": "Personal narratives",
      "meaning": "Personal narratives are the stories through which people connect life events into a sense of continuity and meaning. Retelling can highlight different interpretations without changing what happened.",
      "scenario": "You tell yourself that a failed business proves your career has been wasted.",
      "correct": "Retell it using facts, lessons, uncertainty and next choices.",
      "incorrect": "Erase the mistake or turn it into proof that you always fail.",
      "why": "A balanced story recognizes losses while allowing agency in future chapters.",
      "limits": "You need not find a positive meaning in every painful event.",
      "exercise": "Write the same event as a factual account and as a future-oriented learning story.",
      "steps": [
        "Event",
        "Story",
        "Alternative angle",
        "Next chapter"
      ],
      "prompt": "Coach me through this reflection on Personal narratives. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Write the same event as a factual account and as a future-oriented learning story.",
      "risk": "A one-sided story can obscure skills, uncertainty and options."
    },
    {
      "id": 5,
      "group": "Identity",
      "title": "Self-efficacy",
      "meaning": "Self-efficacy is belief in your ability to perform a particular task, not general self-esteem. Mastery experiences, feedback and achievable challenges can change this belief and influence persistence.",
      "scenario": "You doubt you can learn a new programming language.",
      "correct": "Complete a small task and use the result to calibrate your confidence.",
      "incorrect": "Wait for complete confidence before starting.",
      "why": "Specific successful practice provides evidence about capability.",
      "limits": "Confidence can be inaccurate; combine it with actual performance.",
      "exercise": "Estimate confidence for one task before doing it, record the outcome and revise your estimate.",
      "steps": [
        "Task belief",
        "Small attempt",
        "Feedback",
        "Calibrated confidence"
      ],
      "prompt": "Coach me through this reflection on Self-efficacy. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Estimate confidence for one task before doing it, record the outcome and revise your estimate.",
      "risk": "Waiting for certainty removes opportunities to build actual confidence."
    },
    {
      "id": 6,
      "group": "Identity",
      "title": "Personal values",
      "meaning": "Values are chosen directions or qualities of action, such as honesty or care. Unlike goals, they can guide repeated choices without being completed. Values can conflict, so trade-offs deserve explicit attention.",
      "scenario": "You want a higher-paying job but also time with family.",
      "correct": "Compare choices against both values and identify minimum acceptable conditions.",
      "incorrect": "Choose whichever option looks most impressive to others.",
      "why": "Explicit trade-offs clarify what a decision serves rather than assuming one value always wins.",
      "limits": "No fixed value hierarchy suits everyone.",
      "exercise": "Choose five values, define observable actions for two and schedule one this week.",
      "steps": [
        "Identify values",
        "Notice conflict",
        "Choose action",
        "Review alignment"
      ],
      "prompt": "Coach me through this reflection on Personal values. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Choose five values, define observable actions for two and schedule one this week.",
      "risk": "Social approval may crowd out priorities you care about."
    },
    {
      "id": 7,
      "group": "Identity",
      "title": "Self-perception",
      "meaning": "Self-perception theory proposes that people sometimes infer attitudes from observing their own behavior, especially when inner signals are unclear. Context matters: doing something under coercion is different from freely choosing it.",
      "scenario": "You notice you repeatedly volunteer to mentor juniors.",
      "correct": "Consider whether freely chosen mentoring reflects an interest in developing others.",
      "incorrect": "Assume one assigned task proves your true passion.",
      "why": "Repeated voluntary behavior provides clues, not conclusive proof.",
      "limits": "Behavior also reflects obligations, resources and pressure.",
      "exercise": "Review three recent freely chosen actions and identify a tentative preference to test.",
      "steps": [
        "Observe action",
        "Check context",
        "Infer preference",
        "Test"
      ],
      "prompt": "Coach me through this reflection on Self-perception. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Review three recent freely chosen actions and identify a tentative preference to test.",
      "risk": "A selected assignment is mistaken for freely chosen preference."
    },
    {
      "id": 8,
      "group": "Identity",
      "title": "Character development",
      "meaning": "Character describes recurring choices and dispositions such as reliability, courage and fairness. Development involves practice, feedback and repair after mistakes rather than adopting a perfect identity.",
      "scenario": "You miss a commitment that matters to a friend.",
      "correct": "Acknowledge it, repair the impact and change your reminder system.",
      "incorrect": "Insist you are reliable so the missed promise does not count.",
      "why": "Character is strengthened by observable repeated choices and accountability.",
      "limits": "Traits vary across situations; avoid moralizing one mistake.",
      "exercise": "Pick one virtue, define a small behavior, and review three instances over a week.",
      "steps": [
        "Choose virtue",
        "Practice",
        "Receive feedback",
        "Repair"
      ],
      "prompt": "Coach me through this reflection on Character development. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Pick one virtue, define a small behavior, and review three instances over a week.",
      "risk": "Without repair, the commitment gap may persist."
    },
    {
      "id": 9,
      "group": "Habits",
      "title": "Habit formation",
      "meaning": "Repeated actions in stable contexts can become more automatic. The existing habit-loop model describes cue, routine and consequence; formation emphasizes repetition, consistent cues and lowering friction rather than relying on a fixed number of days.",
      "scenario": "You start reading only when you have spare motivation.",
      "correct": "Pair five minutes of reading with a stable existing daily cue.",
      "incorrect": "Demand a perfect streak or a fixed 21-day transformation.",
      "why": "Repeated context-action pairing makes a routine easier to initiate.",
      "limits": "Habit development varies; missed days do not erase previous learning.",
      "exercise": "Choose a tiny routine and stable cue; log opportunities and attempts for a week.",
      "steps": [
        "Stable cue",
        "Small repetition",
        "Reduce friction",
        "Repeat"
      ],
      "prompt": "Coach me through this reflection on Habit formation. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Choose a tiny routine and stable cue; log opportunities and attempts for a week.",
      "risk": "An unstable cue and rigid streak make restarting harder."
    },
    {
      "id": 10,
      "group": "Habits",
      "title": "Negative reinforcement",
      "meaning": "Negative reinforcement occurs when removing an unpleasant stimulus increases a behavior. It differs from punishment, which decreases behavior. Avoidance can be maintained when the immediate relief reinforces avoiding a task.",
      "scenario": "You postpone a difficult email and feel immediate relief, making postponement more likely next time.",
      "correct": "Notice the relief cycle and try a manageable first step toward the email.",
      "incorrect": "Call the relief punishment or assume procrastination is laziness.",
      "why": "The immediate removal of discomfort can reinforce avoidance even if later costs rise.",
      "limits": "Relief is not automatically harmful; leaving genuine danger is protective.",
      "exercise": "Map one action, what discomfort it removed and what happened on the next opportunity.",
      "steps": [
        "Discomfort",
        "Avoid action",
        "Relief",
        "Reinforced pattern"
      ],
      "prompt": "Coach me through this reflection on Negative reinforcement. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Map one action, what discomfort it removed and what happened on the next opportunity.",
      "risk": "Avoidance may become more likely because immediate discomfort is removed."
    },
    {
      "id": 11,
      "group": "Habits",
      "title": "Cues and behavioral triggers",
      "meaning": "External cues such as a notification and internal cues such as frustration can trigger routines. A trigger raises the likelihood of a response rather than determining it. Identify both the context and the response you want to practice.",
      "scenario": "A notification after a stressful call prompts repeated scrolling.",
      "correct": "Mute nonessential alerts and plan a short pause after demanding calls.",
      "incorrect": "Assume every trigger can be eliminated through willpower.",
      "why": "Changing the environment and planning an alternative reduces automatic responding.",
      "limits": "Not all cues are avoidable; experiences differ and triggers are not diagnoses.",
      "exercise": "Log context, emotion, urge and action for three instances; change one modifiable cue.",
      "steps": [
        "External or internal cue",
        "Urge",
        "Pause",
        "Alternative"
      ],
      "prompt": "Coach me through this reflection on Cues and behavioral triggers. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Log context, emotion, urge and action for three instances; change one modifiable cue.",
      "risk": "The recurring notification and emotional cue remain unchanged."
    },
    {
      "id": 12,
      "group": "Habits",
      "title": "Cravings and instant gratification",
      "meaning": "Cravings are urges for a particular experience; instant gratification favors immediate reward. Urges may change with time and context, while present bias describes the broader decision pattern. Notice the urge and create a small gap before choosing.",
      "scenario": "You want to open a distracting app while completing a task.",
      "correct": "Notice the urge, wait briefly and decide whether the action serves your current goal.",
      "incorrect": "Treat the urge as an order that must be followed immediately.",
      "why": "A pause creates room to choose without claiming the urge will vanish.",
      "limits": "Urges differ in intensity; do not use delay as a substitute for needed medical or addiction care.",
      "exercise": "For a nonessential distraction, note the urge before and after a brief pause and what you chose.",
      "steps": [
        "Cue",
        "Urge",
        "Pause",
        "Choose"
      ],
      "prompt": "Coach me through this reflection on Cravings and instant gratification. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: For a nonessential distraction, note the urge before and after a brief pause and what you chose.",
      "risk": "Immediate action may interrupt a goal before you assess the trade-off."
    },
    {
      "id": 13,
      "group": "Habits",
      "title": "Avoidance and emotional avoidance",
      "meaning": "Avoidance means moving away from a feared task, situation or internal feeling. Short-term relief can maintain it, even when long-term costs grow. Distinguish unsafe situations from manageable discomfort and choose proportionate steps.",
      "scenario": "You avoid discussing a small disagreement because the conversation feels uncomfortable.",
      "correct": "Choose a safe time and start with a small neutral observation.",
      "incorrect": "Avoid every conversation that evokes discomfort.",
      "why": "A manageable approach may resolve uncertainty without demanding that discomfort disappear first.",
      "limits": "Avoidance of actual danger is protective; don't force confrontation or traumatic exposure.",
      "exercise": "Pick a low-stakes avoided action and design a small, reversible step with an exit option.",
      "steps": [
        "Discomfort",
        "Avoid or approach",
        "Short-term effect",
        "Later effect"
      ],
      "prompt": "Coach me through this reflection on Avoidance and emotional avoidance. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Pick a low-stakes avoided action and design a small, reversible step with an exit option.",
      "risk": "Short-term relief may leave the safe disagreement unresolved."
    },
    {
      "id": 14,
      "group": "Habits",
      "title": "Perfectionism",
      "meaning": "Perfectionism combines high standards with rigid evaluation or excessive concern about mistakes. Healthy striving is flexible; rigid perfectionism may delay completion or cause overchecking. Set explicit quality thresholds and feedback cycles.",
      "scenario": "You spend hours polishing a draft nobody has reviewed.",
      "correct": "Define what a useful first draft must contain and request feedback.",
      "incorrect": "Keep revising until no possible criticism remains.",
      "why": "A bounded standard lets actual feedback guide improvement.",
      "limits": "High standards matter for safety-critical work; use appropriate checks rather than arbitrary shortcuts.",
      "exercise": "Define minimum quality, a time box and a review criterion for a low-risk task.",
      "steps": [
        "High standard",
        "Quality threshold",
        "Deliver draft",
        "Improve"
      ],
      "prompt": "Coach me through this reflection on Perfectionism. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Define minimum quality, a time box and a review criterion for a low-risk task.",
      "risk": "Extra polish consumes time without testing actual needs."
    },
    {
      "id": 15,
      "group": "Habits",
      "title": "Emotional eating",
      "meaning": "Emotions and circumstances may influence eating decisions alongside hunger, appetite, pleasure and access to food. The goal is nonjudgmental awareness and responding to needs, not controlling body size or restricting food.",
      "scenario": "After a stressful day you notice you seek comfort through food.",
      "correct": "Acknowledge stress, eat according to your needs and consider additional comforting activities if useful.",
      "incorrect": "Punish yourself, skip future meals or label eating as a moral failure.",
      "why": "Recognizing multiple needs can support flexible, compassionate choices.",
      "limits": "Eating for comfort is not automatically a disorder; persistent distress warrants qualified support.",
      "exercise": "Reflect on a recent situation using emotions, context and needs without recording calories, weight or judging food.",
      "steps": [
        "Notice context",
        "Name need",
        "Choose nourishment and support",
        "Reflect"
      ],
      "prompt": "Coach me through this reflection on Emotional eating. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Reflect on a recent situation using emotions, context and needs without recording calories, weight or judging food.",
      "risk": "Shame or restriction may undermine flexible nourishment and well-being."
    },
    {
      "id": 16,
      "group": "Habits",
      "title": "All-or-nothing thinking",
      "meaning": "This pattern treats outcomes as entirely successful or entirely failed, ignoring intermediate progress. A continuum view helps separate one setback from the broader trend.",
      "scenario": "You miss one study session and decide the week is ruined.",
      "correct": "Resume with the next feasible session and evaluate the overall pattern.",
      "incorrect": "Abandon the entire plan because the streak broke.",
      "why": "Partial progress remains real and a return is possible after interruption.",
      "limits": "Some decisions have binary safety requirements; assess context.",
      "exercise": "Rewrite a rigid statement using a continuum and choose a realistic next action.",
      "steps": [
        "Setback",
        "Binary verdict",
        "Continuum",
        "Resume"
      ],
      "prompt": "Coach me through this reflection on All-or-nothing thinking. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Rewrite a rigid statement using a continuum and choose a realistic next action.",
      "risk": "One missed session becomes an unnecessary end to the entire plan."
    },
    {
      "id": 17,
      "group": "Habits",
      "title": "Relapse prevention",
      "meaning": "Setbacks can be anticipated by identifying high-risk contexts, early warning signs and coping options. A lapse is an opportunity to review a plan, not proof that change is impossible.",
      "scenario": "You return to late-night scrolling during a stressful week.",
      "correct": "Review the trigger and set a modest restart plan for the next evening.",
      "incorrect": "Conclude improvement is impossible and give up.",
      "why": "A specific recovery plan can reduce the duration of a setback.",
      "limits": "Substance dependence or other serious concerns may require professional support; this is general learning.",
      "exercise": "Write your likely obstacle, early signal, alternative action and person or resource to contact.",
      "steps": [
        "Warning sign",
        "Coping plan",
        "Setback review",
        "Restart"
      ],
      "prompt": "Coach me through this reflection on Relapse prevention. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Write your likely obstacle, early signal, alternative action and person or resource to contact.",
      "risk": "A temporary setback may become a longer interruption without a restart plan."
    },
    {
      "id": 18,
      "group": "Relationships",
      "title": "Empathy",
      "meaning": "Empathy involves understanding or sharing another person's experience while recognizing it is theirs, not yours. Cognitive empathy and affective resonance are distinct; compassionate action does not require agreeing with every interpretation.",
      "scenario": "A colleague appears disappointed after receiving feedback.",
      "correct": "Ask what the experience was like and reflect their response.",
      "incorrect": "Tell them you know exactly how they feel without asking.",
      "why": "Curiosity reduces the risk of substituting your own story for theirs.",
      "limits": "Empathy is imperfect and does not require excusing harmful behavior.",
      "exercise": "During a conversation, paraphrase the other person's concern and ask if you understood correctly.",
      "steps": [
        "Observe",
        "Ask",
        "Reflect",
        "Confirm"
      ],
      "prompt": "Coach me through this reflection on Empathy. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: During a conversation, paraphrase the other person's concern and ask if you understood correctly.",
      "risk": "Assumptions replace the other person's actual experience."
    },
    {
      "id": 19,
      "group": "Relationships",
      "title": "Nonverbal communication and body language",
      "meaning": "Posture, gesture, facial expression, timing, tone and distance can convey information. Meanings are contextual and culturally variable; no gesture reliably reveals a person's hidden motive or dishonesty.",
      "scenario": "Someone folds their arms during a meeting.",
      "correct": "Check temperature, context and what they say; ask a neutral question if relevant.",
      "incorrect": "Conclude they are hostile or lying from the gesture alone.",
      "why": "Multiple cues and direct clarification are more reliable than a single-body-signal rule.",
      "limits": "Disability, culture and individual style affect expression; don't diagnose or stereotype.",
      "exercise": "Observe a conversation and separate three descriptions from your interpretations.",
      "steps": [
        "Observe cues",
        "Consider context",
        "Ask",
        "Update"
      ],
      "prompt": "Coach me through this reflection on Nonverbal communication and body language. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Observe a conversation and separate three descriptions from your interpretations.",
      "risk": "A gesture becomes a misleading conclusion about intent."
    },
    {
      "id": 20,
      "group": "Relationships",
      "title": "Perspective-taking",
      "meaning": "Perspective-taking means constructing a tentative account of what another person knows, wants or experiences from their position. It helps uncover disagreements about information or goals without assuming you can read minds.",
      "scenario": "Two colleagues disagree on a deadline because they have different dependencies.",
      "correct": "Ask each to explain constraints and restate both accounts before deciding.",
      "incorrect": "Assume the other team simply does not care.",
      "why": "Understanding available information and incentives reveals options missed from one viewpoint.",
      "limits": "A perspective is a hypothesis until confirmed; it does not require agreement.",
      "exercise": "Write your view and the strongest plausible other view, then ask one confirming question.",
      "steps": [
        "Own view",
        "Other view hypothesis",
        "Verify",
        "Integrate"
      ],
      "prompt": "Coach me through this reflection on Perspective-taking. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Write your view and the strongest plausible other view, then ask one confirming question.",
      "risk": "Dependencies remain unknown and disagreement continues."
    },
    {
      "id": 21,
      "group": "Relationships",
      "title": "Social context",
      "meaning": "Behavior is affected by roles, group norms, power, opportunities and situational constraints. A person's action in one setting may not predict how they act elsewhere.",
      "scenario": "A normally talkative junior engineer stays quiet in a senior review.",
      "correct": "Consider hierarchy, meeting format and prior feedback before inferring a trait.",
      "incorrect": "Label them disengaged without examining the meeting context.",
      "why": "Situational awareness points to interventions such as safer turn-taking.",
      "limits": "Context doesn't erase accountability for harm.",
      "exercise": "Compare one behavior across two settings and identify differences in incentives and expectations.",
      "steps": [
        "Behavior",
        "Map context",
        "Test explanation",
        "Respond"
      ],
      "prompt": "Coach me through this reflection on Social context. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Compare one behavior across two settings and identify differences in incentives and expectations.",
      "risk": "Hierarchical constraints remain invisible and the label may discourage engagement."
    },
    {
      "id": 22,
      "group": "Relationships",
      "title": "Personal boundaries",
      "meaning": "Boundaries communicate what you will accept, offer or do in a relationship. They describe your own actions and limits rather than trying to control another person's choices.",
      "scenario": "A colleague asks you to respond to nonurgent messages at midnight.",
      "correct": "State your availability and offer an appropriate emergency channel.",
      "incorrect": "Demand that the colleague never send messages at night.",
      "why": "A clear limit protects your time while allowing the other person to make their choices.",
      "limits": "Power and safety can constrain boundary-setting; adapt or seek support when needed.",
      "exercise": "Write a respectful boundary with an observation, limit and feasible follow-through.",
      "steps": [
        "Notice limit",
        "Communicate",
        "Follow through",
        "Review"
      ],
      "prompt": "Coach me through this reflection on Personal boundaries. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Write a respectful boundary with an observation, limit and feasible follow-through.",
      "risk": "The demand targets someone else's actions rather than your own availability."
    },
    {
      "id": 23,
      "group": "Relationships",
      "title": "Psychological projection",
      "meaning": "Projection in psychodynamic theory describes attributing one's own difficult feelings or impulses to another person. It is distinct from projection bias about future preferences, and it should be treated as a tentative interpretation rather than a fact about someone.",
      "scenario": "You feel competitive and start assuming a teammate is jealous of you.",
      "correct": "Consider your own feelings and seek observable evidence before concluding anything about the teammate.",
      "incorrect": "Accuse the teammate of jealousy based solely on your impression.",
      "why": "Checking internal and external evidence reduces unsupported attributions.",
      "limits": "Psychodynamic explanations are interpretive; do not diagnose others from a single behavior.",
      "exercise": "Write an attribution, your own relevant feeling, and neutral evidence for alternative explanations.",
      "steps": [
        "Internal emotion",
        "Attribution",
        "Evidence check",
        "Revise"
      ],
      "prompt": "Coach me through this reflection on Psychological projection. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Write an attribution, your own relevant feeling, and neutral evidence for alternative explanations.",
      "risk": "An unsupported accusation may damage trust."
    },
    {
      "id": 24,
      "group": "Relationships",
      "title": "Conflict resolution",
      "meaning": "Constructive resolution separates observations, interests, needs and possible agreements. Listen to each account, identify the shared problem, propose alternatives and agree on follow-up. Resolution does not always mean reconciliation.",
      "scenario": "Two coworkers disagree about ownership of repeated incidents.",
      "correct": "Clarify facts, responsibilities and constraints, then agree on a documented next step.",
      "incorrect": "Focus on proving the other person is bad.",
      "why": "A shared problem and specific commitments can reduce repeated conflict.",
      "limits": "Coercion and abuse require safety and appropriate support, not mandatory compromise.",
      "exercise": "Draft a conflict agenda with facts, each person's needs, options and follow-up.",
      "steps": [
        "Clarify",
        "Listen",
        "Generate options",
        "Agree"
      ],
      "prompt": "Coach me through this reflection on Conflict resolution. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Draft a conflict agenda with facts, each person's needs, options and follow-up.",
      "risk": "Personal blame can obscure the operational problem."
    },
    {
      "id": 25,
      "group": "Emotions",
      "title": "Emotional labeling",
      "meaning": "Affect labeling means naming an emotion with reasonable specificity, for example disappointment rather than simply bad. Naming can help organize experience and choose a response, without eliminating the emotion.",
      "scenario": "After a meeting you feel unsettled and cannot identify why.",
      "correct": "Try naming possible feelings and distinguish them from your interpretations.",
      "incorrect": "Treat the feeling as proof that someone wronged you.",
      "why": "A specific tentative label helps identify needs and actions.",
      "limits": "Emotion words are approximate; intensity or duration alone does not establish a disorder.",
      "exercise": "Pause and write two possible emotion labels, body sensations and a supportive next action.",
      "steps": [
        "Notice sensation",
        "Name emotion",
        "Check need",
        "Choose"
      ],
      "prompt": "Coach me through this reflection on Emotional labeling. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Pause and write two possible emotion labels, body sensations and a supportive next action.",
      "risk": "An unclear feeling becomes an unsupported conclusion about someone else."
    },
    {
      "id": 26,
      "group": "Emotions",
      "title": "Stress responses",
      "meaning": "Stress responses include changes in attention, heart rate, tension and behavior when demands feel significant. Fight, flight or freezing are broad patterns, not exclusive categories. The response varies by person, context and perceived control.",
      "scenario": "A looming deadline makes your attention narrow and your muscles tense.",
      "correct": "Recognize the response, prioritize immediate needs and seek support or rest if appropriate.",
      "incorrect": "Interpret every stress sensation as evidence of personal failure.",
      "why": "Identifying pressure and resources helps select a proportionate response.",
      "limits": "New, severe or concerning physical symptoms may need medical assessment; not every symptom is stress.",
      "exercise": "For a manageable situation, note demand, response, resources and one helpful adjustment.",
      "steps": [
        "Demand",
        "Appraisal",
        "Response",
        "Recovery"
      ],
      "prompt": "Coach me through this reflection on Stress responses. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: For a manageable situation, note demand, response, resources and one helpful adjustment.",
      "risk": "Self-criticism adds to pressure without identifying a useful adjustment."
    },
    {
      "id": 27,
      "group": "Emotions",
      "title": "Emotional reasoning",
      "meaning": "Emotional reasoning treats a feeling as conclusive evidence of an external fact. Emotions carry useful information about needs and perceptions, but facts still require independent evidence.",
      "scenario": "You feel unprepared before a presentation despite having rehearsed.",
      "correct": "Acknowledge the anxiety and review your actual preparation and gaps.",
      "incorrect": "Conclude you are definitely incompetent because you feel anxious.",
      "why": "Separating the feeling from the inference allows a more accurate assessment.",
      "limits": "Feelings may signal real risk; do not dismiss them indiscriminately.",
      "exercise": "Write I feel, therefore I assume, evidence for and against, and a balanced response.",
      "steps": [
        "Feeling",
        "Inference",
        "Evidence",
        "Reassessment"
      ],
      "prompt": "Coach me through this reflection on Emotional reasoning. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Write I feel, therefore I assume, evidence for and against, and a balanced response.",
      "risk": "Subjective anxiety becomes mistaken for evidence of incapacity."
    },
    {
      "id": 28,
      "group": "Emotions",
      "title": "Rumination",
      "meaning": "Rumination is repetitive, often abstract focus on distress or its causes without moving toward resolution. Reflection can be useful when it produces a new insight, plan or acceptance. Distinguish repeated mental replay from problem-solving.",
      "scenario": "You replay a meeting for hours without identifying anything new.",
      "correct": "Set a brief reflection period, identify one next step and shift attention to a chosen activity.",
      "incorrect": "Review the same dialogue repeatedly until you find a perfect answer.",
      "why": "A boundary and actionable question reduce unproductive repetition.",
      "limits": "Intrusive or persistent distress may need professional support; stopping thoughts is not always voluntary.",
      "exercise": "Ask whether this thought is producing new information; write one actionable item or choose a gentle change of activity.",
      "steps": [
        "Trigger",
        "Repetitive replay",
        "Action or acceptance",
        "Shift"
      ],
      "prompt": "Coach me through this reflection on Rumination. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Ask whether this thought is producing new information; write one actionable item or choose a gentle change of activity.",
      "risk": "More replay is likely to consume attention without clarifying an action."
    },
    {
      "id": 29,
      "group": "Emotions",
      "title": "Cognitive appraisal",
      "meaning": "Appraisal theory emphasizes how interpretations of events, goals and coping resources shape emotion. The same situation may be experienced as challenge, threat or opportunity by different people.",
      "scenario": "A manager schedules an unexpected meeting.",
      "correct": "List possible explanations and what resources you can use to respond.",
      "incorrect": "Treat the most threatening interpretation as certain.",
      "why": "Reassessing meaning and coping resources can broaden responses.",
      "limits": "Some threats are real; reappraisal must not override evidence or safety.",
      "exercise": "Record an event, first appraisal, another plausible appraisal and the action each suggests.",
      "steps": [
        "Event",
        "Interpret meaning",
        "Evaluate resources",
        "Respond"
      ],
      "prompt": "Coach me through this reflection on Cognitive appraisal. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Record an event, first appraisal, another plausible appraisal and the action each suggests.",
      "risk": "A threatening prediction can shape the response before facts are known."
    },
    {
      "id": 30,
      "group": "Emotions",
      "title": "Acceptance",
      "meaning": "Acceptance is making room for an existing feeling, thought or circumstance without spending all your energy denying its existence. It is distinct from approving harm or giving up on change.",
      "scenario": "You feel disappointed after a decision you cannot reverse.",
      "correct": "Acknowledge the disappointment and identify what remains within your control.",
      "incorrect": "Demand that the feeling disappear before doing anything useful.",
      "why": "Acknowledging what is present frees attention for chosen actions.",
      "limits": "Acceptance is never an obligation to tolerate mistreatment or unsafe conditions.",
      "exercise": "Write what is already here, what you can influence and a small values-aligned action.",
      "steps": [
        "Notice reality",
        "Allow feeling",
        "Choose controllable action",
        "Review"
      ],
      "prompt": "Coach me through this reflection on Acceptance. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Write what is already here, what you can influence and a small values-aligned action.",
      "risk": "Struggling to eliminate the feeling may defer action on what is controllable."
    },
    {
      "id": 31,
      "group": "Emotions",
      "title": "Self-soothing",
      "meaning": "Self-soothing means using safe, supportive actions to reduce distress or help yourself feel steadier. Examples include a comfortable environment, contact with a trusted person or a familiar gentle activity.",
      "scenario": "You feel overwhelmed after a difficult interaction.",
      "correct": "Choose a safe comforting activity and reconnect with support if needed.",
      "incorrect": "Ignore basic needs and insist you must immediately solve everything.",
      "why": "A calmer context can make later decisions more manageable.",
      "limits": "Soothing is not suppression, avoidance of necessary care or a guaranteed treatment.",
      "exercise": "Create a short menu of three safe comforting actions and note which feels helpful in a low-stress practice.",
      "steps": [
        "Notice distress",
        "Choose support",
        "Observe response",
        "Decide next"
      ],
      "prompt": "Coach me through this reflection on Self-soothing. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Create a short menu of three safe comforting actions and note which feels helpful in a low-stress practice.",
      "risk": "Basic support and recovery needs may be neglected."
    },
    {
      "id": 32,
      "group": "Emotions",
      "title": "Reframing",
      "meaning": "Reframing changes how a situation is interpreted by considering another accurate and useful perspective. It is not forced positivity or denying facts; an alternative frame should fit available evidence.",
      "scenario": "You receive criticism on a draft and view it as proof the entire project failed.",
      "correct": "Separate valuable feedback from any unfair claims and identify the revision needed.",
      "incorrect": "Pretend every criticism is a compliment.",
      "why": "An evidence-compatible frame can turn feedback into information without denying problems.",
      "limits": "Do not reframe actual harm as deserved or beneficial.",
      "exercise": "Rewrite one thought with the same facts but a narrower, less absolute interpretation.",
      "steps": [
        "Original frame",
        "Check facts",
        "Alternative frame",
        "Choose"
      ],
      "prompt": "Coach me through this reflection on Reframing. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Rewrite one thought with the same facts but a narrower, less absolute interpretation.",
      "risk": "Forced positivity can hide useful criticism or real problems."
    },
    {
      "id": 33,
      "group": "Emotions",
      "title": "Mindfulness",
      "meaning": "Mindfulness is deliberately attending to present experience with an attitude of openness rather than immediately judging or controlling it. A brief practice can involve noticing sounds, contact with the chair or thoughts as they arise.",
      "scenario": "You notice your attention drifting during a simple task.",
      "correct": "Gently return attention to a chosen present sensation or activity.",
      "incorrect": "Judge every distraction as a failure and force thoughts away.",
      "why": "Returning attention is the practice, not maintaining a perfectly quiet mind.",
      "limits": "Some people find inward focus uncomfortable; keep eyes open, use an external anchor or stop.",
      "exercise": "Spend one comfortable minute noticing a neutral external sound; return attention gently when it wanders.",
      "steps": [
        "Choose anchor",
        "Notice wandering",
        "Return",
        "Observe"
      ],
      "prompt": "Coach me through this reflection on Mindfulness. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Spend one comfortable minute noticing a neutral external sound; return attention gently when it wanders.",
      "risk": "Self-judgment adds an extra layer of effort instead of returning attention."
    },
    {
      "id": 34,
      "group": "Emotions",
      "title": "Distress tolerance",
      "meaning": "Distress tolerance involves getting through a difficult moment without adding avoidable harm or making an impulsive decision. It emphasizes safe short-term coping when immediate change is not possible.",
      "scenario": "You receive an upsetting message and want to send an angry reply immediately.",
      "correct": "Pause, move to a safe setting and draft a response later.",
      "incorrect": "Send the harshest reply to gain immediate relief.",
      "why": "A temporary pause can preserve options while the emotion changes.",
      "limits": "Do not tolerate danger or avoid seeking urgent support; this is not crisis treatment.",
      "exercise": "For a mild everyday frustration, create a pause plan: safe activity, support and time to reconsider.",
      "steps": [
        "Distress",
        "Pause",
        "Safe coping",
        "Reconsider"
      ],
      "prompt": "Coach me through this reflection on Distress tolerance. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: For a mild everyday frustration, create a pause plan: safe activity, support and time to reconsider.",
      "risk": "An immediate reply can escalate a conflict that could have been paused."
    },
    {
      "id": 35,
      "group": "Emotions",
      "title": "Emotional regulation",
      "meaning": "Emotion regulation includes identifying emotions and adjusting situations, attention, interpretations or responses to support goals. It is broader than suppression and can involve expressing feelings appropriately or seeking help.",
      "scenario": "You feel frustrated in a meeting and still want to discuss a real problem.",
      "correct": "Name the feeling, request a brief pause if needed, and explain the issue constructively.",
      "incorrect": "Suppress every emotion indefinitely or act on the first impulse.",
      "why": "Flexible strategies balance the emotion's message with context and chosen behavior.",
      "limits": "No strategy works for all situations; intense persistent difficulty may warrant support.",
      "exercise": "Choose a recent mild emotion and compare situation change, attention, reappraisal and response options.",
      "steps": [
        "Notice emotion",
        "Choose strategy",
        "Act",
        "Evaluate"
      ],
      "prompt": "Coach me through this reflection on Emotional regulation. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Choose a recent mild emotion and compare situation change, attention, reappraisal and response options.",
      "risk": "Rigid suppression or impulsive expression may leave the real issue unresolved."
    },
    {
      "id": 36,
      "group": "Self-understanding",
      "title": "Shadow work",
      "meaning": "Shadow work is an interpretive idea associated with Jungian psychology: reflect on qualities or feelings you tend to disown or reject. It can be used as a gentle journaling lens, not as proof of a hidden personality or a validated treatment.",
      "scenario": "You harshly judge a trait in others and wonder why it bothers you.",
      "correct": "Reflect on the reaction and consider several explanations without assuming any one is true.",
      "incorrect": "Declare the judgment proves you secretly possess the same trait.",
      "why": "A tentative reflection can uncover values or assumptions without inventing hidden motives.",
      "limits": "The idea is interpretive and not a substitute for evidence-based mental-health care; avoid forced trauma exploration.",
      "exercise": "Choose a low-stakes irritation, name the reaction and write two plausible explanations.",
      "steps": [
        "Notice reaction",
        "Explore alternatives",
        "Identify value",
        "Choose response"
      ],
      "prompt": "Coach me through this reflection on Shadow work. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Choose a low-stakes irritation, name the reaction and write two plausible explanations.",
      "risk": "A speculative interpretation becomes an unjustified identity verdict."
    },
    {
      "id": 37,
      "group": "Self-understanding",
      "title": "Introspection and self-awareness",
      "meaning": "Introspection is examining thoughts, feelings and motives; self-awareness also includes recognizing one's impact and patterns. Inner explanations can be incomplete, so compare reflection with behavior and respectful feedback.",
      "scenario": "You believe you are always clear in meetings but teammates ask repeated clarifying questions.",
      "correct": "Compare your perception with examples and request specific feedback.",
      "incorrect": "Assume looking inward alone reveals the complete truth.",
      "why": "Combining inner and external observations improves calibration.",
      "limits": "Privacy and boundaries matter; feedback can be biased and need not be accepted blindly.",
      "exercise": "Keep a brief record of an intention, observable action and feedback, then note the difference.",
      "steps": [
        "Intention",
        "Observe action",
        "Feedback",
        "Update awareness"
      ],
      "prompt": "Coach me through this reflection on Introspection and self-awareness. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Keep a brief record of an intention, observable action and feedback, then note the difference.",
      "risk": "Blind spots about actual impact may remain untested."
    },
    {
      "id": 38,
      "group": "Self-understanding",
      "title": "Defense mechanisms",
      "meaning": "Psychodynamic theories describe defenses as ways people may manage uncomfortable feelings or conflicts, including denial, rationalization and projection. Use these categories as possible interpretations rather than labels or diagnoses.",
      "scenario": "You explain away repeated missed deadlines as other people's fault.",
      "correct": "Review evidence, your own choices and the discomfort of admitting a mistake.",
      "incorrect": "Diagnose everyone who disagrees as defensive.",
      "why": "Tentative reflection on the function of a response can promote accountability.",
      "limits": "These interpretations vary in evidence and are not reliably inferred from one behavior.",
      "exercise": "Select one low-stakes reaction and ask what discomfort it may reduce and what alternative is available.",
      "steps": [
        "Discomfort",
        "Protective response",
        "Check evidence",
        "Alternative"
      ],
      "prompt": "Coach me through this reflection on Defense mechanisms. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Select one low-stakes reaction and ask what discomfort it may reduce and what alternative is available.",
      "risk": "Diagnostic labeling can replace accountability and careful observation."
    },
    {
      "id": 39,
      "group": "Self-understanding",
      "title": "Inner dialogue",
      "meaning": "Inner dialogue is self-directed language that may guide attention, planning and evaluation. Rigid global criticism can obscure specific next steps; accurate, respectful self-talk can support reflection and action.",
      "scenario": "After a mistake you think I ruin everything.",
      "correct": "Describe the specific error and what you can repair.",
      "incorrect": "Repeat the global verdict until you feel motivated.",
      "why": "Specific language turns a global judgment into an action that can be tested.",
      "limits": "Positive affirmations are not necessary and should not deny facts or hardship.",
      "exercise": "Rewrite three absolute self-statements using observable facts, needs and one possible action.",
      "steps": [
        "Automatic wording",
        "Identify judgment",
        "Rewrite accurately",
        "Act"
      ],
      "prompt": "Coach me through this reflection on Inner dialogue. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Rewrite three absolute self-statements using observable facts, needs and one possible action.",
      "risk": "A global self-attack obscures the repairable detail."
    },
    {
      "id": 40,
      "group": "Self-understanding",
      "title": "Behavioral patterns",
      "meaning": "A behavioral pattern is a recurring sequence across situations, such as cue, action and consequence. Look for repeated observations and exceptions before drawing conclusions about what maintains it.",
      "scenario": "You often agree to extra work and then feel resentful.",
      "correct": "Track the circumstances, response and consequence, including times you politely decline.",
      "incorrect": "Assume one incident proves an immutable personality trait.",
      "why": "Patterns and exceptions help identify a small point where change is possible.",
      "limits": "Patterns are not diagnoses and may reflect genuine environmental constraints.",
      "exercise": "Log three examples and one exception, then choose a reversible change to test.",
      "steps": [
        "Observe repetition",
        "Find exceptions",
        "Form hypothesis",
        "Test"
      ],
      "prompt": "Coach me through this reflection on Behavioral patterns. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Log three examples and one exception, then choose a reversible change to test.",
      "risk": "An isolated event is mistaken for a stable pattern."
    },
    {
      "id": 41,
      "group": "Self-understanding",
      "title": "Personal history",
      "meaning": "Personal history includes experiences, relationships and circumstances that may shape present habits, beliefs and preferences. Past influences provide context, but memory is reconstructive and the past does not dictate every future action.",
      "scenario": "You notice that early criticism influences how you approach new projects.",
      "correct": "Recognize the possible connection and examine what evidence and choices are available now.",
      "incorrect": "Assume the past makes change impossible or invent details to explain every behavior.",
      "why": "Context can support understanding while preserving uncertainty and agency.",
      "limits": "You need not revisit painful memories; seek appropriate support if reflection causes significant distress.",
      "exercise": "Write a neutral timeline of two meaningful experiences and a present choice without trying to recover forgotten events.",
      "steps": [
        "Past event",
        "Current pattern",
        "Check alternatives",
        "Choose"
      ],
      "prompt": "Coach me through this reflection on Personal history. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Write a neutral timeline of two meaningful experiences and a present choice without trying to recover forgotten events.",
      "risk": "A deterministic past explanation can obscure current choices and uncertainty."
    },
    {
      "id": 42,
      "group": "Self-understanding",
      "title": "Journaling",
      "meaning": "Journaling uses written reflection to organize experiences, track observations and plan actions. A structured prompt can separate facts, feelings and interpretations, making patterns easier to evaluate over time.",
      "scenario": "You feel busy all week but cannot tell what helped or hindered you.",
      "correct": "Write one event, feeling, lesson and next action each evening for a few days.",
      "incorrect": "Record every thought without boundaries even when it increases distress.",
      "why": "Brief structured writing can make reflection actionable without requiring a perfect record.",
      "limits": "Journaling is optional; keep it private and stop if it intensifies distress.",
      "exercise": "Use a four-line template: event, reaction, interpretation, next step; review at week's end.",
      "steps": [
        "Record event",
        "Name reaction",
        "Extract insight",
        "Plan"
      ],
      "prompt": "Coach me through this reflection on Journaling. Ask one question at a time, separate observations from interpretations, and avoid diagnosis. Exercise: Use a four-line template: event, reaction, interpretation, next step; review at week's end.",
      "risk": "Unbounded writing may repeat distress without helping identify next steps."
    }
  ],
  "links": [
    {
      "term": "Environmental cues",
      "title": "Cues and behavioral triggers",
      "url": "#lesson-11"
    },
    {
      "term": "Behavioral triggers",
      "title": "Cues and behavioral triggers",
      "url": "#lesson-11"
    },
    {
      "term": "Emotional triggers",
      "title": "Cues and behavioral triggers",
      "url": "#lesson-11"
    },
    {
      "term": "Cravings",
      "title": "Cravings and instant gratification",
      "url": "#lesson-12"
    },
    {
      "term": "Instant gratification",
      "title": "Cravings and instant gratification",
      "url": "#lesson-12"
    },
    {
      "term": "Avoidance",
      "title": "Avoidance and emotional avoidance",
      "url": "#lesson-13"
    },
    {
      "term": "Emotional avoidance",
      "title": "Avoidance and emotional avoidance",
      "url": "#lesson-13"
    },
    {
      "term": "Body language",
      "title": "Nonverbal communication and body language",
      "url": "#lesson-19"
    },
    {
      "term": "Nonverbal cues",
      "title": "Nonverbal communication and body language",
      "url": "#lesson-19"
    },
    {
      "term": "Projection",
      "title": "Psychological projection",
      "url": "#lesson-23"
    },
    {
      "term": "Introspection",
      "title": "Introspection and self-awareness",
      "url": "#lesson-37"
    },
    {
      "term": "Self-awareness",
      "title": "Introspection and self-awareness",
      "url": "#lesson-37"
    },
    {
      "term": "Cognitive dissonance",
      "title": "Cognitive dissonance",
      "url": "https://mental-models-academy.vercel.app/#lesson/173"
    },
    {
      "term": "Social identity",
      "title": "Social identity",
      "url": "https://mental-models-academy.vercel.app/#lesson/144"
    },
    {
      "term": "Self-fulfilling prophecy",
      "title": "Self-fulfilling prophecy",
      "url": "https://mental-models-academy.vercel.app/#lesson/148"
    },
    {
      "term": "Habit loops",
      "title": "Habit loops",
      "url": "https://mental-models-academy.vercel.app/#lesson/222"
    },
    {
      "term": "Present bias",
      "title": "Present bias",
      "url": "https://mental-models-academy.vercel.app/#lesson/229"
    },
    {
      "term": "Active listening",
      "title": "Active listening",
      "url": "https://mental-models-academy.vercel.app/#lesson/387"
    },
    {
      "term": "Communication",
      "title": "Communication",
      "url": "https://mental-models-academy.vercel.app/#lesson/391"
    },
    {
      "term": "Cognitive biases (complete library)",
      "title": "Cognitive biases",
      "url": "https://mental-models-academy.vercel.app/#library"
    },
    {
      "term": "Social comparison",
      "title": "Social comparison",
      "url": "https://mental-models-academy.vercel.app/#lesson/154"
    },
    {
      "term": "Group behavior",
      "title": "Group behavior",
      "url": "https://mental-models-academy.vercel.app/#lesson/132"
    },
    {
      "term": "Loss aversion",
      "title": "Loss aversion",
      "url": "https://mental-models-academy.vercel.app/#lesson/27"
    },
    {
      "term": "Reciprocity",
      "title": "Reciprocity",
      "url": "https://mental-models-academy.vercel.app/#lesson/160"
    },
    {
      "term": "Attachment styles",
      "title": "Attachment styles",
      "url": "https://objectiviselearnings.vercel.app/courses/world/index.html#lesson-36"
    },
    {
      "term": "Attachment",
      "title": "Attachment",
      "url": "https://objectiviselearnings.vercel.app/courses/world/index.html#lesson-36"
    },
    {
      "term": "Status seeking",
      "title": "Status seeking",
      "url": "https://objectiviselearnings.vercel.app/courses/world/index.html#lesson-39"
    },
    {
      "term": "Motivations",
      "title": "Human motivation",
      "url": "https://mental-models-academy.vercel.app/courses/mindset/index.html#lesson-10"
    }
  ]
};
const canonicalLessons = {};
if(typeof module!=='undefined') module.exports=extraLab;
