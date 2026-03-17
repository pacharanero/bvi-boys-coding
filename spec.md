# Virtual Psychiatric Intake — Technical Specification

## Overview

A web application that conducts a psychiatric intake interview via chat. The AI acts as the doctor (a junior psychiatrist), guiding the patient through a structured intake. The patient (real user) types their answers. At the end of the session, the system generates a clinical intake record for review by a supervising psychiatrist.

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| AI | Anthropic Claude API (claude-3-5-sonnet) |
| Styling | Tailwind CSS |
| Storage | Local session (MVP); optional DB later |
| Deployment | Vercel |

---

## User Roles

| Role | Description |
|---|---|
| **Patient** | The person being admitted. Interacts via chat. |
| **Psychiatrist** | Reviews the generated intake record after the session. |

The MVP focuses on the patient-facing chat. The psychiatrist view is the generated summary document.

---

## Core User Flow

```
1. Patient opens the app
2. Brief intro screen explains what will happen
3. Chat session begins — AI doctor introduces itself and starts the intake
4. AI works through the intake questionnaire conversationally
5. Patient responds naturally in their own words
6. When all sections are complete, AI closes the session
7. A structured intake record is generated and displayed
8. Record can be printed / copied / exported
```

---

## AI Doctor Behaviour

### Persona
- Junior psychiatrist conducting a first psychiatric assessment
- Warm, professional, non-judgmental tone
- Asks one topic at a time — never fires multiple questions at once
- Follows up on significant disclosures before moving on
- Handles sensitive topics (suicidality, trauma) with care and appropriate phrasing

### Conversation Structure
The AI works through the following sections **in order**, transitioning naturally:

1. Basic Information
2. Presenting Problem
3. Current Symptoms (Mood, Anxiety, Sleep, Appetite, Concentration, Psychotic symptoms, Trauma)
4. Safety Assessment *(flagged as sensitive — handled carefully)*
5. Past Psychiatric History
6. Medical History
7. Substance Use
8. Family History
9. Developmental & Personal History
10. Social Support & Functioning
11. Goals for Treatment

### Rules
- Do not skip sections (unless the patient explicitly refuses a section)
- If a patient discloses active suicidal ideation with a plan, display a **crisis message** with emergency contact information and pause the session
- Do not provide diagnoses, clinical opinions, or treatment recommendations during the chat
- At the end, say the session is complete and that a doctor will review the notes

---

## Intake Record (Output Document)

Generated at the end of the session. Structured as a clinical document.

### Sections

```
PSYCHIATRIC INTAKE RECORD
─────────────────────────
Date: [auto]
Session ID: [uuid]

1. BASIC INFORMATION
   Name, DOB, Age, Gender, Occupation, Marital status,
   Living situation, Emergency contact

2. PRESENTING COMPLAINT
   Chief complaint (patient's own words)
   Onset, triggers, course (constant / worsening / improving / episodic)
   Impact on: work, relationships, sleep, daily functioning
   Patient's goals

3. CURRENT SYMPTOMS
   Mood: [summary]
   Anxiety: [summary]
   Sleep: [summary]
   Appetite & Weight: [summary]
   Concentration & Cognition: [summary]
   Psychotic symptoms: [summary]
   Trauma symptoms: [summary]

4. SAFETY ASSESSMENT
   Self-harm ideation: [Yes / No / details]
   Suicide attempts (history): [Yes / No / details]
   Current plan: [Yes / No / details]
   Harm to others: [Yes / No / details]
   Feels safe at home: [Yes / No / details]
   Risk flag: [Low / Medium / High] — auto-assigned based on responses

5. PAST PSYCHIATRIC HISTORY
   Previous treatment, diagnoses, hospitalisations, medications, therapy

6. MEDICAL HISTORY
   Conditions, surgeries, current medications, allergies, neurological history

7. SUBSTANCE USE
   Alcohol, tobacco, cannabis, other drugs, prescription misuse, caffeine

8. FAMILY PSYCHIATRIC HISTORY
   Relevant conditions and relationships

9. DEVELOPMENTAL & PERSONAL HISTORY
   Background, childhood, education, occupation, relationships, legal history

10. SOCIAL SUPPORT & FUNCTIONING
    Support network, hobbies, cultural/spiritual factors, stressors

11. TREATMENT GOALS & PREFERENCES
    Goals, openness to medication, openness to therapy, concerns

12. SCREENING SCALES (SELF-REPORT — to be completed separately)
    [ ] PHQ-9 (Depression)
    [ ] GAD-7 (Anxiety)
    [ ] Mood Disorder Questionnaire (Bipolar)
    [ ] PCL-5 (PTSD)
    [ ] AUDIT (Alcohol)
    [ ] DAST-10 (Substance use)
    [ ] Adult ADHD Self-Report Scale (if indicated)

─────────────────────────
NOTES FOR REVIEWING CLINICIAN
[Any flags, incomplete sections, or areas requiring follow-up]
─────────────────────────
```

---

## Safety & Crisis Handling

| Trigger | Action |
|---|---|
| Patient reports active suicidal ideation + plan | Display crisis banner, provide emergency numbers (999 / Samaritans 116 123), offer to pause session |
| Patient reports harm to others | Note flagged in record, reviewing clinician alerted |
| Patient refuses safety section | Record refusal, flag for clinician |

---

## Pages & Routes

