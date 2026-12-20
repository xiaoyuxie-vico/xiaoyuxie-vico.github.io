const filters = document.querySelector('.filters');
const papers = document.querySelectorAll('.pubs .entry');
const years = document.querySelectorAll('.year-group');
const buttons = [...filters.querySelectorAll('button')];

function showTopic(topic) {
  if (!buttons.some(button => button.dataset.filter === topic)) topic = 'all';
  let count = 0;
  for (const paper of papers) {
    paper.hidden = topic !== 'all' && paper.dataset.topic !== topic;
    if (!paper.hidden) count++;
  }
  for (const year of years) {
    year.hidden = !year.querySelector('.entry:not([hidden])');
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', button.dataset.filter === topic);
  }
  filters.querySelector('[role="status"]').textContent = count + (count === 1 ? ' paper' : ' papers');
}

function restoreTopic() {
  showTopic(new URLSearchParams(location.search).get('topic'));
}

filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || button.getAttribute('aria-pressed') === 'true') return;
  const topic = button.dataset.filter;
  const url = new URL(location.href);
  if (topic === 'all') url.searchParams.delete('topic');
  else url.searchParams.set('topic', topic);
  url.hash = '';
  history.pushState(null, '', url);
  showTopic(topic);
});
window.addEventListener('popstate', restoreTopic);
restoreTopic();
filters.hidden = false;
