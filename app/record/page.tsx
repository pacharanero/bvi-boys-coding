'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface IntakeRecord {
  sessionComplete: boolean;
  timestamp: string;
  patientInfo: {
    name?: string;
    age?: string;
    preferredPronouns?: string;
  };
  chiefComplaint: string;
  historyOfPresentIllness: string;
  currentSymptoms: {
    moodSymptoms: string;
    anxietySymptoms: string;
    sleepDisturbance: string;
    appetiteChanges: string;
    concentrationIssues: string;
    psychoticSymptoms: string;
    traumaSymptoms: string;
  };
  safetyAssessment: {
    selfHarmIdeation: string;
    suicideAttemptHistory: string;
    currentPlan: string;
    harmToOthers: string;
    safeAtHome: string;
    riskFlag: 'low' | 'medium' | 'high';
  };
  pastPsychiatricHistory: string;
  medicalHistory: string;
  substanceUse: string;
  familyHistory: string;
  developmentalHistory: string;
  socialSupport: string;
  treatmentGoals: string;
}

export default function RecordPage() {
  const [record, setRecord] = useState<IntakeRecord | null>(null);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const storedRecord = localStorage.getItem('intakeRecord');
    if (storedRecord) {
      try {
        setRecord(JSON.parse(storedRecord));
      } catch (e) {
        console.error('Failed to parse stored record:', e);
      }
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = async () => {
    if (!record) return;
    
    // Format the record as readable text
    const text = formatRecordAsText(record);
    
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (e) {
      console.error('Failed to copy:', e);
    }
  };

  const formatRecordAsText = (record: IntakeRecord): string => {
    return `
PSYCHIATRIC INTAKE RECORD
Generated: ${new Date(record.timestamp).toLocaleString()}

PATIENT INFORMATION
Name: ${record.patientInfo.name || 'Not provided'}
Age: ${record.patientInfo.age || 'Not provided'}
Preferred Pronouns: ${record.patientInfo.preferredPronouns || 'Not provided'}

CHIEF COMPLAINT
${record.chiefComplaint}

HISTORY OF PRESENT ILLNESS
${record.historyOfPresentIllness}

CURRENT SYMPTOMS
Mood: ${record.currentSymptoms.moodSymptoms}
Anxiety: ${record.currentSymptoms.anxietySymptoms}
Sleep: ${record.currentSymptoms.sleepDisturbance}
Appetite: ${record.currentSymptoms.appetiteChanges}
Concentration: ${record.currentSymptoms.concentrationIssues}
Psychotic Symptoms: ${record.currentSymptoms.psychoticSymptoms || 'None reported'}
Trauma Symptoms: ${record.currentSymptoms.traumaSymptoms || 'None reported'}

SAFETY ASSESSMENT
Risk Level: ${record.safetyAssessment.riskFlag.toUpperCase()}
Self-harm Ideation: ${record.safetyAssessment.selfHarmIdeation}
Suicide Attempt History: ${record.safetyAssessment.suicideAttemptHistory}
Current Plan: ${record.safetyAssessment.currentPlan}
Harm to Others: ${record.safetyAssessment.harmToOthers}
Safe at Home: ${record.safetyAssessment.safeAtHome}

PAST PSYCHIATRIC HISTORY
${record.pastPsychiatricHistory}

MEDICAL HISTORY
${record.medicalHistory}

SUBSTANCE USE
${record.substanceUse}

FAMILY HISTORY
${record.familyHistory}

DEVELOPMENTAL HISTORY
${record.developmentalHistory}

SOCIAL SUPPORT
${record.socialSupport}

TREATMENT GOALS
${record.treatmentGoals}
    `.trim();
  };

  if (!record) {
    return (
      <div className="min-h-screen bg-[#f0f4f5] flex flex-col">
        {/* NHS Header */}
        <div className="bg-[#005eb8] text-white">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <div className="flex items-center space-x-3">
              <div className="text-2xl font-bold">NHS</div>
              <div className="border-l border-white/30 pl-3">
                <h1 className="text-lg font-semibold">Virtual Psychiatric Intake</h1>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center bg-white p-8 rounded shadow-md border-l-4 border-[#005eb8]">
            <h1 className="text-2xl font-bold text-[#212b32] mb-4">No Record Found</h1>
            <p className="text-[#4c6272] mb-6">
              Please complete an intake interview first.
            </p>
            <button
              onClick={() => router.push('/')}
              className="bg-[#007f3b] text-white px-6 py-3 rounded hover:bg-[#005a29] transition-colors font-bold"
            >
              Return to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f0f4f5] flex flex-col">
      {/* NHS Header */}
      <div className="bg-[#005eb8] text-white">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="text-2xl font-bold">NHS</div>
            <div className="border-l border-white/30 pl-3">
              <h1 className="text-lg font-semibold">Virtual Psychiatric Intake - Record</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header with Actions */}
          <div className="bg-white rounded shadow-md p-6 mb-6 print:hidden border-l-4 border-[#005eb8]">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-[#212b32]">
                  Psychiatric Intake Record
                </h2>
                <p className="text-sm text-[#4c6272] mt-1">
                  Generated: {new Date(record.timestamp).toLocaleString()}
                </p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={handleCopy}
                  className="flex items-center px-4 py-2 bg-[#4c6272] text-white rounded hover:bg-[#212b32] transition-colors font-bold"
                >
                  {copied ? (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy
                    </>
                  )}
                </button>
                <button
                  onClick={handlePrint}
                  className="flex items-center px-4 py-2 bg-[#007f3b] text-white rounded hover:bg-[#005a29] transition-colors font-bold"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Print
                </button>
              </div>
            </div>
          </div>

          {/* Record Content */}
          <div className="bg-white rounded shadow-md p-8 space-y-8">
            {/* Safety Alert if High Risk - NHS Red */}
            {record.safetyAssessment.riskFlag === 'high' && (
              <div className="bg-[#d5281b] border-l-4 border-[#9a1d14] rounded p-6">
                <div className="flex items-start">
                  <svg className="h-8 w-8 text-white mr-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">HIGH RISK ALERT</h3>
                    <p className="text-white font-semibold">
                      This patient requires immediate clinical review and safety planning.
                    </p>
                  </div>
                </div>
              </div>
            )}

          {/* Patient Information */}
          <Section title="Patient Information">
            <InfoRow label="Name" value={record.patientInfo.name || 'Not provided'} />
            <InfoRow label="Age" value={record.patientInfo.age || 'Not provided'} />
            <InfoRow label="Preferred Pronouns" value={record.patientInfo.preferredPronouns || 'Not provided'} />
          </Section>

          {/* Chief Complaint */}
          <Section title="Chief Complaint">
            <p className="text-[#212b32] whitespace-pre-wrap">{record.chiefComplaint}</p>
          </Section>

          {/* History of Present Illness */}
          <Section title="History of Present Illness">
            <p className="text-[#212b32] whitespace-pre-wrap">{record.historyOfPresentIllness}</p>
          </Section>

          {/* Current Symptoms */}
          <Section title="Current Symptoms">
            <div className="space-y-4">
              <SymptomRow label="Mood Symptoms" value={record.currentSymptoms.moodSymptoms} />
              <SymptomRow label="Anxiety Symptoms" value={record.currentSymptoms.anxietySymptoms} />
              <SymptomRow label="Sleep Disturbance" value={record.currentSymptoms.sleepDisturbance} />
              <SymptomRow label="Appetite Changes" value={record.currentSymptoms.appetiteChanges} />
              <SymptomRow label="Concentration Issues" value={record.currentSymptoms.concentrationIssues} />
              {record.currentSymptoms.psychoticSymptoms && (
                <SymptomRow label="Psychotic Symptoms" value={record.currentSymptoms.psychoticSymptoms} />
              )}
              {record.currentSymptoms.traumaSymptoms && (
                <SymptomRow label="Trauma Symptoms" value={record.currentSymptoms.traumaSymptoms} />
              )}
            </div>
          </Section>

          {/* Safety Assessment */}
          <Section title="Safety Assessment">
            <div className="bg-[#f0f4f5] rounded p-4 mb-4 border-l-4 border-[#212b32]">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#212b32]">Risk Level:</span>
                <span className={`px-4 py-1 rounded text-sm font-bold ${
                  record.safetyAssessment.riskFlag === 'high' ? 'bg-[#d5281b] text-white' :
                  record.safetyAssessment.riskFlag === 'medium' ? 'bg-[#fff9c4] text-[#212b32]' :
                  'bg-[#007f3b] text-white'
                }`}>
                  {record.safetyAssessment.riskFlag.toUpperCase()}
                </span>
              </div>
            </div>
            <div className="space-y-4">
              <InfoRow label="Self-harm Ideation" value={record.safetyAssessment.selfHarmIdeation} />
              <InfoRow label="Suicide Attempt History" value={record.safetyAssessment.suicideAttemptHistory} />
              <InfoRow label="Current Plan" value={record.safetyAssessment.currentPlan} />
              <InfoRow label="Harm to Others" value={record.safetyAssessment.harmToOthers} />
              <InfoRow label="Safe at Home" value={record.safetyAssessment.safeAtHome} />
            </div>
          </Section>

          {/* Past Psychiatric History */}
          <Section title="Past Psychiatric History">
            <p className="text-[#212b32] whitespace-pre-wrap">{record.pastPsychiatricHistory}</p>
          </Section>

          {/* Medical History */}
          <Section title="Medical History">
            <p className="text-[#212b32] whitespace-pre-wrap">{record.medicalHistory}</p>
          </Section>

          {/* Substance Use */}
          <Section title="Substance Use">
            <p className="text-[#212b32] whitespace-pre-wrap">{record.substanceUse}</p>
          </Section>

          {/* Family History */}
          <Section title="Family History">
            <p className="text-[#212b32] whitespace-pre-wrap">{record.familyHistory}</p>
          </Section>

          {/* Developmental History */}
          <Section title="Developmental History">
            <p className="text-[#212b32] whitespace-pre-wrap">{record.developmentalHistory}</p>
          </Section>

          {/* Social Support */}
          <Section title="Social Support">
            <p className="text-[#212b32] whitespace-pre-wrap">{record.socialSupport}</p>
          </Section>

          {/* Treatment Goals */}
          <Section title="Treatment Goals">
            <p className="text-[#212b32] whitespace-pre-wrap">{record.treatmentGoals}</p>
          </Section>

          {/* Footer Note */}
          <div className="border-t-2 border-[#d8dde0] pt-6 mt-8">
            <p className="text-sm text-[#4c6272] italic">
              This intake record was generated by an AI-assisted interview system. All information should be verified 
              and reviewed by a qualified psychiatrist before making any clinical decisions.
            </p>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-6 text-center print:hidden">
          <button
            onClick={() => router.push('/')}
            className="text-[#005eb8] hover:text-[#003087] font-bold underline"
          >
            Return to Home
          </button>
        </div>
      </div>
    </div>
  </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-l-4 border-[#005eb8] pl-6">
      <h2 className="text-xl font-bold text-[#212b32] mb-4">{title}</h2>
      {children}
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      <span className="font-bold text-[#212b32]">{label}:</span>
      <span className="col-span-3 text-[#212b32] whitespace-pre-wrap">{value || 'Not provided'}</span>
    </div>
  );
}

function SymptomRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <h4 className="font-bold text-[#212b32] mb-1">{label}</h4>
      <p className="text-[#4c6272] whitespace-pre-wrap ml-4">{value || 'None reported'}</p>
    </div>
  );
}
