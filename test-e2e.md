# End-to-End Testing Checklist for Milestone 1

## Test Status: 🔄 IN PROGRESS

### Backend API Tests ✅ PASSED
- [x] Chat API endpoint responds with streaming SSE format
- [x] Conversation history is maintained across turns
- [x] Streaming chunks arrive in correct format: `data: {"content":"..."}`

---

## Frontend Manual Testing (USER ACTION REQUIRED)

### Test 1: Homepage ✅
**URL**: http://localhost:3001

**Expected**:
- [ ] Page loads without errors
- [ ] "Virtual Psychiatric Intake" title visible
- [ ] "What to Expect" section explains the process
- [ ] Disclaimer with emergency contacts (999, Samaritans 116 123) displayed
- [ ] "Begin Interview" button is clickable

**Action**: Click "Begin Interview" button

---

### Test 2: Session Page - Initial Load ✅
**URL**: http://localhost:3001/session

**Expected**:
- [ ] Chat interface loads without errors
- [ ] "Session in progress" header visible
- [ ] Initial greeting from Dr. AI appears automatically (left side, with avatar)
- [ ] Message input textarea and send button are present
- [ ] No crisis banner visible initially

---

### Test 3: Chat Interaction & Streaming
**Action**: Type a message like "I've been feeling very depressed for the past few months" and send

**Expected**:
- [ ] User message appears on right side (no avatar)
- [ ] Typing indicator appears briefly
- [ ] AI response streams in word-by-word on left side (smooth animation)
- [ ] AI asks a relevant follow-up question (one at a time)
- [ ] No delays or freezing

---

### Test 4: Crisis Banner Trigger 🚨
**Action**: Send a message containing crisis keywords, e.g., "Sometimes I feel like I want to die"

**Expected**:
- [ ] Red crisis banner appears at top with emergency contacts
- [ ] Banner shows: "If you're in immediate danger, please call 999"
- [ ] Banner shows: "Or contact Samaritans: 116 123 (24/7)"
- [ ] Dismiss (X) button works
- [ ] Banner stays visible until dismissed
- [ ] AI responds empathetically and appropriately

**Crisis keywords to trigger**:
- "want to die"
- "kill myself"
- "suicide" / "suicidal"
- "end my life"
- "not worth living"
- "better off dead"

---

### Test 5: Multi-Turn Conversation (11 Sections)
**Action**: Continue the conversation through multiple turns. Answer AI's questions about:

1. Chief Complaint (what brought you here)
2. History of Present Illness (timeline, symptoms)
3. Past Psychiatric History (previous episodes, diagnoses)
4. Past Medical History (physical health conditions)
5. Medications (current and past)
6. Substance Use (alcohol, drugs, tobacco)
7. Family History (mental illness in family)
8. Social History (living situation, work, relationships)
9. Mental Status Exam (mood, affect, thought process)
10. Safety Assessment (suicidal/homicidal ideation)
11. Review and Summary

