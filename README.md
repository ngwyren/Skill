# Skill

Personal Claude Code skills, synced between machines.

Currently contains the skills from [affaan-m/ECC](https://github.com/affaan-m/ECC)
(MIT, see `LICENSE-ECC`; exact version in `.ecc-source`), minus `security-review`
and `deep-research`, which clash with built-in Claude skills.

## Install on another machine

```bash
git clone https://github.com/ngwyren/Skill.git ~/.claude/skills
```

If `~/.claude/skills` already exists, move it aside first. To update later:

```bash
git -C ~/.claude/skills pull
```
