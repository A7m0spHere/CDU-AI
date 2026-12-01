import { getChallengePhase } from '../lib/challenge-phase';

const actions = document.querySelectorAll<HTMLAnchorElement>('[data-challenge-action]');
const summary = document.querySelector('[data-challenge-summary]');
const registrationStatus = document.querySelector<HTMLElement>('[data-registration-status]');
const registrationControls = document.querySelectorAll<HTMLElement>('[data-challenge-registration-open]');
const submissionNote = document.querySelector<HTMLElement>('[data-challenge-submission-note]');

let timer: number | undefined;

function updatePhase() {
  window.clearTimeout(timer);
  const now = Date.now();
  const phase = getChallengePhase(now);

  for (const link of actions) {
    const label = link.querySelector('[data-challenge-action-label]');
    link.setAttribute('href', `${link.dataset.challengeAction ?? ''}${phase.anchor}`);
    if (label) label.textContent = phase.label;
  }

  if (summary) summary.textContent = phase.summary;
  if (registrationStatus) {
    registrationStatus.textContent = phase.registrationStatus;
    registrationStatus.classList.toggle('challenge-status-pill--open', phase.registrationOpen);
    registrationStatus.classList.toggle('challenge-status-pill--closed', phase.registrationStatus === '已截止');
    registrationStatus.hidden = false;
  }
  for (const control of registrationControls) {
    control.hidden = !phase.registrationOpen;
  }
  if (submissionNote) submissionNote.hidden = phase.submissionClosed;

  if (Number.isFinite(phase.endsAt)) {
    timer = window.setTimeout(updatePhase, Math.min(phase.endsAt - now, 2_147_483_647));
  }
}

updatePhase();
window.addEventListener('pageshow', updatePhase);
