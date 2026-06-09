const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

test('NpolAppLayout composes the shared shell mixins', () => {
  const source = fs.readFileSync(
    path.join(__dirname, '../src/pug/npol/layouts/NpolAppLayout.pug'),
    'utf8'
  );

  assert.match(source, /include ..\/mixins\/NpolTopNav/);
  assert.match(source, /include ..\/mixins\/NpolSideNav/);
  assert.match(source, /showSettingsPanel = false/);
  assert.match(source, /block npolContent/);
});

test('overview uses the shared NPOL app shell layout', () => {
  const source = fs.readFileSync(
    path.join(__dirname, '../src/pug/npol/overview.pug'),
    'utf8'
  );

  assert.match(source, /extends \.\/layouts\/NpolAppLayout/);
  assert.match(source, /block npolContent/);
});
