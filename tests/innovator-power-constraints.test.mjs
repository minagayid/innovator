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
];
for(const [name,brief,output,expected] of fixtures) test(name,()=>assert.deepEqual(screen(brief,output),expected));
