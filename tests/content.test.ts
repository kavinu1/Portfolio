import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { certifications } from '../src/data/certifications.ts'
import { profile } from '../src/data/profile.ts'
import { projects } from '../src/data/projects.ts'
import { routeMeta } from '../src/data/seo.ts'

const inPublic = (path: string) => existsSync(new URL(`../public${path}`, import.meta.url))

test('every image in the data files exists', () => {
  const images = [
    ...certifications.map((item) => item.badge),
    ...projects.map(({ visual }) => (visual.kind === 'screenshot' ? visual.src : undefined)),
  ].filter((path) => path !== undefined)
  assert.ok(images.length > 0)
  for (const path of images) assert.ok(inPublic(path), `public${path} is missing`)
})

test('every link is a valid https address', () => {
  const links = [
    profile.linkedin,
    profile.github,
    ...certifications.map((item) => item.verifyUrl),
    ...projects.flatMap((project) => project.links.map((link) => link.url)),
  ]
  for (const link of links) assert.equal(new URL(link).protocol, 'https:', link)
})

test('project addresses are unique and have page titles', () => {
  assert.equal(new Set(projects.map((project) => project.slug)).size, projects.length)
  for (const { slug } of projects) assert.ok(routeMeta[`/projects/${slug}`])
})

test('no placeholders are left in the content', () => {
  const folder = new URL('../src/data/', import.meta.url)
  for (const file of readdirSync(folder)) {
    assert.doesNotMatch(readFileSync(new URL(file, folder), 'utf8'), /\[Add /, file)
  }
})
