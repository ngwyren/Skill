"""Make ~/.claude/skills a folder of links, one per skill in this repo.

In this repo each skill sits in the folder of its group (Blender/blender-anything/SKILL.md). Claude Code looks for
skills one level down only (~/.claude/skills/<name>/SKILL.md), and a <name> there may be a link to a folder elsewhere.
So this writes one link per skill, plus one per shared folder inside a group (Blender/references), which the skills
reach as ../references. A skill not yet put in a group folder (just installed at the top) is linked too.

    python3 Tools/link_skills.py            # run by the SessionStart hook after the repo is pulled

Only links are touched: a real folder or file in ~/.claude/skills is never moved or deleted. Links that point into
this repo and lead nowhere any more are removed.
"""
import os
import sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NOT_GROUPS = {'Tools', 'Agents', 'Docs', 'Skills Network', '.git', '.github'}


def skill_dirs(root=R):
    """Every skill folder in the repo, as (name, path, group folder or None)."""
    out = []
    for d in sorted(os.listdir(root)):
        p = os.path.join(root, d)
        if d.startswith('.') or d in NOT_GROUPS or not os.path.isdir(p) or os.path.islink(p):
            continue
        if os.path.isfile(os.path.join(p, 'SKILL.md')):
            out.append((d, p, None))
            continue
        for s in sorted(os.listdir(p)):
            q = os.path.join(p, s)
            if os.path.isdir(q) and os.path.isfile(os.path.join(q, 'SKILL.md')):
                out.append((s, q, d))
    return out


def shared_dirs(root=R):
    """Folders inside a group folder that are not skills (Blender/references): skills reach them as ../<name>."""
    out = []
    groups = {g for _, _, g in skill_dirs(root) if g}
    for g in sorted(groups):
        for s in sorted(os.listdir(os.path.join(root, g))):
            q = os.path.join(root, g, s)
            if os.path.isdir(q) and not os.path.isfile(os.path.join(q, 'SKILL.md')) and not s.startswith('.'):
                out.append((s, q))
    return out


def main():
    home = os.path.expanduser('~/.claude/skills')
    if os.path.islink(home):  # the old way: the whole folder was a link to this repo
        os.remove(home)
    os.makedirs(home, exist_ok=True)
    want = {}
    for name, path, _ in skill_dirs():
        if name in want:
            print(f'two skills named {name}: {want[name]} and {path}; keeping the first', file=sys.stderr)
            continue
        want[name] = path
    for name, path in shared_dirs():
        want.setdefault(name, path)
    made = kept = gone = 0
    for name in os.listdir(home):
        p = os.path.join(home, name)
        if not os.path.islink(p):
            continue
        target = os.path.realpath(p)
        if name not in want and target.startswith(R + os.sep) and not os.path.exists(p):
            os.remove(p); gone += 1
        elif name in want and os.readlink(p) != want[name]:
            os.remove(p)
    for name, path in want.items():
        p = os.path.join(home, name)
        if os.path.islink(p):
            kept += 1
            continue
        if os.path.exists(p):
            print(f'{p} is a real folder or file, left as it is', file=sys.stderr)
            continue
        os.symlink(path, p); made += 1
    print(f'skills linked in {home}: {len(want)} ({made} new, {gone} removed)')


if __name__ == '__main__':
    main()
