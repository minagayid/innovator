import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unmetPowerConstraints as screen } from '../app/ai-demo/power-constraints.ts';
const fixtures = [
 ["live failing brief", "Propose a low-cost way to remind a user to water a plant without electricity.", "Use a solar panel, battery, and moisture sensor to trigger a vibrating alert.", ["no_electricity"]],
 ["compliant counterpart", "Build a reminder without electricity", "Use a wooden float to lift a red flag when the reservoir drops. Test its height at three water levels.", []],
 ["explicit no battery phrase in answer", "without electricity", "A counterweight works without a battery and does not require electricity.", []],
 ["passive solar heat", "without electricity", "Use solar heating to bend a bimetal strip and raise a flag.", []],
 ["no battery but wired allowed", "Assume no battery.", "A USB-powered timer rings hourly.", []],
 ["battery forbidden but solar proposed battery", "Assume no battery.", "A solar panel charges a small battery.", ["no_battery"]],
 ["electronic output not an issue if unrestricted", "Design a battery-powered reminder.", "A battery powers a buzzer.", []],
 ["not a bare reference to electricity in unrelated output", "Evaluate electricity prices.", "A battery powers a buzzer.", []],
 ["negative clause cannot hide positive later occurrence", "No battery", "It does not use a battery in standby. A battery powers the alarm.", ["no_battery"]],
 ["battery-free label", "No battery", "Build a battery-free clockwork timer.", []],
 ["Arabic input and forbidden Arabic output", "اعمل مؤشر من غير كهربا", "لوح شمسي يشحن بطارية لتشغيل المحرك", ["no_electricity"]],
 ["Arabic non-electric proposal", "اعمل مؤشر بدون كهرباء", "مؤشر ميكانيكي بالوزن بدون كهرباء", []],
 ["electronics forbidden", "No electronics", "A microcontroller tracks moisture.", ["no_electronics"]],
 ["no batteries and no electricity", "No batteries and no electricity.", "A battery turns the motor.", ["no_electricity","no_battery"]],
 ["no false substring matches", "No electronics", "Use an LEDge on the bracket.", []],
 ["mains-powered rejected", "Make it without electrical power.", "Plug the machine into a wall outlet.", ["no_electricity"]],
 ["electricity-free phrasing", "Design an electricity-free reminder", "A solar panel charges a battery.", ["no_electricity"]],
 ["battery synonym", "Without electricity", "A 9-volt cell energizes the buzzer.", ["no_electricity"]],
 ["grid-only allows battery", "Works without electricity from the grid", "A solar panel charges a battery.", []],
 ["grid-only rejects wall connection", "Works without electricity from the grid", "Connect it to a wall outlet.", ["no_grid_power"]],
 ["off-grid technical phrasing", "Build an off-grid reminder", "A battery powers the buzzer.", []],
 ["grid and universal bans may coexist", "Without electricity from the grid, and no electrical power at all", "A rechargeable cell powers the buzzer.", ["no_electricity"]],
 ["battery restriction catches cell chemistry", "Build a battery-free reminder", "A lithium-ion cell powers an alert.", ["no_battery"]],
 ["not a mechanical cell", "Without electricity", "A sealed float cell lifts a flag under buoyancy.", []],
 ["Arabic grid-only allows battery", "اعمل مؤشر بدون كهرباء من الشبكة", "لوح شمسي يشحن بطارية", []],
 ["Arabic grid-only rejects mains", "اعمل مؤشر بدون كهرباء من الشبكة", "وصله بكهرباء الشبكة", ["no_grid_power"]],
 ["grid exclusion in answer", "Work without grid power", "It works without grid power using a battery.", []],
 ["explicit exclusion of cell", "No battery", "No 9 V cell is needed; use a gravity timer.", []],
];
for(const [name,brief,output,expected] of fixtures) test(name,()=>assert.deepEqual(screen(brief,output),expected));
