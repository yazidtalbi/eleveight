export type ContactJourney = 'client' | 'talent';

export async function validatePdf(file: File): Promise<string | undefined> {
  if (!file) return;
  if (!/\.pdf$/i.test(file.name)) return 'Choose a PDF file.';
  const header = await file.slice(0, 5).text();
  if (header !== '%PDF-') return 'Choose a readable PDF file.';
}

export interface SubmissionResult {
  status: 'preview';
  message: string;
}

export async function previewSubmission(journey: ContactJourney): Promise<SubmissionResult> {
  return {
    status: 'preview',
    message: journey === 'client'
      ? 'Your request passed validation. This is a preview. No information was sent.'
      : 'Your application passed validation. This is a preview. No information or file was sent.',
  };
}
