import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const script = readFileSync(new URL('language.js', import.meta.url), 'utf8')
function selectsItalian(zone, language, choice) {
  let destination
  runInNewContext(script, {
    document: {currentScript:{dataset:{italian:'it/index.html'}}, addEventListener(){}},
    Intl: {DateTimeFormat:()=>({resolvedOptions:()=>({timeZone:zone})})},
    navigator: {language},
    localStorage: {getItem:()=>choice},
    location: {search:'?from=blog', hash:'#work', replace:url=>destination=url}
  })
  if (destination) assert.equal(destination,'it/index.html?from=blog#work')
  return Boolean(destination)
}
assert(selectsItalian('Europe/Rome','en-US'))
assert(!selectsItalian('Europe/Rome','it-IT','en'))
assert(!selectsItalian('America/New_York','it-IT'))
assert(selectsItalian('America/New_York','en-US','it'))
assert(selectsItalian('UTC','it-IT'))
