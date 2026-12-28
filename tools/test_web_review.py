from collections import Counter
from pathlib import Path
from copy import deepcopy
import sys
import unittest
import web_review as m


class SchedulerTests(unittest.TestCase):
    def setUp(self):
        self.groups = {f'g{i}':[f'UX{i:03d}']*(i+1) for i in range(11)}
        self.groups['approval'] = ['UX176','UX508','UX555']

    def test_partition_is_complete_and_has_no_repeats(self):
        for n in range(1,len(self.groups)+1):
            families=[g for part in m.plan(self.groups,n) for g in part]
            self.assertEqual(Counter(families),Counter(self.groups.keys()))
            cases=[c for name in families for c in m.cases(name)]
            self.assertEqual(len(cases),len(self.groups)*3+2)
            self.assertEqual(len(cases),len({c.report for c in cases}))
            self.assertEqual(Counter(c.mode for c in cases if c.mode),Counter({mode:len(self.groups) for mode in m.MODES}))

    def test_unbalanced_partitions_are_deterministic(self):
        self.assertEqual(m.plan(self.groups,5),m.plan(dict(reversed(list(self.groups.items()))),5))
        for n in (0,13):
            with self.assertRaises(ValueError):
                m.plan(self.groups,n)

    def test_reports_cannot_silently_skip_a_family(self):
        fake=[dict(host=h,engine=e,patterns=['UX474'],keyboard='Tab',stale='Rejected',events=dict(delivered=4,observed=4,accepted=2,rejected=2,dropped=0)) for h in m.HOSTS for e in m.ENGINES]
        basic=dict(mode='standalone',runs=fake,scans=[dict(host=h,violations=[]) for h in m.HOSTS])
        t=m.Task('web/glow/tests/hosts.cjs','glow-standalone.json','glow','standalone')
        self.assertEqual(m.validate(t,basic,['UX474'])['runs'],8)
        for keys in [[],['UX475'],['UX474','UX475']]:
            with self.assertRaises(ValueError):
                m.validate(t,basic,keys)
        for fn in [
            lambda r:r['runs'].pop(),lambda r:r.update(mode='catalog'),lambda r:r['runs'].__setitem__(1,r['runs'][0]),
            lambda r:r['runs'][2].update(duplicateActions=1),lambda r:r['runs'][3]['events'].update(dropped=1),
            lambda r:r['runs'][4]['events'].update(accepted=3),lambda r:r['runs'][5].update(keyboard=''),
            lambda r:r['scans'].pop(),lambda r:r['scans'][0].update(violations=['color-contrast']),
            lambda r:r.update(failures=['missing result']),
        ]:
            case=deepcopy(basic)
            fn(case)
            with self.assertRaises(ValueError):
                m.validate(t,case,['UX474'])


if __name__=='__main__':
    unittest.main()
