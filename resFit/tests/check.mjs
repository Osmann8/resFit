import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const html = read('index.html')
const paths = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1])
const body = { value: '', style: {}, setAttribute() {}, focus() {} }
const document = {
  getElementById: () => body, querySelector: () => body, querySelectorAll: () => [],
  addEventListener() {}
}
const ctx = vm.createContext({
  document, localStorage: {}, location: { hash: '' }, window: { addEventListener() {} }, assert
})
for (const path of paths) {
  const source = read(path)
  if (path.endsWith('.css')) {
    for (const [, image] of source.matchAll(/url\(([^)]+)\)/g)) {
      if (!image.includes('data:')) assert.ok(read('css/' + image).length)
    }
  } else {
    new vm.Script(source, { filename: path })
    // Avoid firing the browser startup handlers in the test environment.
    vm.runInContext(path === 'js/ui.js' ? source.split('q.oninput=')[0] : source, ctx)
  }
}
const sheets = vm.runInContext('photoSheets.length', ctx)
for (let i = 0; i < sheets; i++) {
  const image = read('assets/images/sheet' + i + '.webp')
  assert.equal(image.slice(8, 12), 'WEBP')
}
vm.runInContext(`
  assert.equal(groups.length, 16)
  assert.equal(raw.length, 160)
  assert.equal(new Set(Object.values(frames)).size, raw.length)
  assert.equal(templates.length, 27)
  const ids = trials.map(row => row[0])
  assert.equal(ids.length, 481)
  assert.equal(trials.filter(row=>row[1]==='1').length, 60)
  assert.equal(trials.filter(row=>row[1]==='2').length, 58)
  assert.equal(trials.filter(row=>row[1]==='3').length, 14)
  assert.equal(trials.filter(row=>row[1]==='4').length, 32)
  assert.equal(trials.filter(row=>row[1]==='6').length, 46)
  assert.equal(trials.filter(row=>row[1]==='7').length, 36)
  assert.equal(trials.filter(row=>row[1]==='8').length, 38)
  assert.equal(trials.filter(row=>row[1]==='9').length, 28)
  assert.equal(trials.filter(row=>row[1]==='10').length, 48)
  assert.equal(trials.filter(row=>row[1]==='11').length, 24)
  assert.equal(trials.filter(row=>row[1]==='12').length, 28)
  assert.equal(trials.filter(row=>row[1]==='13').length, 25)
  assert.equal(trials.filter(row=>row[1]==='14').length, 26)
  const steroids = trials.filter(row => row[1] === '5')
  assert.equal(steroids.length, 18)
  const citedIds = new Set(ids)
  for (const [parent, reports] of Object.entries(relatedPublications)) {
    assert.ok(ids.includes(parent), parent)
    for (const [pmid, title] of reports) {
      assert.ok(title && !citedIds.has(pmid), 'Duplicate or missing publication ' + pmid)
      citedIds.add(pmid)
    }
  }
  assert.equal(new Set(ids).size, ids.length, 'Duplicate study ID')
  assert.equal(new Set(ids.map(id => normalize(trialTitles[id]))).size, ids.length, 'Duplicate study title')
  for (const [id, pmc] of Object.entries(fullTextIds)) {
    assert.ok(ids.includes(id), id)
    assert.match(pmc, /^PMC[0-9]+$/)
  }
  const bilingual = s => {
    const parts = s.split('/')
    assert.ok(parts.length === 2 && parts.every(part => part.trim()), s)
  }
  for (const [id, category, author, n, duration, question, outcome, values, result, methods, limit] of trials) {
    assert.ok(trialTopics[category] && +category > 0 && author && +n > 0, id)
    for (const field of [duration, question, result, methods, limit, ...reading[id]]) bilingual(field)
    if (briefIds.has(id)) {
      assert.equal(Boolean(outcome), Boolean(values))
      for (const field of focusTopics[studyFocus[id]]) bilingual(field)
      if (!values) continue
    }
    bilingual(outcome)
    for (const arm of values.split(';')) {
      const [label, value] = arm.split('~')
      bilingual(label)
      if (values.includes('~')) assert.ok(value && Number.isFinite(Number(value)) && +value >= 0, id)
    }
  }
  for (lang of [0, 1]) {
    for (group = 0; group < groups.length; group++) {
      render()
      for (const x of raw.filter(x => x.g === group)) {
        assert.ok(frames[x.id].includes('assets/images/'))
        assert.ok(document.querySelector('#body').innerHTML.includes(frames[x.id]))
      }
    }
    for (plan = 0; plan < templates.length; plan++) {
      pl = planLevel(plan)
      assert.ok(!/undefined|NaN/.test(planView()))
    }
    for (filterStudy = 0; filterStudy < trialTopics.length; filterStudy++) {
      q.value = ''
      showTrials()
      const expected = trials.filter(row => !filterStudy || +row[1] === filterStudy)
      const cards = document.querySelector('#body').innerHTML
      assert.equal(cards.split('data-study=').length - 1, expected.length)
      for (const [id] of expected) assert.ok(cards.includes('href="#research/' + id + '"'), id)
    }
    for (const cat of [1, 2, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14]) {
      selectStudyTopic(cat)
      const entries = trials.filter(row => +row[1] === cat)
      const options = document.querySelector('#body').innerHTML
      for (const key of new Set(entries.map(row => studyFocus[row[0]]))) {
        assert.ok(options.includes('value="' + key + '"'), key)
        focusFilter = key
        showTrials()
        const cards = document.querySelector('#body').innerHTML
        const selected = entries.filter(row => studyFocus[row[0]] === key)
        assert.equal(cards.split('data-study=').length - 1, selected.length)
        for (const [id] of selected) assert.ok(cards.includes('href="#research/' + id + '"'))
      }
    }
    selectStudyTopic(0)
    assert.equal(focusFilter, '')
    assert.ok(exampleTime(45).includes('17:15'))
    assert.ok(exampleTime(60).includes('17:00'))
    coffeeClock.start = '00:15'
    assert.ok(exampleTime(45).includes('23:30'))
    coffeeClock.start = '18:00'
    for (const term of ['AAS', lang ? 'anabolic steroids' : 'anabolik steroid']) {
      q.value = term
      showTrials()
      const matches = document.querySelector('#body').innerHTML
      for (const [id] of steroids) assert.ok(matches.includes('href="#research/' + id + '"'), id)
    }
    filterStudy = 5
    q.value = '35014715'
    showTrials()
    const filtered = document.querySelector('#body').innerHTML
    assert.ok(filtered.includes('href="#research/33550376"'))
    assert.equal(filtered.split('data-study=').length - 1, 1)
    filterStudy = 0
    q.value = lang ? 'beetroot juice' : 'pancar suyu'
    showTrials()
    assert.ok(document.querySelector('#body').innerHTML.includes('href="#research/21471821"'))
    q.value = ''
    for (const row of trials) {
      readPage(row)
      const content = document.querySelector('#body').innerHTML
      assert.ok(!/undefined|NaN/.test(content), row[0])
      assert.ok(content.includes('class="takeaway"'), row[0])
      if (row[0] === '26890974') assert.ok(content.includes('17:15'))
      if (row[0] === '26068323') assert.ok(content.includes('17:00') && content.includes('250 mL'))
      if (row[0] === '26817506') {
        for (const value of lang ? ['4.8','3.5','1.3','168','84'] : ['4,8','3,5','1,3','168','84']) {
          assert.ok(content.split('class="chapter"')[0].includes(value))
        }
      }
      if (studyFocus[row[0]]) {
        assert.equal(content.includes('class="measures"'), row[7].includes('~'), row[0])
        for (const other of trials.filter(r=>r!==row && studyFocus[r[0]]===studyFocus[row[0]])) {
          assert.ok(content.includes('href="#research/' + other[0] + '"'))
        }
      }
      if (row[0] !== setPaper) assert.ok(content.includes('https://pubmed.ncbi.nlm.nih.gov/' + row[0] + '/'), row[0])
      const pmc = fullTextIds[row[0]]
      if (pmc) assert.ok(content.includes('https://pmc.ncbi.nlm.nih.gov/articles/' + pmc + '/'), pmc)
      for (const [id] of relatedPublications[row[0]] || []) {
        assert.ok(content.includes('https://pubmed.ncbi.nlm.nih.gov/' + id + '/'), id)
      }
      if (row[1] === '5') {
        assert.ok(content.includes('https://www.nhs.uk/conditions/anabolic-steroid-misuse/'))
        assert.equal(content.includes('class="measures"'), row[7].includes('~'), row[0])
      }
      const topic = trials.filter(other => other[1] === row[1])
      const next = topic[(topic.indexOf(row) + 1) % topic.length]
      assert.ok(content.includes('href="#research/' + next[0] + '"'), row[0])
    }
  }
`, ctx)
console.log('OK · TR/EN · 160 exercises · 27 programs · ' + vm.runInContext('trials.length', ctx) + ' studies')
