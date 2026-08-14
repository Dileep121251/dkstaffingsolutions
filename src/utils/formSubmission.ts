import type { FormEvent } from 'react';
import { FORM_SUBMIT_AJAX_URL } from './constants';

export type SubmissionType = 'application' | 'consultation' | 'contact' | 'newsletter';

export type SubmissionDetail = {
  label: string;
  value: string;
};

export type StoredSubmission = {
  type: SubmissionType;
  name: string;
  email: string;
  submittedAt: string;
  details: SubmissionDetail[];
};

const STORAGE_KEY = 'dk-it-staffing:last-submission';

const FIELD_CONFIG: Record<SubmissionType, Array<{ name: string; label: string }>> = {
  application: [
    { name: 'email', label: 'Email' },
    { name: 'phone', label: 'Phone' },
    { name: 'current_location', label: 'Current location' },
    { name: 'preferred_country', label: 'Target market' },
    { name: 'technology', label: 'Primary technology' },
    { name: 'experience', label: 'Experience' },
    { name: 'visa_status', label: 'Work authorization' },
    { name: 'availability', label: 'Availability' },
    { name: 'expected_salary', label: 'Salary expectation' },
  ],
  consultation: [
    { name: 'email', label: 'Email' },
    { name: 'phone', label: 'Phone' },
    { name: 'discussion_topic', label: 'Discussion topic' },
    { name: 'preferred_country', label: 'Preferred country' },
    { name: 'preferred_day', label: 'Preferred day' },
    { name: 'preferred_time', label: 'Preferred time' },
    { name: 'message', label: 'Additional note' },
  ],
  contact: [
    { name: 'email', label: 'Email' },
    { name: 'phone', label: 'Phone' },
    { name: 'subject', label: 'Enquiry type' },
    { name: 'message', label: 'Message' },
  ],
  newsletter: [
    { name: 'email', label: 'Subscribed email' },
  ],
};

function textValue(formData: FormData, fieldName: string): string {
  const value = formData.get(fieldName);
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ');
}

function displayValue(value: string): string {
  if (value.length <= 180) return value;
  return `${value.slice(0, 177)}…`;
}

export function rememberFormSubmission(form: HTMLFormElement, type: SubmissionType): void {
  try {
    const formData = new FormData(form);
    const nameField = type === 'application' ? 'full_name' : 'name';
    const name = textValue(formData, nameField);
    const email = textValue(formData, 'email');

    const details = FIELD_CONFIG[type]
      .map((field) => ({ label: field.label, value: displayValue(textValue(formData, field.name)) }))
      .filter((detail) => detail.value.length > 0);

    const submission: StoredSubmission = {
      type,
      name,
      email,
      submittedAt: new Date().toISOString(),
      details,
    };

    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(submission));
  } catch {
    // The form must still submit even if browser storage is unavailable.
  }
}

export function readFormSubmission(type: SubmissionType): StoredSubmission | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as StoredSubmission;
    if (parsed.type !== type || !Array.isArray(parsed.details)) return null;

    const submittedAt = new Date(parsed.submittedAt).getTime();
    const oneDay = 24 * 60 * 60 * 1000;
    if (!Number.isFinite(submittedAt) || Date.now() - submittedAt > oneDay) return null;

    return parsed;
  } catch {
    return null;
  }
}


export function getThankYouUrl(type: SubmissionType): string {
  if (typeof window === 'undefined') return `/thank-you?type=${type}`;
  return `${window.location.origin}/thank-you?type=${encodeURIComponent(type)}`;
}

<<<<<<< HEAD
const SUBJECT_PREFIXES: Record<SubmissionType, string> = {
  application: 'New Apply Now Submission',
  consultation: 'New Consultation Request',
  contact: 'New Contact Inquiry',
  newsletter: 'New Newsletter Subscription',
};

/**
 * Dynamically sets the FormSubmit `_subject` hidden field so each new
 * submission arrives as a distinct email (not a reply in a thread) with
 * the submitter's name in the subject line. Also sets the `_replyto` field
 * to the submitter's email so you can reply directly from your inbox.
 */
function setDynamicSubject(form: HTMLFormElement, type: SubmissionType): void {
  const formData = new FormData(form);
  const nameField = type === 'application' ? 'full_name' : 'name';
  const name = textValue(formData, nameField);
  const email = textValue(formData, 'email');

  const subjectField = form.elements.namedItem('_subject');
  if (subjectField instanceof HTMLInputElement) {
    const prefix = SUBJECT_PREFIXES[type];
    subjectField.value = name ? `${prefix} — ${name}` : `${prefix} — DK IT Staffing`;
  }

  const replyToField = form.elements.namedItem('_replyto');
  if (replyToField instanceof HTMLInputElement && email) {
    replyToField.value = email;
  }
}

=======
>>>>>>> e051d3d13ea73e5082b424ad6eaf28a089795608
function isLocalDevelopment(): boolean {
  if (typeof window === 'undefined') return false;
  return ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
}

function setSubmittingState(form: HTMLFormElement, isSubmitting: boolean): void {
  const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!submitButton) return;

  submitButton.disabled = isSubmitting;
  submitButton.setAttribute('aria-busy', String(isSubmitting));
  submitButton.style.opacity = isSubmitting ? '0.72' : '';
  submitButton.style.cursor = isSubmitting ? 'wait' : '';
}

async function submitFromLocalDevelopment(form: HTMLFormElement, type: SubmissionType): Promise<void> {
  setSubmittingState(form, true);

  try {
    const response = await fetch(FORM_SUBMIT_AJAX_URL, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });

    let payload: { success?: boolean | string; message?: string } = {};
    try {
      payload = (await response.json()) as typeof payload;
    } catch {
      // A successful HTTP response is enough when no JSON body is returned.
    }

    const reportedFailure = payload.success === false || payload.success === 'false';
    if (!response.ok || reportedFailure) {
      throw new Error(payload.message || 'FormSubmit rejected the submission.');
    }

    window.location.assign(getThankYouUrl(type));
  } catch (error) {
    console.error('Unable to submit form:', error);
    window.alert('We could not submit the form right now. Please check your connection and try again.');
    setSubmittingState(form, false);
  }
}

/**
 * Stores the submitted values for the personalized thank-you page.
 * FormSubmit does not reliably redirect back to localhost, so local Vite
 * development uses its AJAX endpoint and performs the redirect in-browser.
 * Deployed sites continue to use the native POST and `_next` redirect, which
 * preserves FormSubmit's standard multipart/file-upload behaviour.
 */
export function handleFormSubmission(event: FormEvent<HTMLFormElement>, type: SubmissionType): void {
  const form = event.currentTarget;
  rememberFormSubmission(form, type);

<<<<<<< HEAD
  setDynamicSubject(form, type);

=======
>>>>>>> e051d3d13ea73e5082b424ad6eaf28a089795608
  const nextField = form.elements.namedItem('_next');
  if (nextField instanceof HTMLInputElement) {
    nextField.value = getThankYouUrl(type);
  }

  if (!isLocalDevelopment()) return;

  event.preventDefault();
  void submitFromLocalDevelopment(form, type);
}