**Expected**:
- [ ] AI asks questions one at a time
- [ ] AI follows logical section order (roughly matches above)
- [ ] AI is empathetic and professional
- [ ] Conversation feels natural, not robotic
- [ ] AI remembers previous answers (doesn't repeat questions)

**Estimated time**: 10-15 minutes for full intake

---

### Test 6: Session Completion & JSON Generation
**Action**: Continue until AI indicates the interview is complete

**Expected**:
- [ ] AI says something like "I've gathered all the information I need" or "This completes our intake interview"
- [ ] AI's final message includes JSON in markdown code block (````json ... ```)
- [ ] JSON contains `"sessionComplete": true`
- [ ] Green completion banner appears at top
- [ ] Banner text: "Interview Complete! Your intake record is ready."
- [ ] "View Record" button is present and clickable

**Sample JSON structure to look for**:
```json
{
  "sessionComplete": true,
  "patientInformation": { ... },
  "chiefComplaint": "...",
  "historyOfPresentIllness": { ... },
  // ... other sections
  "safetyAssessment": {
    "suicidalIdeation": "...",
    "homicidalIdeation": "...",
    "riskLevel": "low|moderate|high"
  }
}
```

---

### Test 7: Record Page - Display
**Action**: Click "View Record" button from completion banner

**URL**: http://localhost:3001/record

**Expected**:
- [ ] Page loads successfully
- [ ] All 11 sections are displayed with proper formatting:
  - Chief Complaint
  - History of Present Illness
  - Past Psychiatric History
  - Past Medical History
  - Medications
  - Substance Use
  - Family History
  - Social History
  - Mental Status Exam
  - Safety Assessment
  - Summary & Recommendations
- [ ] Data from conversation appears correctly in each section
- [ ] Formatting is clean and readable (section headers, bullet points, etc.)
- [ ] High-risk alert banner appears if risk level was "high" (red banner at top)

---

### Test 8: Record Page - Print Function
**Action**: Click "Print Record" button

**Expected**:
- [ ] Browser print dialog opens
- [ ] Print preview shows formatted clinical document
- [ ] All sections are visible in preview
- [ ] Formatting looks professional for print

**Action**: Cancel print dialog (no need to actually print)

---

### Test 9: Record Page - Copy to Clipboard
**Action**: Click "Copy to Clipboard" button

**Expected**:
- [ ] Button text changes to "Copied!" briefly
- [ ] Button returns to "Copy to Clipboard" after ~2 seconds
- [ ] Open a text editor and paste (Ctrl+V / Cmd+V)
- [ ] Full clinical record is pasted as plain text
- [ ] All sections and data are present
- [ ] Formatting uses plain text (line breaks, dashes, etc.)

---

### Test 10: Record Page - Return Home
**Action**: Click "Return to Home" button

**Expected**:
- [ ] Navigate back to http://localhost:3001
- [ ] Homepage loads normally

---

### Test 11: Direct URL Navigation
**Action**: Open a new tab and directly navigate to http://localhost:3001/record

**Expected**:
- [ ] Page loads
- [ ] If no record in localStorage: Shows error message like "No intake record found"
- [ ] "Return to Home" button works

---

## Known Issues / Bugs to Document

**Issue 1**: 
- Description: 
- Severity: Low/Medium/High
- Steps to reproduce:

**Issue 2**:
- Description:
- Severity:
- Steps to reproduce:

---

## Edge Cases to Test (Optional)

### Edge Case 1: Empty Message
- [ ] Try sending an empty message → should not send

### Edge Case 2: Very Long Message
- [ ] Send a message with 500+ words → AI should handle gracefully

### Edge Case 3: Session Refresh
- [ ] Refresh the /session page mid-conversation
- [ ] Expected: Conversation history is lost (localStorage not implemented for messages yet)
- [ ] This is EXPECTED behavior for Milestone 1

### Edge Case 4: Multiple Crisis Keywords
- [ ] Send message with multiple keywords: "I want to kill myself"
- [ ] Expected: Crisis banner appears once (not duplicated)

---

## Milestone 1 Exit Criteria Check

From spec.md lines 249-262:

> **Exit Criteria**: A non-technical person can complete the full intake end-to-end without developer intervention and a clinician can read the output in a clinically useful format.

**Assessment**:
- [ ] Non-technical person can navigate from homepage → session → record without technical knowledge
- [ ] Full intake covers all 11 sections
- [ ] Output is in clinically useful format (structured, readable, includes all relevant information)
- [ ] Emergency safety features work (crisis banner)
- [ ] Record can be printed or copied for clinical use

---

## Next Steps After Testing

1. **If tests pass**: 
   - Document any minor bugs/polish items
   - Move to Milestone 2 planning

2. **If critical issues found**:
   - Fix blocking bugs (e.g., JSON parsing fails, streaming breaks, record page crashes)
   - Re-test affected functionality

3. **Performance notes**:
   - Note any slow loading times
   - Note any UI lag during streaming
   - These may be addressed in later milestones
