'use client';

import Link from 'next/link';

export default function Home() {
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

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-3xl w-full">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-[#212b32] mb-3">
              Welcome to your psychiatric intake
            </h2>
            <p className="text-lg text-[#4c6272]">
              AI-assisted interview to help us understand your mental health needs
            </p>
          </div>

          <div className="bg-white rounded shadow-md p-8 mb-6 border-l-4 border-[#005eb8]">
            <h3 className="text-2xl font-bold text-[#212b32] mb-4">
              What to Expect
            </h3>
            <div className="space-y-4 text-[#212b32]">
              <p>
                This application conducts a structured psychiatric intake interview through a conversational chat interface. 
                You will be speaking with an AI assistant acting as a junior psychiatrist who will guide you through a comprehensive assessment.
              </p>
              <p>
                The interview covers:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-[#4c6272]">
                <li>Your current concerns and symptoms</li>
                <li>Mental health and medical history</li>
                <li>Family history and social support</li>
                <li>Safety assessment</li>
                <li>Treatment goals and preferences</li>
              </ul>
              <p>
                The session typically takes 30-45 minutes. At the end, a structured intake record will be generated 
                for review by a qualified psychiatrist.
              </p>
            </div>
          </div>

          {/* NHS Yellow Warning Box */}
          <div className="bg-[#fff9c4] border-l-4 border-[#212b32] p-6 mb-8 rounded">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-[#212b32]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-bold text-[#212b32] mb-2">Important Disclaimer</h3>
                <div className="text-sm text-[#212b32] space-y-2">
                  <p>
                    <strong>This is not a substitute for clinical care.</strong> This tool is designed to assist with 
                    information gathering only. All information will be reviewed by a qualified psychiatrist.
                  </p>
                  <p>
                    If you are experiencing a mental health emergency, please contact emergency services (999) or 
                    the Samaritans (116 123) immediately.
                  </p>
                  <p>
                    Your session data is stored only in your browser and is not saved to any server.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* NHS Green Action Button */}
          <div className="text-center">
            <Link
              href="/session"
              className="inline-block bg-[#007f3b] text-white text-lg font-bold py-4 px-12 rounded hover:bg-[#005a29] transition-colors shadow-md"
            >
              Begin Interview
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

