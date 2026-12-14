#!/usr/bin/env node
const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'list') console.log('items');
else if (cmd === 'add') console.log('added', args.join(' '));
else console.log('usage: demo list|add');
