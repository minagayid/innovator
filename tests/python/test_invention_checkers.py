"""The five defects, each as the input that showed it.

Run from the repo root: python3 -m unittest discover -s tests/python -v
Every test runs the real checker as a subprocess, because the exit code is part of
the contract its SKILL.md describes.
"""
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DEBATE = ROOT / 'skills/innovator-engineering-debate/scripts/review.py'
DOSSIER = ROOT / 'skills/innovator-prototype-dossier/scripts/check.py'
DISCLOSURE = ROOT / 'skills/innovator-disclosure-review/scripts/check.py'
WORKSPACE = ROOT / 'skills/bounded-invention-engineering/scripts/check_workspace.py'
FIX = ROOT / 'tests/fixtures/invention-checkers'


def run(script, *args):
    p = subprocess.run([sys.executable, str(script), *map(str, args)],
                       capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


class Debate(unittest.TestCase):
    def test_withdrawn_objections_do_not_hold_the_release(self):
        code, out = run(DEBATE, FIX / 'rv_withdrawn.csv')
        self.assertEqual(code, 0, out)
        self.assertIn('Holds []', out)

    def test_a_live_objection_still_holds(self):
        code, out = run(DEBATE, FIX / 'rv_hold.csv')
        self.assertEqual(code, 1, out)
        self.assertIn("('C-01', 'first-article order')", out)

    def test_clean_still_passes(self):
        code, out = run(DEBATE, FIX / 'rv_clean.csv')
        self.assertEqual(code, 0, out)


class Dossier(unittest.TestCase):
    def test_it_runs_on_python_310_without_a_toolchain_traceback(self):
        code, out = run(DOSSIER, FIX / 'dos')
        self.assertNotIn('Traceback', out)
        self.assertNotIn('file_digest', out)
        self.assertEqual(code, 0, out)
        self.assertEqual(json.loads(out)['status'], 'STRUCTURE ONLY')

    def test_a_text_file_renamed_step_does_not_pass(self):
        code, out = run(DOSSIER, FIX / 'dos_fake')
        self.assertEqual(code, 1, out)
        issues = json.loads(out)['issues']
        self.assertIn('not a CAD file: model.step', issues)
        self.assertIn('drawing has no geometry: drawing.svg', issues)
        self.assertIn('material 2', issues)

    def test_the_real_bad_dossier_still_holds(self):
        code, out = run(DOSSIER, FIX / 'dos_bad')
        self.assertEqual(code, 1, out)
        self.assertIn('duplicate p-01', json.loads(out)['issues'])


class Disclosure(unittest.TestCase):
    def test_a_record_of_only_assumptions_cannot_pass(self):
        code, out = run(DISCLOSURE, FIX / 'rec_all_assumed.json')
        self.assertEqual(code, 1, out)

    def test_units_must_be_units(self):
        record = {
            'source': 's', 'mechanism': 'm', 'baseline': 'b', 'units': 'bananas',
            'stop': 'x', 'next_test': 'y',
            'evidence': [{'kind': 'computed', 'value': '0.4 L/m2/day', 'reference': 'eq. 4, sheet 2'}],
        }
        with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f:
            json.dump(record, f)
            path = f.name
        code, out = run(DISCLOSURE, path)
        self.assertEqual(code, 1, out)
        self.assertIn('units', out)

    def test_a_junk_value_does_not_pass(self):
        record = {
            'source': 's', 'mechanism': 'm', 'baseline': 'b', 'units': 'SI',
            'stop': 'x', 'next_test': 'y',
            'evidence': [{'kind': 'assumed', 'value': 'a lot', 'reference': 'sheet 2'}],
        }
        with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f:
            json.dump(record, f)
            path = f.name
        code, out = run(DISCLOSURE, path)
        self.assertEqual(code, 1, out)
        self.assertIn('value', out)

    def test_the_good_record_still_passes(self):
        code, out = run(DISCLOSURE, FIX / 'rec_ok.json')
        self.assertEqual(code, 0, out)

    def test_rec_real_now_holds_on_its_third_row(self):
        # rec_real's third evidence row is assumed, and its reference reads
        # "no coupon measurement yet". That is an honest sentence and it is not a
        # reference: there is nothing to open. Under the reference rule it holds,
        # which is the rule doing its job rather than a regression.
        code, out = run(DISCLOSURE, FIX / 'rec_real.json')
        self.assertEqual(code, 1, out)
        self.assertIn('HOLD reference', out)

    def test_a_url_or_a_dated_run_resolves(self):
        for ref in ('https://doi.org/10.1016/j.solener.2019.01.001', 'run 2, 2026-12-16',
                    'sheet 4', 'eq. 5', 'tests/trace_2026-12-16.csv'):
            record = {
                'source': 's', 'mechanism': 'm', 'baseline': 'b', 'units': 'SI',
                'stop': 'x', 'next_test': 'y',
                'evidence': [{'kind': 'computed', 'value': '0.4 L/m2/day', 'reference': ref}],
            }
            with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f:
                json.dump(record, f)
                path = f.name
            code, out = run(DISCLOSURE, path)
            self.assertEqual(code, 0, ref + ' should resolve: ' + out)

    def test_a_placeholder_reference_does_not_resolve(self):
        record = {
            'source': 's', 'mechanism': 'm', 'baseline': 'b', 'units': 'SI',
            'stop': 'x', 'next_test': 'y',
            'evidence': [{'kind': 'computed', 'value': '0.4 L/m2/day', 'reference': 'gut feel'}],
        }
        with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f:
            json.dump(record, f)
            path = f.name
        code, out = run(DISCLOSURE, path)
        self.assertEqual(code, 1, out)
        self.assertIn('HOLD reference', out)

    def test_compound_units_are_accepted_in_their_common_spellings(self):
        for units in ('N*m', 'N m', 'Nm', 'SI (m, kg, s, K, J)', 'W/m2', 'Pa s'):
            record = {
                'source': 's', 'mechanism': 'm', 'baseline': 'b', 'units': units,
                'stop': 'x', 'next_test': 'y',
                'evidence': [{'kind': 'computed', 'value': '0.4', 'reference': 'eq. 4'}],
            }
            with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f:
                json.dump(record, f)
                path = f.name
            code, out = run(DISCLOSURE, path)
            self.assertEqual(code, 0, units + ' should pass: ' + out)


class Workspace(unittest.TestCase):
    def workspace(self, with_model):
        d = Path(tempfile.mkdtemp())
        (d / 'simulation').mkdir()
        (d / 'schematics').mkdir()
        (d / 'README.md').write_text('# w\n')
        (d / 'REFINED_DESIGN.md').write_text('# r\n')
        (d / 'simulation/README.md').write_text('# s\n')
        (d / 'simulation/EXTERNAL_CONSTRAINTS_LEDGER.md').write_text('# l\n')
        (d / 'simulation/MODEL_SPEC.md').write_text('# spec\n')
        (d / 'simulation/test_model.py').write_text('def test_x(): pass\n')
        (d / 'schematics/flow.mmd').write_text('graph TD; A-->B;\n')
        if with_model:
            (d / 'simulation/model.py').write_text('print(1)\n')
        return d

    def test_a_test_file_is_not_a_model(self):
        code, out = run(WORKSPACE, self.workspace(False))
        self.assertEqual(code, 1, out)
        self.assertIn('no simulation source', out)

    def test_a_model_file_still_passes(self):
        code, out = run(WORKSPACE, self.workspace(True))
        self.assertEqual(code, 0, out)
        self.assertIn('PASS', out)


if __name__ == '__main__':
    unittest.main()
