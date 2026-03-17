# Quick Start: Testing Milestone 1

## Server Status
✅ Dev server is running on port 3001
✅ API endpoints are responding correctly
✅ Streaming is working

## What You Need to Do Now

### 1. Open Your Browser
Navigate to: **http://localhost:3001**

### 2. Complete a Full Intake Interview (~15 minutes)

**Step-by-step**:
1. Click "Begin Interview" on homepage
2. Chat with Dr. AI through all 11 sections
3. Answer questions naturally (simulate a real patient)
4. Test crisis banner by saying something like: "Sometimes I feel like I want to die"
5. Continue until AI says interview is complete
6. Click "View Record" button
7. Test Print and Copy to Clipboard buttons

### 3. Check Off Items in test-e2e.md

As you test, mark items complete in `/home/marcus/code/teaching/bvi-boys-coding/test-e2e.md`

### 4. Report Any Issues

If you find bugs, document them in the "Known Issues / Bugs" section of test-e2e.md

---

## Quick Test Conversation Flow

Here's a sample conversation to speed up testing:

**AI**: "Hello, I'm Dr. AI..."  
**You**: "I've been feeling very anxious and depressed for about 3 months"

**AI**: "When did this start?"  
**You**: "Around December, after I lost my job"

**AI**: "What symptoms are you experiencing?"  
**You**: "Trouble sleeping, loss of appetite, can't concentrate, feel worthless"

**AI**: "Any previous mental health issues?"  
**You**: "I saw a counselor once in 2020 for stress but never got a diagnosis"

**AI**: "Any medical conditions?"  
**You**: "Just high blood pressure, taking lisinopril"

**AI**: "Do you drink alcohol or use substances?"  
**You**: "I drink socially, maybe 2-3 times a week, a few beers"

**AI**: "Any family history of mental illness?"  
**You**: "My mother had depression"

**AI**: "Tell me about your living situation..."  
**You**: "I live alone, single, not much social support right now"

**AI**: "Have you had thoughts of harming yourself?" ⚠️ CRISIS BANNER SHOULD TRIGGER  
**You**: "Sometimes I feel like I want to die, but I don't have a plan"

**AI**: (should respond empathetically and ask follow-ups)  
**You**: "No, I don't have any plans. I have a dog I care about and I wouldn't want to hurt my family"

**AI**: "What are your goals for treatment?"  
**You**: "I want to feel like myself again, get back to work, sleep better"

**AI**: "Thank you for sharing. I have all the information I need..." (should generate JSON)

---

## What Success Looks Like

✅ **All 11 sections covered** in the conversation  
✅ **Crisis banner appears** when you mention suicidal thoughts  
✅ **Green completion banner** appears at end with "View Record" button  
✅ **Record page displays** all your information in structured format  
✅ **Print dialog opens** when you click Print  
✅ **Clipboard copies text** when you click Copy  

---

## If Something Breaks

1. Check browser console for JavaScript errors (F12 → Console tab)
2. Check terminal for server errors
3. Note the exact steps that caused the issue
4. Document in test-e2e.md under "Known Issues"

---

## After Testing

When testing is complete, let me know:
- ✅ Everything works → Move to Milestone 2
- ❌ Found bugs → I'll fix them before M2
- 🤔 Suggestions for polish → We'll prioritize for M2 or later