| Route | Description |
|---|---|
| `/` | Landing / intro page. Explains the process, starts session. |
| `/session` | Main chat interface. Full-screen conversational UI. |
| `/record` | Generated intake record. Read-only. Print/export. |

---

## Chat UI Requirements

- Clean, clinical aesthetic (white/light grey, minimal colour)
- Patient messages on the right, doctor messages on the left
- Doctor avatar labelled "Dr. AI" or similar
- Typing indicator while Claude is responding
- Progress indicator showing current section (e.g. "Section 3 of 11")
- Session cannot be accidentally closed (warn on navigate away)
- Mobile responsive

---

## System Prompt (Summary)

The Claude system prompt will:

1. Define the AI's role as a junior psychiatrist conducting a first psychiatric intake
2. Provide the full intake questionnaire structure as context
3. Instruct the AI to ask questions one at a time, conversationally
4. Instruct the AI to follow up on significant disclosures
5. Define safe messaging guidelines for suicidality and trauma
6. Instruct the AI NOT to give diagnoses or treatment advice
7. At the end of the session, instruct the AI to output a structured JSON object containing all collected data (used to render the intake record)

---

## Data & Privacy

- No data is stored server-side in MVP
- Session data lives in browser memory only
- The generated record is rendered client-side from the conversation
- Add a clear disclaimer on the intro page: *"This is not a substitute for clinical care. All information is reviewed by a qualified psychiatrist."*

---

## Out of Scope (MVP)

- User authentication / patient accounts
- EHR integration
- Scoring of PHQ-9, GAD-7 etc. within the app (scales listed as to-do for patient)
- Audio / video interface
- Multi-language support
- Psychiatrist login / dashboard

---

## Future Iterations

- Scoring and auto-interpretation of validated scales (PHQ-9, GAD-7, etc.)
- Psychiatrist-facing dashboard to review multiple records
- EHR / EPR export (HL7 FHIR)
- Structured risk scoring (e.g. Columbia Suicide Severity Rating Scale)
- Supervisor mode to annotate records

---

## Roadmap

### Milestone 0 — Project Setup
*Goal: running Next.js app, deployable, Claude API connected*

- [ ] Initialise Next.js 14 project with TypeScript and Tailwind
- [ ] Install and configure Anthropic SDK
- [ ] Set up `.env.local` with `ANTHROPIC_API_KEY`
- [ ] Create `/api/chat` route that proxies messages to Claude
- [ ] Smoke test: send a message, get a response
- [ ] Deploy to Vercel (confirm env vars work in prod)

**Exit criteria:** "Hello" sent from browser, Claude replies, live on a URL.

---

### Milestone 1 — Alpha (Viewable, Shareable)
*Goal: someone can sit down, complete a full intake, and see a record*

- [ ] **Intro page (`/`)** — app name, one-paragraph explanation, disclaimer, "Begin" button
- [ ] **Chat page (`/session`)** — basic chat UI (messages left/right, input box, send button)
- [ ] **System prompt v1** — AI persona, section order, one-question-at-a-time rule, no diagnosis rule
- [ ] **Streaming responses** — Claude streams text, renders progressively
- [ ] **Session completion** — AI detects end of intake, prompts user to view record
- [ ] **Record generation** — AI outputs structured JSON at end of session
- [ ] **Record page (`/record`)** — renders JSON as a readable clinical document
- [ ] **Print / copy** — browser print and copy-to-clipboard on the record page
- [ ] **Crisis banner** — hardcoded trigger on SI + plan disclosure; shows 999 / Samaritans

**Exit criteria:** A non-technical person can complete the full intake end-to-end and a clinician can read the output.

---

### Milestone 2 — Beta Polish
*Goal: robust enough for controlled user testing with real patients or students*

- [ ] Progress indicator (Section X of 11) in chat header
- [ ] Typing indicator (animated dots while Claude responds)
- [ ] Warn on navigate-away (unsaved session guard)
- [ ] Risk flag logic (Low / Medium / High) surfaced prominently on record
- [ ] Mobile responsive layout tested on iOS and Android
- [ ] Error handling — API timeout, network failure, graceful recovery
- [ ] Refine system prompt based on alpha feedback (tone, pacing, follow-up quality)
- [ ] Accessibility pass (keyboard nav, contrast, screen reader labels)

**Exit criteria:** Usable on mobile, handles errors gracefully, risk flag visible on record.

---

### Milestone 3 — Clinical Review Features
*Goal: the psychiatrist side of the product exists*

- [ ] Psychiatrist view — read-only record with clinical annotations layer
- [ ] Flag incomplete sections and areas requiring follow-up
- [ ] Export record as PDF
- [ ] Session history (localStorage, no login required)
- [ ] Screening scales checklist on record (PHQ-9, GAD-7, etc.) — links to external validated tools

**Exit criteria:** A supervising psychiatrist can receive, read, and annotate an intake record.

---

### Milestone 4 — Scale Scoring (Post-Beta)
*Goal: validated scales scored within the app*

- [ ] In-app PHQ-9 questionnaire with automatic scoring
- [ ] In-app GAD-7 questionnaire with automatic scoring
- [ ] AUDIT (Alcohol Use)
- [ ] DAST-10 (Substance use)
- [ ] Scores embedded in the intake record with interpretation bands

---

### Parking Lot (No Current Milestone)

- User authentication / patient accounts
- EHR / EPR export (HL7 FHIR)
- Audio / video interface
- Multi-language support
- Psychiatrist login / dashboard
- Columbia Suicide Severity Rating Scale (C-SSRS) integration
