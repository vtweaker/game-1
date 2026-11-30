import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const run=(...args)=>execFileSync('npx',['--no-install','cap',...args],{stdio:'inherit'});
if(!existsSync('ios/App/App.xcodeproj')) run('add','ios','--packagemanager','SPM');
run('sync','ios');
