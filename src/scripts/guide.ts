import { summarize, type Answer, type createProgressStore } from '../lib/progress';
import { readiness } from '../lib/advice';
import type { HistoryData } from '../lib/history';
import { all, byId } from './dom';

export function bindGuide(store: ReturnType<typeof createProgressStore>, refresh: () => void) {
  const prompts = all<HTMLFieldSetElement>('[data-prompt]');
  const ids = prompts.map(p => p.dataset.prompt!);
  const topics = new Map(prompts.map(p => [p.dataset.prompt!, p.dataset.topic!]));
  const previous = new Map<string, Answer | null>();
  function render(checks: HistoryData["checks"]) {
    const {answers} = store.value;
    const {gaps, unanswered, complete, canSuggestNext} = summarize(ids, answers);
    all('[data-count]').forEach(el => {
      el.textContent = (complete ? 'All '+ids.length+' prompts answered' : (ids.length - unanswered.length) + ' of ' + ids.length + ' answered') +
        (gaps.length ? ' · ' + gaps.length + ' to practice' : '') + ' · Self-report only';
    });
    if(byId('prior-state'))byId('prior-state').textContent = answers[ids[0]!] === 'practice' ? 'Need practice'
      : answers[ids[0]!] === 'demonstrate' ? 'Can demonstrate' : 'Not assessed';
    for (const field of prompts) {
      const id = field.dataset.prompt!;
      const answer = answers[id];
      field.querySelectorAll('input').forEach(input => input.checked = input.value === (answer ?? ''));
      field.querySelector<HTMLElement>('.recommendation')!.hidden = answer !== 'practice';
      field.querySelector<HTMLElement>('.undo')!.hidden = !previous.has(id);
    }

    if(store.value.project.startsWith('OPT-'))return;
    const advice = byId('advice-actions');
    const title = byId('advice-title');
    const copy = byId('advice-copy');
    advice.replaceChildren();
    function action(href: string, text: string) {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = text + ' →';
      advice.append(link);
    }
    if (canSuggestNext) {
      const id = store.value.project;
      const review = id==='P09' || id==='P10' ? 'forum' : id==='P07A' || id==='P08B' ? 'gate' : null;
      const prerequisite = id==='P09' && !readiness('gate',checks).canSuggestNext ? 'gate' : review;
      if (prerequisite) {
        const report = readiness(prerequisite,checks);
        if (!report.canSuggestNext) {
          title.textContent = prerequisite==='gate' ? 'Review the common gate before Lem-in' : 'Review shared state before Forum';
          copy.textContent = report.message + ' Your project self-report is separate from this check.';
          action('/journey/#'+report.target,'Review this gap');
          return;
        }
      }
      title.textContent = title.dataset.followUp!;
      copy.textContent = 'You reported that you can demonstrate each skill. Bring your tests and technical explanation to peer review. Confirm your actual audit status in the portal before moving on.';
    } else {
      title.textContent = gaps.length ? 'Revisit your practice areas' : 'Check what you can demonstrate';
      copy.textContent = gaps.length
        ? 'Try the suggested exercises, then revisit your answers.' + (unanswered.length ? ' You also have unanswered prompts.' : '')
        : 'You still have unanswered prompts. Review prerequisites, new knowledge and individual evidence before deciding where to go next.';
      for (const id of gaps) action('#ask-' + id, 'Practice · ' + topics.get(id));
      if (unanswered[0]) action('#ask-' + unanswered[0], 'Check · ' + topics.get(unanswered[0]));
    }
  }

  for (const field of prompts) {
    const id = field.dataset.prompt!;
    field.addEventListener('change', event => {
      const radio = event.target as HTMLInputElement;
      previous.set(id, store.value.answers[id] ?? null);
      store.answer(id, (radio.value || null) as Answer | null);
      refresh();
      byId('answer-update').textContent = topics.get(id) + (radio.value === 'practice'
        ? '. A practice exercise and study link are available below.' : '. Answer updated.');
    });
    field.querySelector('.undo')!.addEventListener('click', () => {
      store.answer(id, previous.get(id) ?? null);
      previous.delete(id);
      refresh();
      field.querySelector<HTMLInputElement>('input:checked')!.focus();
      byId('answer-update').textContent = 'Restored your previous answer for ' + topics.get(id);
    });
  }
  return {render, clear: () => previous.clear()};
}
